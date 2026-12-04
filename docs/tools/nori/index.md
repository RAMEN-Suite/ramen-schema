---
title: Nori – Project Modelling
sidebar_label: Overview
description: Create RAMEN project models visually with Nori.
slug: /tools/nori
---

# Nori – Project Modelling

Nori is the modelling tool of the RAMEN Suite. You use it to decide what your edition records: which node types exist, which properties they have, how they connect, and which kinds of annotation editors can create. Nori runs in the browser at [nori.ramen-schema.org](https://nori.ramen-schema.org).

## The workspace

![The Nori workspace with the Refinements and Base nodes panels on the left, the model graph in the centre, and the Details and Model levels panels on the right.](/images/tools/nori/nori-workspace.jpg)

| Area         | What it does                                                                                      |
| ------------ | ------------------------------------------------------------------------------------------------- |
| Toolbar      | Undo and redo, the select and draw tools, layout controls, panel toggles, validation, and export. |
| Graph        | Shows node types as boxes and relationships as arrows. Select a box to see its details.           |
| Refinements  | Lists your node types under the RAMEN base type they refine. `+` creates a new refinement.        |
| Base nodes   | Lists the types available on each model level, including RAMEN's own types.                       |
| Details      | Shows the properties of the selected node type. **Edit node** opens the node editor.              |
| Model levels | Lists the model levels of the project, from RAMEN at level `0` to your own model.                 |

## Tutorials

Each tutorial takes a few minutes and builds on the correspondence example that Nori can create for you.

1. [Create a project](/tools/nori/create-project) – start from an empty model or from the example.
2. [Add node types](/tools/nori/node-types) – refine RAMEN's base types into your own types.
3. [Add properties and rules](/tools/nori/properties) – describe what each record holds.
4. [Connect node types](/tools/nori/relationships) – allow relationships and set how many are permitted.
5. [Define annotation types](/tools/nori/annotation-types) – decide which kinds of annotation editors can create.
6. [Check and export the model](/tools/nori/check-and-export) – validate the model and pass it on to other tools.

The [concept guides](/concepts) explain the ideas behind each step; the [worked example](/specification/example) shows the files a model like this produces.
