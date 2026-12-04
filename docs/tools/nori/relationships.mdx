---
title: Connect node types
description: Allow relationships between node types and set how many connections are permitted.
slug: /tools/nori/relationships
---

import Screenshot from '@site/src/components/Screenshot';

# Connect node types

A relationship in the model allows records of two types to be connected. RAMEN decides which relationships exist between its base types; your model chooses which of them your types use and how often.

| Relationship     | From                  | To         | Means                                  |
| ---------------- | --------------------- | ---------- | -------------------------------------- |
| `PART_OF`        | Collection or Content | Collection | belongs to, such as a text to a letter |
| `HAS_ANNOTATION` | any type              | Annotation | carries an annotation                  |
| `REFERS_TO`      | Annotation            | any type   | the annotation is about that record    |

People and places are not connected to letters directly. A letter mentions a person through an annotation that `REFERS_TO` the person. This keeps every statement traceable to a passage. See [Recording Statements as Annotations](/concepts/why-ramen#recording-statements-as-annotations).

## Draw relationships

<Screenshot
  src="/images/tools/nori/nori-draw-relationship.jpg"
  alt="The draw tool is active and Annotation is selected as the source. A hint asks for a target node."
/>

1. Choose the draw tool in the toolbar (<kbd>L</kbd>).
2. Drag from `Text` to `Letter`, or select the two nodes one after the other. Nori creates `PART_OF`, because it is the only relationship RAMEN permits in this direction.
3. Connect the remaining pairs in the same way:
   - `Text` → `Annotation` (`HAS_ANNOTATION`)
   - `Letter` → `Annotation` (`HAS_ANNOTATION`)
   - `Annotation` → `Person` (`REFERS_TO`)
   - `Annotation` → `Place` (`REFERS_TO`)
4. Return to the select tool (<kbd>V</kbd>).

The direction matters. If no relationship is permitted in the direction you drew, Nori says so and creates nothing. To connect a node to itself, for example to nest letters in a bundle of letters, double-click it with the draw tool.

<Screenshot
  src="/images/tools/nori/nori-model-complete.jpg"
  alt="The graph after drawing: Text PART_OF Letter, Text and Letter HAS_ANNOTATION Annotation, Annotation REFERS_TO Person and Place."
/>

Choose **Reset layout** (<kbd>⇧ R</kbd>) to arrange the graph and **Fit to screen** (<kbd>F</kbd>) to bring all nodes into view. You can also drag nodes, scroll to zoom, and drag the background to pan.

## Set how many connections are allowed

<Screenshot
  src="/images/tools/nori/nori-relationship-bounds.jpg"
  alt="The Relationships tab of Letter. For Text PART_OF Letter, the bounds menu next to Letter offers Any number, Optional, Required, and At least one, as well as Min and Max fields."
/>

1. Open `Letter` in the node editor and switch to **Relationships**. Each row reads from left to right: source type, its bounds, relationship, bounds, target type.
2. In the row `Text – PART_OF – Letter`, select the bounds next to `Letter`.
3. Choose **Required**. Every text now belongs to exactly one letter.

Read the bounds next to a type as “how many of this type for one record at the other end”. The bounds next to `Text` stay at `0…∞`, so a letter can have any number of texts. Use the presets **Optional** (`0…1`), **Required** (`1`), **At least one** (`1…∞`), or enter **Min** and **Max** yourself.

To remove a relationship, select the bin icon in its row, or use the remove tool (<kbd>E</kbd>) in the graph and select the arrow.

See [Restricting relationships](/specification/reference-model#restricting-relationships) for the rule behind this view.

Next: [Define annotation types](/tools/nori/annotation-types).
