---
title: Check and export the model
description: Validate a Nori model and export it for other tools.
slug: /tools/nori/check-and-export
---

# Check and export the model

Before others record data with your model, check it and export it.

## Validate the model

![The Model validation dialog reports that the model is valid.](/images/tools/nori/nori-validation.jpg)

Choose the shield icon in the toolbar. **Model validation** either confirms that the model is valid or lists the problems to fix. The node editor has the same button for the node you are editing.

Model validation checks the model itself. Recorded data is checked later against this model, as described in [Validation](/specification/validation).

## Export and share

| Toolbar action      | Result                                                                  |
| ------------------- | ----------------------------------------------------------------------- |
| **Export model**    | Downloads the model as a file for other RAMEN tools (<kbd>⇧ ⌘ E</kbd>). |
| **Export as image** | Saves the graph as a picture, for example for a project description.    |

Others can load an exported model with **Import model** on the Nori start page.

## Build on a shared model

The **Model levels** panel shows the levels your project builds on. RAMEN is level `0`; the example model is level `1`. **Create level** adds a level on top, for example when several projects share a correspondence model and each adds its own types. See [Model levels](/specification/reference-model#model-levels).
