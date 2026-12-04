---
title: Define annotation types
description: Define the kinds of annotation editors can create and the connections each kind requires.
slug: /tools/nori/annotation-types
---

# Define annotation types

Annotation types decide what editors can mark in a text, such as a person, a place, or a paragraph. Each annotation type has its own properties and connections. In this tutorial you look at the `person` annotation type of the example and how it links a passage to a person.

## Name the annotation type

![The Annotations tab of the Annotation node. The list shows paragraph, person, place, received, and sent; person is selected with its type name and description.](/images/tools/nori/nori-annotation-type.jpg)

1. Select `Annotation` in the graph and choose **Edit node**.
2. Switch to the **Annotations** tab. The list shows the annotation types of this node.
3. Select `person`, or create a new annotation type with **`+`**.
4. The **Annotation type** is the name stored in each annotation's `type`. It must be unique on this node, including inherited annotation types.

## Set what it annotates and references

![The person annotation type annotates exactly one Text and references exactly one Person.](/images/tools/nori/nori-annotation-connections.jpg)

Scroll down in the annotation type:

- **Properties** adds values that only this kind of annotation has, such as a comment text.
- **Annotates** lists the types an annotation of this kind can be attached to. Here: exactly one `Text`.
- **References** lists the types it can refer to. Here: exactly one `Person`.

An annotation can only use the connections listed here. A `person` annotation that refers to no person, or to two, fails validation.

:::tip

**Annotation vocabulary** at the bottom of the editor suggests common annotation types for text structure, correspondence, textual changes, and names and entities.

:::

See [Typing Content Annotations](/concepts/content#typing-content-annotations) for the idea and the [worked example](/specification/example#the-annotation-shape) for the resulting file.

Next: [Check and export the model](/tools/nori/check-and-export).
