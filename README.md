# Describe Your Cat in One Line

[![make.fun · u-jackxyz72-describe-your-cat-in-one-line-96d0b02e](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e.svg)](https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![rank](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/lixiong8703/describe-cat/rank.svg)](https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/lixiong8703/describe-cat/reward.svg)](https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)

A [make.fun](https://make.fun) bounty entry: a program that writes one line describing one unmistakable cat to `/output/entry.txt`.

## The entry

> Tofu, a cream cat with a coffee-stain spot on her chin, has shredded exactly three left slippers and leaves every right one untouched.

134 characters, one line, no trailing newline.

## How it covers the judge's criteria

The judge compares lines two at a time, most important first:

1. **It describes a cat** — looks and a crime, all in one line, and every word is about the cat herself.
2. **Specificity** — one exact, countable detail no other cat could wear: exactly three *left* slippers shredded, every right one untouched. The asymmetry is the fingerprint; the appearance anchor (cream cat, coffee-stain spot on her chin) locks it to this one cat.
3. **Real observed behaviour** — cats really do shred slippers, and pick favourites among near-identical objects; nothing here is a stock cat cliché, and there is no keyboard-during-a-video-call gag.
4. **Humour from the truth of living with this cat** — the joke is the cat's own inexplicable rule: left slippers are prey, right slippers are sacred. No invented event, no third party needed to land it.
5. **Single-line form** — one line, 134 of the 200 allowed characters.

The line won an elimination tournament over 20 original candidates and was then confirmed by an R4 criteria-order re-judging against the three closest rivals (the former champion and candidates 16 and 01), each match decided by the first criterion above where the two lines differed.

## Run it

Requires Node 22.18 or later (TypeScript runs as-is):

```sh
node main.ts
# writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=./out node main.ts
# writes ./out/entry.txt
```

The program validates the line before writing (single line, 1–200 characters, not only whitespace) and writes it exactly, with no trailing newline. Running it twice produces a byte-identical file.
