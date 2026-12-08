---
name: neo-drawing-sets
description: Use when the user works with ARES Neo drawing sets: listing or building a set of sheets, changing its sheets or rule, running its Overlap or Tagging report, issuing a deliverable and reading the drawing register, or scheduling recurring Update from Revit runs and reports.
---

# Drawing sets, reports and schedules in ARES Neo

## 0. Words
- A **drawing set** is a named package of sheets (and views placed on no sheet) that scopes updates, review, reports and downloads. It is either a **fixed list** of sheets or a **rule** (for example "sheet numbers starting with A-1") that is evaluated again every time.
- A set imported from a Revit sheet set is refreshed by Revit; to change one, copy it first.
- A **deliverable** is a set typed Deliverable. **Issuing** it freezes its sheets and their revisions in the drawing register.

## 1. Find or build the set
- List the model's sets and pick by name. Say whether each is shared or personal, fixed or rule-based.
- Before you save a rule set, preview which sheets the rule holds right now and show the user the list.
- To add or remove single sheets from a rule set, turn it into a fixed list first (pin it), and say so.
- Create, change or delete a set only when the user asks; deleting a set never deletes its sheets, but it turns off any schedule that used it.

## 2. Reports
- An Overlap report lists labels whose text is crossed by other drawing; a Tagging report lists what is tagged and what is missing. Each is one PDF for the set.
- Queue a report, tell the user it runs in the background, and read the set's reports list to get the result.

## 3. Issue
- Check the set's review first: say how many sheets are ready (verdict OK) and which are not.
- Issue only after the user confirms. Issuing records the package in ARES Neo; it never sends or emails anything. Withdraw an issue only when the user says it was a mistake.

## 4. Schedules
- A schedule runs Update from Revit (whole model, a shared set, or a sheet-browser folder) or a set's reports, on a clock or after an Update from Revit schedule finishes.
- Before saving one, repeat back the scope, the time and the time zone. Only shared sets can be scheduled. Run a schedule now only when the user asks.

## 5. Report
Say what the set holds (count and the first few sheets), what was changed or queued, and where the result will appear.
