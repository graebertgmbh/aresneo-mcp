---
name: neo-review
description: Use when the user wants to review drawings in ARES Neo: open markups and their threads, sheets that need a look, sheet verdicts in a drawing-set review, review assignments, or the fix queue; or wants to raise, answer, resolve or reopen markups.
---

# Reviewing drawings in ARES Neo

## 0. Two kinds of review
- **Sheet verdicts** belong to a drawing-set review: each sheet is Not reviewed, OK, or Fix with… (model data and layout go to the model author in Revit; tagging, dimensions, keynotes and views go to the ARES Neo fix queue). A sheet is ready for issue when its verdict is OK.
- **Version review** is the review status of one version of a view, with review assignments. It is separate from sheet verdicts: a sheet can be ready in one and not in the other. When the user says "review", find out which they mean.

## 1. Markups
- Start from the sheets with open markups, then list the markups of the sheets the user cares about: sheet, view, author, date, text and status.
- Read a markup's whole thread before you summarise or answer it.
- Draft replies in the user's words and post them only after the user approves the text. Replies notify the author and earlier commenters.
- Change a status (resolve, won't fix, rejected, need info, reopen) only when the user asks. Resolving records that someone fixed it; it fixes nothing.
- A markup carried forward from an earlier version may no longer apply: show where it came from, and confirm it still applies only on the user's word.
- Delete a markup only when the user says it was raised by mistake; only its author can.

## 2. Drawing-set review
- Read the set's review: how many sheets are ready, which are sent back and with which fix categories, who gave each verdict, and whether the set is signed off.
- Show the verdict history of a sheet when the user asks why it is in its state.

## 3. Fix queue and assignments
- The fix queue lists sheets and views whose verdict is Fix with an ARES Neo category and is not done yet. Group it by category or by drawing set, whichever the user asks for.
- Review assignments say who has to review which version. Assign a reviewer only when the user names the person.

## 4. Report
End with a short review summary: what is open, what is ready, what is blocked and on whom, and the next steps the user agreed.
