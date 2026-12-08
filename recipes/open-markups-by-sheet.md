# Summarise open markups by sheet

**Skill:** `neo-review` · **Access:** read only (changes to reply or resolve) · **Difficulty:** easy

Before a coordination meeting: which sheets have open markups, what they say, and who is waiting on whom.

<!-- TODO(confirm): run this prompt against a live ARES Neo and replace the steps below with what you saw. -->

## Prompt
> Which sheets in the Tower model have open markups? Summarise each sheet's markups in one line and list the ones older than two weeks.

## What the assistant does
1. Finds the model and lists its sheets with their open markup counts.
2. Lists the open markups of those sheets with author, date and text, and reads the threads of the older ones.
3. Groups them by sheet and marks the ones older than two weeks.

## Result
A table with one row per sheet (number, name, open markups, oldest, one-line summary), then the list of old markups.

## Tips
- Follow up with "Draft a reply to the markup on A-201 saying the door was moved": the assistant shows the text and posts it only after you agree (needs changes allowed).
