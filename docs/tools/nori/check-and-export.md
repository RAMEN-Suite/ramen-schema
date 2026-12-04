---
title: Check and export the model
description: Validate a Nori model, fix reported issues, and export it for other tools.
slug: /tools/nori/check-and-export
---

import Screenshot, { Marker } from '@site/src/components/Screenshot';

export const issueMarkers = [{ x: 22.93, y: 46.1 }, { x: 59.3, y: 34.79 }, { x: 61.57, y: 49.34 }, { x: 59.9, y: 61.31 }];

# Check and export the model

Before others record data with your model, check it and export it.

## Validate the model

<Screenshot
  src="/images/tools/nori/nori-validation.jpg"
  alt="The Model validation dialog reports that the model is valid."
  width={432}
/>

Choose the shield icon in the toolbar (<kbd>⇧ V</kbd>). **Model validation** either confirms that the model is valid or lists the problems to fix. The node editor has the same button for the node you are editing.

Nori prevents most mistakes while you edit, so issues usually come from imported files: a model from another project, an older version, or one written by hand or with [AI assistance](/tools/nori/advanced/ai-assistance).

## Fix reported issues

<Screenshot
  src="/images/tools/nori/nori-validation-issues.jpg"
  alt="Model validation found two issues: Duplicate property name and Invalid value rule. The details of the second explain that a value rule cannot be checked, that it occurs in Shelfmark, and how to fix it. Numbered markers: 1 the selected issue, 2 What is wrong, 3 Where does it occur, 4 How can I fix it."
  markers={issueMarkers}
/>

Select an issue <Marker n={1} /> to see **What is wrong?** <Marker n={2} />, **Where does it occur?** <Marker n={3} />, and **How can I fix it?** <Marker n={4} />. Select the element under **Where does it occur?** to jump to it, fix it, and run the check again until the model is valid.

Model validation checks the model itself. Recorded data is checked later against this model, as described in [Validation](/specification/validation).

## Export the model

| Toolbar action      | Result                                                             |
| ------------------- | ------------------------------------------------------------------ |
| **Export model**    | Saves the model as a RAMEN file for other tools (<kbd>⇧ ⌘ E</kbd>) |
| **Export as image** | Saves the graph as SVG (<kbd>⇧ S</kbd>) or PNG (<kbd>⇧ P</kbd>)    |

The RAMEN file contains your model together with the RAMEN reference model it builds on, so other tools can load it on its own. It follows the [RAMEN file schema](/specification/json-schemas). Export also serves as a backup of the project stored in your browser.

## Change the look of the graph

<Screenshot
  src="/images/tools/nori/nori-node-colours.jpg"
  alt="The Adjust node colours dialog with one colour each for Collection, Entity, Content, and Annotation, and the buttons Shuffle palette and Reset colours."
  width={400}
/>

**Node colours** (<kbd>C</kbd>) sets one colour per base type; your refinements share it. Colours apply to the graph and to exported images, for example for a project description.

## Share and continue

- Others load an exported file with **Import model** on the start page. Nori creates a new project from it.
- **Open project** on the start page lists all projects in this browser. Search them, **Duplicate** a project to try out larger changes, or **Remove** one you no longer need.
- Select the project name in the toolbar (<kbd>P</kbd>) to rename the project or change its description.

You have now built a complete project model. The advanced chapters show how to [build on a shared model](/tools/nori/advanced/model-levels), [reuse work](/tools/nori/advanced/reuse), and [work with an AI assistant](/tools/nori/advanced/ai-assistance).
