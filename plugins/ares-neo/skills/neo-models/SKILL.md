---
name: neo-models
description: Use when the user asks about their ARES Neo models, views, sheets or versions: which models they have, what changed since a date, whether ARES Neo is up to date with Revit or Autodesk Construction Cloud, what is waiting for them, or when they want to update drawings from Revit.
---

# Models, drawings and what changed in ARES Neo

## 0. Words
- A **model** is one Revit model. A **project** (a project collection) groups the models of one Autodesk Construction Cloud project. Users say "project" for both: when a request names a project, check whether it is a model or a collection before you answer.
- A **version** of a view is one export of that view from Revit, processed by ARES Neo. A **sheet** has its own PDF and the views placed on it.
- Name things the way the user sees them in ARES Neo (model name, sheet number and name, "version from 3 May"), never by internal IDs alone.

## 1. Find the model first
- List the user's models and pick by name. If several match, show the candidates and ask; never guess between two models.
- Many questions are about a whole project: list its models and answer per model, then summarise.

## 2. What is waiting and what changed
- For "what do I need to do", start from the user's own work list (the Home "My work" list): it is already ordered by urgency.
- For "what changed", ask for the changes since a time and report them grouped: new versions, new sheet PDFs, markups raised and resolved, config changes, failed jobs. Keep the returned time: it is the starting point for the next "what's new since then".
- Say what a change report does not cover: Revit edits nobody exported, and other models.

## 3. Is ARES Neo up to date?
- Read the model's version status: which model version is on ARES Neo, how it got there (Update from Revit on the server, a send from someone's Revit, or ARES Kudo), and whether a newer ACC version exists.
- For one sheet or view, read its status: current, behind, partly exported, or never exported, and why.

## 4. Updating from Revit
- Updating runs a Revit worker on the model and can take hours on a large model. Only start it when the user asks, and confirm the scope first: the whole model, only views on sheets (prefer this), one drawing set, or only the views that changed since the last update ("Update now").
- "Update now" only knows changes that desktop Revit reported at synchronize with central; it leaves out changes that affect every view. Say so when the result reports skipped changes.
- A run already queued or running is returned instead of a new one: report it, don't start another.
- Starting a run needs Manager rights or above and a model stored on Autodesk Construction Cloud. If the user lacks them, say who can do it.

## 5. Report
Answer the question first in one or two sentences, then the details in a short table. Link to the page in ARES Neo when the result gives a link.
