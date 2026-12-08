# What changed in my model this week

**Skill:** `neo-models` · **Access:** read only · **Difficulty:** easy

A Monday-morning catch-up for a project lead: new drawings, new markups, failed runs, and whether ARES Neo is up to date with Revit.

<!-- TODO(confirm): run this prompt against a live ARES Neo and replace the steps below with what you saw. -->

## Prompt
> What changed in the Tower model since last Monday? Is ARES Neo up to date with the latest ACC version?

## What the assistant does
1. Finds the model named "Tower" among your models.
2. Reads the model's changes since last Monday: views with new versions, new sheet PDFs, markups raised and resolved, config changes and failed jobs.
3. Reads the model's version status: the version on ARES Neo, how it got there, and whether ACC has a newer one.

## Result
A short summary, then a table per kind of change, ending with whether an Update from Revit is due.

## Tips
- Ask the same question next week with "since the last time you checked": the change report returns the time to start from.
- For a whole project, name the project instead of the model and ask for one line per model.
