# Your Keys Locked Themselves Inside — One-Sentence Excuse

An entry for make.fun's **"Your Keys Locked Themselves Inside - One-Sentence Excuse"** bounty.

## What it does

`main.ts` is a zero-dependency Node.js (22+) TypeScript program that writes a single-sentence excuse (with no trailing newline) to `/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when the `MAKEFUN_OUTPUT_DIR` environment variable is set, creating the output directory if needed.

## Output

```text
We slammed the door for dramatic effect, and now we're trapped in the fruit bowl while your takeaway goes cold in your hands.
```

## How to run

```sh
node main.ts
```

Or with a custom output directory:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```
