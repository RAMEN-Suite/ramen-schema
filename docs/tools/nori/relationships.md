---
title: Connect node types
description: Allow relationships between node types and set how many connections are permitted.
slug: /tools/nori/relationships
---

# Connect node types

A relationship in the model allows records of two types to be connected. In this tutorial you allow witnesses to belong to letters and require each text to belong to exactly one letter.

## Draw a relationship

![The draw tool is active. A new PART_OF arrow leads from Witness to Letter, and a hint explains how to connect nodes.](/images/tools/nori/nori-draw-relationship.jpg)

1. Choose the draw tool in the toolbar.
2. Drag from `Witness` to `Letter`. You can also select the two nodes one after the other.
3. Between two collections, RAMEN permits only `PART_OF`, so Nori creates it directly: a witness can now be part of a letter.
4. Return to the select tool to keep editing.

Double-click a node with the draw tool to connect it to itself, for example to nest one `Corpus` in another.

## Set how many connections are allowed

![The Relationships tab of Letter. For Text PART_OF Letter, a menu offers Any number, Optional, Required, and At least one, as well as minimum and maximum fields.](/images/tools/nori/nori-relationship-bounds.jpg)

1. Open `Letter` in the node editor and switch to the **Relationships** tab. Each row reads from left to right: source type, its bounds, relationship, bounds, target type.
2. In the row `Text – PART_OF – Letter`, select the bounds next to `Letter`.
3. Choose **Required**. One text now belongs to exactly one letter.

Read the bounds next to a type as “how many of this type for one record at the other end”. The bounds next to `Text` stay at `0…∞`, so a letter can have any number of texts. Use the presets **Optional** (`0…1`), **Required** (`1`), **At least one** (`1…∞`), or enter a minimum and maximum yourself.

See [Restricting relationships](/specification/reference-model#restricting-relationships) for the rule behind this view.

Next: [Define annotation types](/tools/nori/annotation-types).
