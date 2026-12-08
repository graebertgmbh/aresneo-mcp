# Find doors with missing data

**Skill:** `neo-model-data` · **Access:** read only · **Difficulty:** easy

Before a door schedule goes out: which doors have no fire rating or no mark, and are any marks used twice.

<!-- TODO(confirm): run this prompt against a live ARES Neo and replace the steps below with what you saw. -->

## Prompt
> In the Tower model, which doors have no fire rating? And are there duplicate or missing door marks?

## What the assistant does
1. Finds the doors of the model whose fire rating is empty, counting each door once.
2. Runs the model's data checks and keeps the findings for doors: duplicate marks and missing marks.

## Result
The number of doors without a fire rating with a table (mark, type, level), then the duplicate and missing marks.

## Tips
- ARES Neo knows only doors that appeared in a view sent to it. Doors on views never exported are not counted.
- Fix the values in Revit, then update from Revit and ask again.
