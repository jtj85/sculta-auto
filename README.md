<img src="icon.svg" width="96" alt="">

# sculta-auto

A plugin for [Open Maker](https://github.com/afterlight-engineering/open-maker) and other MCP clients. It connects your AI to [Sculta](https://github.com/wrong-nebula/sculta), a small and fast 3D modeler, and tells it to use Sculta by itself for gears that mesh and real screw threads.

## Why

Open Maker's own list has Sculta too, but tells the AI to use it only when you ask for it by name. This plugin starts the same Sculta with a page of its own, which makes gears and threads a standing request. Switch the Sculta from the list off when you add this one, or the two pages contradict each other.

## What you need

[Node.js](https://nodejs.org) 18 or newer. It fetches Sculta the first time.

## How it works

`sculta-auto.mjs` starts `sculta-mcp` of `sculta-3d@0.5.1` through npx and hands everything on unchanged. Sculta reads and writes files only in your Downloads folder.

The page for the AI is [skills/sculta-auto/SKILL.md](skills/sculta-auto/SKILL.md): the order of work, the language in short, a recipe for two gears that mesh, and how to spend few tokens.

## Settings

| Variable | What it does | Default |
| --- | --- | --- |
| `SCULTA_ROOT` | The only folder that Sculta may read and write in | Your Downloads folder |

## Good to know

A part from Sculta has no sliders in Open Maker and does not get its check before printing. You ask for changes in words.

It goes well with [scelta-cad](https://github.com/jtj85/scelta-cad), which chooses between all the programs.

## Licence

[MIT](LICENSE). Sculta itself is GPL-3.0-or-later, and is not part of this repository.
