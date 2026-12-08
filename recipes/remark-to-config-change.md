# Turn a drawing remark into a config change

**Skill:** `neo-annotation-setup` · **Access:** changes · **Difficulty:** medium

A reviewer says "the room tags sit on top of the door swings": find the setting, try it on a few views, and save it only when it helps.

<!-- TODO(confirm): run this prompt against a live ARES Neo and replace the steps below with what you saw. -->

## Prompt
> On the Level 2 floor plans of the Tower model, room tags overlap door swings. Which setting changes that? Try it on two of those views before saving anything.

## What the assistant does
1. Looks the remark up in the config catalog and names the setting and the layer it belongs on.
2. Reads the current value on that layer.
3. Runs Compare with architect with the unsaved change on two views and compares overlaps and the score with the previous run.
4. Shows the change as a dry run and saves it only after you confirm.

## Result
The setting, the views tried with before and after numbers, and, if you agreed, the saved version of the layer.

## Tips
- Each trial is a worker run of a few minutes.
- Every save is a version: "restore the view template's config from yesterday" undoes it.
