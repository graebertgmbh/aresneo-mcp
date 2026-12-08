---
name: neo-model-data
description: Use when the user asks about the content of a Revit model in ARES Neo: finding elements by category, type or parameter value, one element's parameters, room, door and window schedules, levels, which views show an element, queries and counts, or checks of the model's data such as duplicate or missing marks.
---

# Model data in ARES Neo

## 0. What ARES Neo knows
- ARES Neo knows the elements that appeared in a view sent to it, with their parameters. Elements that were never in an exported view are unknown, and edits made in Revit since the last export are not there yet. Say so when an answer depends on it.
- Linked models can be read on request; they are read-only.

## 1. Counting
- There are two counts. **Elements** counts each element once. **Appearances** counts an element once per view it is visible in: a wall visible in twelve views counts twelve. For "how many walls are in the model", count elements.
- A listing capped at a number is a sample, never a total. Report the total the result gives.
- Categories use Revit's names with the `OST_` prefix (`OST_Walls`, `OST_Doors`). List the model's categories when unsure.

## 2. Finding and reading
- Find elements by category, family, type and parameter value ("doors without a fire rating", "walls thicker than 300 mm"). Numbers compare in the unit the model shows the parameter in.
- For one element, read all its instance and type values. For "where is it shown", list the views and sheets that show it.
- For room, door and window schedules, use the schedule of the model or of a drawing set.

## 3. Checks
- Data checks find duplicate marks, missing marks, values that differ from the rest of their type, and spelling variants. Present them as hints to review, grouped by category, never as errors.

## 4. Boundaries
Nothing here changes the model. Values are edited in Revit. Say so when the user asks to fix a value.

## 5. Report
Answer with the number and its unit first ("42 doors, each counted once"), then a table of the elements that matter.
