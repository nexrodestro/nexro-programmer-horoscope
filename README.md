# Funniest One-Line Programmer Horoscope

Entry for [u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
on make.fun — one line, a horoscope for a programmer, under 160 characters.

## The line

> Cancer: git blame names you this week — it was you, in 2019, at 2 a.m., and you knew.

85 characters, 87 bytes. A star-sign forecast in full second-person
voice: the week's blame lands on the reader, and the accused is the
reader — in 2019, at 2 a.m., and they knew.

## How it was picked

36 candidates were drafted across distinct developer mishaps and
scored 1–5 on the judge brief's five criteria in order (horoscope
framing, laugh, freshness, second-person forecast voice, real
developer life). Eight scored 25/25; this one won the tie-break as
the shortest of the eight and the only one in a zero-collision lane —
no git-blame line among the 239 submissions visible at build time —
while the strongest visible field lines (a stranger's "nit" comment,
a bot approving its own changes, a decommissioned server asking for
its old job back) all run in third-person "the stars say" voice.
Full table in `candidates.md`.

## Program

`main.ts` (Node 22/24, no dependencies) writes the line to
`/output/entry.txt` and refuses to run if the line ever leaves the
1–159 character gate.

## Verification

- `node main.ts` run twice: `/output/entry.txt` byte-identical both
  times (see hash below), 85 chars / 87 bytes, one line, valid UTF-8,
  no trailing newline — inside the 1–159 gate.
- Output sha256: `d9663c3ec404d8adc8f5e23453c8c2945de1c7409dcd008f3b72292de5884c7c`
  (Node v24.22.1, two runs, byte-identical).
