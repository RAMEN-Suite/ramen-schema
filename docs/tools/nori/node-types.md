---
title: Add node types
description: Refine RAMEN base types into project types such as Witness or Letter.
slug: /tools/nori/node-types
---

# Add node types

Every project type refines one of RAMEN's four base types: `Collection`, `Content`, `Annotation`, or `Entity`. In this tutorial you add `Witness`, a surviving copy of a letter, as a new collection type.

![A new Witness node, refining Collection, appears in the graph and in the Refinements panel.](/images/tools/nori/nori-refine-node.jpg)

1. In the **Refinements** panel, find the **Collection** group.
2. Select **`+`** next to it. Nori adds a new node to the list and to the graph.
3. Type `Witness` and press <kbd>Enter</kbd>.

The **Details** panel now shows the properties `Witness` inherits from `Collection`: a required `uuid` and a required `label`. Every witness you record later will have both.

:::tip

You can also refine one of your own types. In the **Base nodes** panel, the refine icon next to `Letter` creates a type that inherits everything `Letter` has. **Duplicate node** copies a type with its properties.

:::

Why refine at all? Tools recognise `Witness` as a collection and can work with it without knowing your project. See [Project-Specific Refinement](/concepts#project-specific-refinement).

Next: [Add properties and rules](/tools/nori/properties).
