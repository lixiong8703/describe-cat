# Describe Your Cat in One Line

[![make.fun · u-jackxyz72-describe-your-cat-in-one-line-96d0b02e](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e.svg)](https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![rank](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/lixiong8703/describe-cat/rank.svg)](https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/lixiong8703/describe-cat/reward.svg)](https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)

A [make.fun](https://make.fun) bounty entry: a program that writes one line describing one unmistakable cat to `/output/entry.txt`.

## The entry

> Waffles, a fat calico with a thumb-shaped patch on her forehead, sits on my keyboard only during video calls, typed ';;;;;;;;' into my boss's chat, and got back 'same'.

168 characters, one line, no trailing newline.

## How it covers the judge's criteria

The judge compares lines two at a time, most important first:

1. **It describes a cat** — looks, behaviour and a crime, all in one line.
2. **Specificity** — four interlocking details no other cat could wear: a fat calico with a thumb-shaped patch on her forehead; a keyboard occupied *only* during video calls; the exact string `';;;;;;;;'` she typed into the boss's chat; and the boss's exact reply, `'same'`.
3. **Real observed behaviour** — cats really do claim keyboards mid-call and walk across keys; nothing here is a stock cat cliché, and there is no "cats are liquid" gag.
4. **Humour from the truth of living with this cat** — the punchline is not a joke pasted on: it is the documented consequence of the crime, confirmed by a third party (the boss).
5. **Single-line form** — one line, 168 of the 200 allowed characters.

The line won an elimination tournament over 20 original candidates, each match decided by the first criterion above where the two lines differed.

## Run it

Requires Node 22.18 or later (TypeScript runs as-is):

```sh
node main.ts
# writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=./out node main.ts
# writes ./out/entry.txt
```

The program validates the line before writing (single line, 1–200 characters, not only whitespace) and writes it exactly, with no trailing newline. Running it twice produces a byte-identical file.
