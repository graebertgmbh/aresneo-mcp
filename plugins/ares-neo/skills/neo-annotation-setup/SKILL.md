---
name: neo-annotation-setup
description: Use when the user wants to change how ARES Neo tags and dimensions drawings: a remark about a drawing ("dimensions are too dense", "tag the doors"), reading or changing the processing config, presets, Compare with architect runs and trials, overlap or tag coverage checks, or writing a custom annotation rule.
---

# Annotation setup in ARES Neo

## 0. Words
- The **processing config** decides how ARES Neo annotates. It has layers, applied in order: the project, the model, a view template override, a config preset, and a view override. A value on a later layer wins.
- **Compare with architect** runs a view as if it had no annotations and puts the architect's own annotations on separate layers, so the result can be compared. It never changes the model or its config.
- A **custom rule** is a C# script for what the config cannot do. It runs on real projects only after Graebert staff approve it.

## 1. From a remark to a setting
- Turn the user's words (or screenshot) into a setting with the remark catalog first. If it says no setting does it, say so and why; don't invent a key.
- Read the layer you are about to change and say which layer the change belongs on (one view, a view template, or the whole model). Prefer the narrowest layer that does the job.

## 2. Try before you save
- Run Compare with architect with the unsaved change on one to three views the user picks, then show the result and the score next to the previous trial.
- To choose a value, try a sweep of a few values on one view.
- Each run costs a worker run of a few minutes; say so before starting several.

## 3. Save
- Show the change as a dry run (old value, new value, layer) and save only after the user confirms. Every save is a numbered version that can be restored from the layer's history; if someone saved in between, read the layer again.
- Presets: assign a preset to views, or create one, only on the user's word, and list the views it affects.

## 4. Check the result
- Overlaps, orphaned tags and tag coverage against the label rules tell whether a change helped. Compare the same views before and after.

## 5. Custom rules
- Read the script API reference first, then write the rule, lint it, save it as a draft and preview it on one to three views.
- Show the preview result before asking for publication. Requesting publication hands the code to Graebert staff; it does not publish anything by itself and gives no date.

## 6. Report
Say what was changed, on which layer, what it changed in the drawings you tried, and how to undo it.
