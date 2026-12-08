# Check a drawing set and issue it

**Skill:** `neo-drawing-sets` · **Access:** changes · **Difficulty:** medium

Before an issue date: are all sheets of the deliverable reviewed and OK, and then record the issue in the drawing register.

<!-- TODO(confirm): run this prompt against a live ARES Neo and replace the steps below with what you saw. -->

## Prompt
> Is the "IFC-03 GA Plans" set in the Tower model ready to issue? If every sheet is OK, issue it.

## What the assistant does
1. Finds the drawing set and reads its review: verdict per sheet, sheets sent back, sign-off.
2. If a sheet is not OK, lists those sheets and stops.
3. If every sheet is OK, asks you to confirm, then issues the set and reads the drawing register to show the recorded issue.

## Result
Either a list of the sheets that block the issue, or the issue as recorded in the drawing register (sheets and revisions).

## Tips
- Issuing records the package in ARES Neo; it never sends or emails anything.
- The set must be a deliverable. If it is not, the assistant can change its type first, after you confirm.
