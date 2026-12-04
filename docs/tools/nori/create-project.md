---
title: Create a project
description: Start a Nori project and find your way around the workspace.
slug: /tools/nori/create-project
---

import Screenshot, { Marker } from '@site/src/components/Screenshot';

export const workspaceMarkers = [{ x: 17.97, y: 4 }, { x: 50, y: 36.7 }, { x: 1.72, y: 10.75 }, { x: 1.72, y: 55.42 }, { x: 78.96, y: 10.75 }, { x: 78.96, y: 76.08 }];

# Create a project

A Nori project holds one project model. In this chapter you create an empty project for the Brons correspondence and get to know the workspace.

## Start the project

<Screenshot
  src="/images/tools/nori/nori-home.jpg"
  alt="The Nori start page with the actions Open project, Create project, and Import model."
/>

The start page offers three actions:

- **Open project** continues a project saved in this browser.
- **Create project** starts a new one.
- **Import model** opens a model file that you or someone else exported.

<Screenshot
  src="/images/tools/nori/nori-create-project.jpg"
  alt="The Create project form with the name Brons Correspondence, a description, and the unticked option to start with a correspondence example."
  width={480}
/>

1. Choose **Create project**.
2. Enter `Brons Correspondence` as **Project name**. Names have 3–70 characters and can be changed later.
3. Add a **Description**, such as `Letters of Antje Brons, with the people and places they mention.` It helps others who open the model.
4. Leave **Start with a correspondence example** unticked. You will build the model yourself.
5. Choose **Create project**.

:::tip

Tick **Start with a correspondence example** in a second project if you want to explore a finished model first. It contains letters, texts, people, places, and ready-made annotation types.

:::

## Find your way around

<Screenshot
  src="/images/tools/nori/nori-workspace.jpg"
  alt="The empty Nori workspace, with numbered markers: 1 the toolbar at the top, 2 the empty graph in the centre with buttons for Collection, Entity, Content, and Annotation, 3 Refinements and 4 Base nodes on the left, 5 Details and 6 Model levels on the right."
  markers={workspaceMarkers}
/>

| Area                                | What it does                                                                                    |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| <Marker n={1}>Toolbar</Marker>      | Undo and redo, the select, draw, and remove tools, layout, panel toggles, validation and export |
| <Marker n={2}>Graph</Marker>        | Shows node types as boxes and relationships as arrows                                           |
| <Marker n={3}>Refinements</Marker>  | Lists your node types under the type they refine; **`+`** creates a new one                     |
| <Marker n={4}>Base nodes</Marker>   | Lists the types you can build on, from RAMEN and from your own model                            |
| <Marker n={5}>Details</Marker>      | Shows the properties of the selected node type; **Edit node** opens the node editor             |
| <Marker n={6}>Model levels</Marker> | Lists the model levels, from RAMEN at level `0` to your project at level `1`                    |

Each panel can be closed with its **×** and reopened from the toolbar. Nori saves every change in your browser immediately; there is no save button.

## Choose language and theme

The gear icon at the top right opens **Settings**. Under **Appearance** you choose the interface language (English, German, French, Italian, or Spanish) and a theme. **Animations** can be switched off under **Behaviour**.

:::caution

In the browser, projects live in the storage of the browser you created them in. Clearing site data deletes them. Export your model regularly, as described in [Check and export the model](/tools/nori/check-and-export).

:::

Next: [Add node types](/tools/nori/node-types).
