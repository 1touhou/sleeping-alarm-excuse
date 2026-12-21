# Funniest Excuse for Sleeping Through Your Alarm

[![Bounty](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c)
[![Rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/1touhou/sleeping-alarm-excuse/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/leaderboard)
[![Reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/1touhou/sleeping-alarm-excuse/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/leaderboard)

> Sorry, I heard it, then dreamed I got up, showered, ate toast and left, so my brain clocked in without me.

## The line

The excuse does not deny the alarm — it admits hearing it, then blames a
dream that ran the whole morning routine: got up, showered, ate toast,
left. The toast is the small believable detail a half-asleep person would
actually include, and it sells the lie. The payoff turns the blame on the
speaker's own brain, which apparently clocked in and started the day
without him. It sounds like something muttered while still half asleep,
not a polished one-liner, and it needs no dead phone or broken alarm.

## How it works

`main.ts` holds the line as a constant, validates it (1–140 characters,
single line, printable ASCII, no leading/trailing or double spaces), writes
it plus a trailing newline to `entry.txt` inside `OUTPUT_DIR` (default
`/output`), then reads the file back and verifies it matches exactly.
Node standard library only; no dependencies.

## Run it

```sh
OUTPUT_DIR=/tmp/sleeping-alarm-out node main.ts
cat /tmp/sleeping-alarm-out/entry.txt
```
