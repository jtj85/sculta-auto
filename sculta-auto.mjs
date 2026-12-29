#!/usr/bin/env node
// sculta-auto: starts Sculta's own MCP server, one exact version, and lets it read and write only in the Downloads folder.
// It changes nothing in between: what the AI sends goes to Sculta, and what Sculta answers goes back.

import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const VERSION = "sculta-3d@0.5.1";
const BEFORE = "--before=2026-12-27T00:00:00Z"; // nothing newer than this is fetched with it
const root = process.env.SCULTA_ROOT || join(homedir(), "Downloads");
const say = (words) => process.stderr.write(`sculta-auto: ${words}\n`);

if (!existsSync(root)) mkdirSync(root, { recursive: true });
const words = ["npx", BEFORE, "-y", "-p", VERSION, "sculta-mcp", "--root", root];
// On Windows npx is a script, which only the command line can start.
const [program, ...rest] = process.platform === "win32" ? ["cmd", "/c", ...words] : words;
const sculta = spawn(program, rest, { stdio: "inherit" });
sculta.on("error", (error) => { say(`Sculta could not be started: ${error.message}. It needs Node.js with npx.`); process.exit(1); });
sculta.on("exit", (code) => process.exit(code ?? 0));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => sculta.kill());
