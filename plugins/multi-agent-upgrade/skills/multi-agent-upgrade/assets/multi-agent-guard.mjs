#!/usr/bin/env node
/**
 * Cross-platform multi-agent PreToolUse & Stop guard for Antigravity, Claude Code, and Codex.
 * Heuristic command checks cannot stop arbitrary shell copies (e.g. cp) or shell redirections;
 * pair with OS/sandbox permissions and test with real payloads before trusting.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execSync, execFileSync } from 'node:child_process';

const FORBIDDEN_GIT_PATTERNS = [
  /\bgit\s+reset\s+--hard\b/i,
  /\bgit\s+branch\s+-[dD]\b/,
  /\bgit\s+push\s+(?:--force|-f|--force-with-lease)\b/i,
  /\bgit\s+(?:checkout|switch)\b/i,
  /\bgit\s+stash\b/i,
  /\bgit\s+gc\b/i,
  /\bgit\s+worktree\s+(?:remove|prune)\b/i,
  /\bgit\s+add\s+(?:-A|--all|\.)(?:\s|$)/i,
  /\bgit\s+commit\s+[^\n]*\s-a\b/,
  /\bgit\s+(?:rebase|merge)\b/i,
  /\bgit\s+push\b[^\n]*\b(?:main|master)\b/i
];

function parseCliFlags(argv) {
  let tool = 'antigravity';
  let event = 'PreToolUse';
  let worktrunk = '';
  let target = '';
  for (const arg of argv.slice(2)) {
    if (arg.startsWith('--tool=')) tool = arg.slice(7);
    else if (arg.startsWith('--event=')) event = arg.slice(8);
    else if (arg.startsWith('--worktrunk=')) worktrunk = arg.slice(12);
    else if (arg.startsWith('--target=')) target = arg.slice(9);
  }
  return { tool, event, worktrunk, target };
}

function globToRegex(glob) {
  const norm = glob.replace(/\\/g, '/').replace(/^\.\//, '');
  const escaped = norm
    .replace(/[.+^${}()|[\]]/g, '\\$&')
    .replace(/\*\*/g, '__GLOBSTAR__')
    .replace(/\*/g, '[^/]*')
    .replace(/__GLOBSTAR__/g, '.*');
  return new RegExp('^' + escaped + '$', 'i');
}

function formatDecision(tool, event, decision, reason) {
  if (tool === 'antigravity') {
    if (event === 'Stop') {
      return decision === 'block' ? { decision: 'continue', reason } : { decision: 'allow' };
    }
    return { decision, reason };
  }
  if (event === 'Stop') {
    if (decision === 'block') return { decision: 'block', reason };
    return tool === 'codex' ? { continue: true } : {};
  }
  const mapped = decision === 'deny' ? 'deny' : decision === 'ask' ? 'ask' : 'allow';
  return {
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: mapped,
      permissionDecisionReason: reason
    }
  };
}

function printOut(tool, event, decision, reason) {
  console.log(JSON.stringify(formatDecision(tool, event, decision, reason)));
}

function extractRequest(tool, payload) {
  if (tool === 'antigravity') {
    const name = payload?.toolCall?.name || '';
    const args = payload?.toolCall?.args || {};
    const targetPath = args.Path || args.TargetFile || args.AbsolutePath || '';
    const command = args.CommandLine || '';
    const cwd = payload?.cwd || payload?.workspacePaths?.[0] || process.cwd();
    const stopActive = Boolean(payload?.continuationActive);
    const isWrite = ['write_file', 'edit_file', 'write_to_file', 'replace_file_content', 'multi_replace_file_content'].includes(name);
    const isShell = name === 'run_command';
    return { cwd, isWrite, isShell, paths: targetPath ? [targetPath] : [], command, stopActive };
  }
  const name = payload?.tool_name || '';
  const input = payload?.tool_input || {};
  const cwd = payload?.cwd || process.cwd();
  const stopActive = Boolean(payload?.stop_hook_active);
  const paths = [];
  if (typeof input.file_path === 'string' && input.file_path) paths.push(input.file_path);
  else if (typeof input.notebook_path === 'string' && input.notebook_path) paths.push(input.notebook_path);
  if (name === 'apply_patch' && typeof input.command === 'string') {
    const re = /^\*\*\*\s+(?:Update|Add|Delete)\s+File:\s+(.+)$/gm;
    let m;
    while ((m = re.exec(input.command)) !== null) paths.push(m[1].trim());
  }
  const isWrite = ['Write', 'Edit', 'MultiEdit', 'NotebookEdit', 'apply_patch'].includes(name);
  const isShell = name === 'Bash';
  const command = isShell && typeof input.command === 'string' ? input.command : '';
  return { cwd, isWrite, isShell, paths, command, stopActive };
}

function loadLaneConfig(cwd) {
  const laneFile = path.join(cwd, '.agent-lane');
  const mapFile = path.join(cwd, '.agents', 'multi-agent-lanes.json');
  if (!fs.existsSync(laneFile)) return { error: 'Missing .agent-lane file in worktree; assign a lane before editing.' };
  if (!fs.existsSync(mapFile)) return { error: 'Missing .agents/multi-agent-lanes.json lane map.' };
  const laneName = fs.readFileSync(laneFile, 'utf-8').trim();
  if (!laneName) return { error: '.agent-lane file is empty; assign a valid lane name.' };
  const mapData = JSON.parse(fs.readFileSync(mapFile, 'utf-8'));
  const lane = (mapData.lanes || {})[laneName];
  if (!lane) return { error: `Unknown lane '${laneName}' in .agent-lane.` };
  return {
    laneName,
    allowed: (lane.allowed || []).map(globToRegex),
    reserved: (mapData.reserved || []).map(globToRegex)
  };
}

function handleStop(tool, cwd, stopActive) {
  if (stopActive) return printOut(tool, 'Stop', 'allow', 'Stop continuation already active.');
  const pendingDir = path.join(cwd, '.agents', 'changelog', 'pending');
  if (!fs.existsSync(pendingDir)) {
    return printOut(tool, 'Stop', 'block', 'Create a session changelog fragment in .agents/changelog/pending/ before completing.');
  }
  try {
    const out = execSync('git status --porcelain -- .agents/changelog/pending/', { cwd, encoding: 'utf-8' }).trim();
    if (!out) {
      return printOut(tool, 'Stop', 'block', 'No pending changelog fragment modified/created in this session under .agents/changelog/pending/.');
    }
  } catch {
    return printOut(tool, 'Stop', 'allow', 'Git status unavailable during Stop check.');
  }
  return printOut(tool, 'Stop', 'allow', 'Pending changelog fragment present.');
}

function resolveWorktrunkTarget(cwd, explicitTarget) {
  if (explicitTarget) return explicitTarget;
  for (const candidate of ['main', 'master']) {
    try {
      execFileSync('git', ['rev-parse', '--verify', '--quiet', candidate], { cwd, stdio: 'ignore' });
      return candidate;
    } catch {
      // try next candidate
    }
  }
  return '';
}

function handleWorktrunk(mode, targetArg) {
  const cwd = process.cwd();
  const mapFile = path.join(cwd, '.agents', 'multi-agent-lanes.json');
  const laneFile = path.join(cwd, '.agent-lane');

  if (mode === 'pre-start') {
    if (fs.existsSync(mapFile)) {
      const mapData = JSON.parse(fs.readFileSync(mapFile, 'utf-8'));
      const activeLane = (process.env.AGENT_LANE || (fs.existsSync(laneFile) ? fs.readFileSync(laneFile, 'utf-8') : '')).trim();
      if (activeLane && !(mapData.lanes || {})[activeLane]) {
        console.error(`[worktrunk pre-start] Unknown lane '${activeLane}' against .agents/multi-agent-lanes.json.`);
        process.exit(1);
      }
      if (!activeLane) {
        console.error('[worktrunk pre-start] Reminder: assign a lane in git-ignored .agent-lane before editing.');
      }
    }
    return;
  }

  if (mode === 'pre-merge') {
    const target = resolveWorktrunkTarget(cwd, targetArg);
    const diffRange = target ? `${target}..HEAD` : 'HEAD~1..HEAD';
    let changedRaw = '';
    try {
      changedRaw = execFileSync('git', ['diff', '--name-only', diffRange], { cwd, encoding: 'utf-8' });
    } catch (err) {
      console.error(`[worktrunk pre-merge] Unable to inspect git diff (${diffRange}): ${err.message}`);
      process.exit(1);
    }
    const changed = changedRaw.split(/\r?\n/).map((s) => s.trim().replace(/\\/g, '/')).filter(Boolean);
    if (changed.length === 0) return;

    const pendingDir = path.join(cwd, '.agents', 'changelog', 'pending');
    if (fs.existsSync(pendingDir)) {
      const hasFragment = changed.some((f) => /^\.agents\/changelog\/pending\/.+\.md$/i.test(f));
      if (!hasFragment) {
        console.error('[worktrunk pre-merge] Missing .agents/changelog/pending/<UTC>_<lane>_<tool>_<slug>.md fragment in branch diff.');
        process.exit(1);
      }
    }

    if (fs.existsSync(mapFile) && process.env.MULTI_AGENT_ALLOW_RESERVED !== '1') {
      const mapData = JSON.parse(fs.readFileSync(mapFile, 'utf-8'));
      const reserved = (mapData.reserved || []).map(globToRegex);
      const laneName = (process.env.AGENT_LANE || (fs.existsSync(laneFile) ? fs.readFileSync(laneFile, 'utf-8') : '')).trim();
      const lane = laneName ? (mapData.lanes || {})[laneName] : null;
      if (laneName && !lane) {
        console.error(`[worktrunk pre-merge] Unknown lane '${laneName}' in .agent-lane.`);
        process.exit(1);
      }
      const allowed = lane ? (lane.allowed || []).map(globToRegex) : null;

      for (const rel of changed) {
        if (/^\.agents\/changelog\/pending\/.+\.md$/i.test(rel)) continue;
        if (reserved.some((rx) => rx.test(rel))) {
          console.error(`[worktrunk pre-merge] Reserved file '${rel}' modified. Move to a Shared Change Request or re-run integration with MULTI_AGENT_ALLOW_RESERVED=1.`);
          process.exit(1);
        }
        if (allowed && !allowed.some((rx) => rx.test(rel))) {
          console.error(`[worktrunk pre-merge] File '${rel}' is outside allowed globs for lane '${laneName}'.`);
          process.exit(1);
        }
      }
    }
    return;
  }

  console.error(`[worktrunk] Unsupported hook mode '${mode}'. Expected pre-start or pre-merge.`);
  process.exit(1);
}

function main() {
  const { tool, event, worktrunk, target } = parseCliFlags(process.argv);
  if (worktrunk) return handleWorktrunk(worktrunk, target);
  let payload;
  try {
    payload = JSON.parse(fs.readFileSync(0, 'utf-8'));
  } catch (err) {
    return printOut(tool, event, event === 'Stop' ? 'allow' : 'ask', `Malformed JSON stdin: ${err.message}`);
  }
  try {
    const req = extractRequest(tool, payload);
    if (event === 'Stop') return handleStop(tool, req.cwd, req.stopActive);

    if (req.isShell && req.command) {
      for (const rx of FORBIDDEN_GIT_PATTERNS) {
        if (rx.test(req.command)) {
          return printOut(tool, event, 'deny', `Blocked forbidden git operation matching ${rx}`);
        }
      }
    }
    if (!req.isWrite) return printOut(tool, event, 'allow', 'Read-only or non-guarded tool.');
    if (req.paths.length === 0) return printOut(tool, event, 'ask', 'Could not extract target file path for write check.');

    const cfg = loadLaneConfig(req.cwd);
    if (cfg.error) return printOut(tool, event, 'ask', cfg.error);

    const cwdRoot = path.resolve(req.cwd);
    for (const rawPath of req.paths) {
      const absTarget = path.isAbsolute(rawPath) ? path.resolve(rawPath) : path.resolve(cwdRoot, rawPath);
      const rel = path.relative(cwdRoot, absTarget).replace(/\\/g, '/');
      if (rel.startsWith('..') || path.isAbsolute(rel)) {
        return printOut(tool, event, 'deny', `Target escapes worktree cwd: ${rawPath}`);
      }
      if (rel.startsWith('.agents/changelog/pending/') && rel.endsWith('.md')) continue;
      if (cfg.reserved.some((rx) => rx.test(rel))) {
        return printOut(tool, event, 'deny', `Reserved shared file '${rel}' cannot be edited directly; request change in changelog fragment.`);
      }
      if (!cfg.allowed.some((rx) => rx.test(rel))) {
        return printOut(tool, event, 'deny', `Path '${rel}' is outside allowed globs for lane '${cfg.laneName}'.`);
      }
    }
    return printOut(tool, event, 'allow', `Allowed in lane '${cfg.laneName}'.`);
  } catch (err) {
    return printOut(tool, event, event === 'Stop' ? 'allow' : 'ask', `Guard internal error: ${err.message}`);
  }
}

main();
