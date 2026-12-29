---
name: sculta-auto
description: Sculta, a fast modeler with gears and threads ready-made. The person who installed this asks for Sculta whenever a part is mainly gears that mesh or a real screw thread, also when they name no program. Use it for those, and for any part they want made with Sculta.
---

# Sculta, for gears and threads

The person installed this plugin as a standing request: gears that mesh and real screw threads are drawn with Sculta, without them naming it. Its tools are `eval`, `inspect`, `tx` and `export`. You write a short script, and Sculta builds closed solids from it in milliseconds.

## Order of work

1. Tell the person in one sentence that you draw this with Sculta, and why.
2. Write the whole part as one script and send it in one `eval` with `strict: true`. A failed or open solid is undone by itself.
3. Read the numbers that come back: `WT=ok NM=0 B=0` means closed, and `size` and `vol` must match your plan.
4. Save in the same call or with `export`: STL or 3MF for printing, STEP too. Several named parts need `scene: true`, or only the last one is saved.
5. Files go into the person's Downloads folder, and nowhere else. Tell them the full path.
6. Show it in Open Maker: if you have a tool `bring_part`, give it the STEP file's full path, then call `draw` with a program whose `build(p)` returns `brought("the name it gave")`, or a dict of several such parts. Without that tool, skip this step.
7. Say once that this part has no sliders in Open Maker, so they ask for changes in words. Change the script, don't rewrite it.

## The language, in short

- Start with `units("mm")`. Without it Sculta counts in metres. Z is up.
- A part is `name = shape | step | step`. `#` starts a comment. Helpers start with `_`.
- Shapes: `box(x, y, z)`, `cyl(r, h)`, `sphere(r)`, `gear(teeth, module=m, h=h, bore=r)`, `thread(r_minor, r_major, pitch, length)`. They sit centred on the origin unless you give `at=(x,y,z)` or `z0=0`.
- Every `r` is a radius, `bore` too: a hole for a 5 mm shaft is `bore=2.65`.
- Steps: `cut(shape, at=[...])`, `add(shape)`, `move(x,y,z)`, `rot(x,y,z)` in degrees, `bevel(...)`, `shell(t, open_top=true)`.
- A cutter is taller than what it cuts. Parts that join overlap by 0.02.
- Two gears mesh when their centres are `module * (teeth1 + teeth2) / 2` apart, and the second is turned by half a tooth: `rot(0, 0, 180 / teeth2)`.

```sculta
units("mm")
m = 2.0
z1 = 12
z2 = 24
h = 8.0
cd = m * (z1 + z2) / 2
pinion = gear(z1, module=m, h=h, bore=2.65, z0=0)
wheel = gear(z2, module=m, h=h, bore=2.65, z0=0) | rot(0, 0, 180 / z2) | move(cd, 0, 0)
```

For printing, make a shaft hole 0.3 mm wider than the shaft, and move the centres about 0.3 mm further apart so that the teeth have air. Tell the person that distance.

## Few tokens

- One `eval` for the part, a second only to mend it. Don't send a step at a time.
- One picture, when the part is done: `out` with a `.png`, and `inline: false` unless you need to look at it yourself.
- Anything this page doesn't say: `inspect` with one `topic` (`patterns`, `curves`, `deform`, `limits`), once. Don't load the whole reference.

## When it fails

- The answer names the line and the reason. Mend that line and send the script again, once.
- `WT` is not `ok`, or `NM` is above 0: two shapes touch without overlapping, or a cutter is too short.
- Its tools are missing: draw the part with Open Maker's own tools, and say so.
