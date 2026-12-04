---
title: Define annotation types
description: Define the kinds of annotation that can be created and the connections each kind requires.
slug: /tools/nori/annotation-types
---

import Screenshot from '@site/src/components/Screenshot';

export const annotationMarkers = [{ x: 69.42, y: 3.97 }, { x: 51.16, y: 9.26 }, { x: 69, y: 16.53 }, { x: 93.6, y: 58.47 }, { x: 93.6, y: 70.44 }];

# Define annotation types

Annotation types decide what can be marked: a person mentioned in a text, a paragraph, or the sending of a letter. Each annotation type has its own properties and rules for what it annotates and what it refers to. The specification calls this definition an [annotation shape](/specification/reference-model#annotation-shapes-and-selectors). In this chapter you create `person` yourself and take `place`, `paragraph`, and `sent` from Nori's vocabulary.

## Create an annotation type

<Screenshot
  src="/images/tools/nori/nori-annotation-type.jpg"
  alt="The Annotations tab of the Annotation node. The type person annotates exactly one Text and references exactly one Person. Numbered markers 1 to 5 show the tab, the plus next to the project name, the Annotation type field, and the plus buttons for Annotates and References."
  markers={annotationMarkers}
/>

The numbers in the screenshot match the steps.

1. Open `Annotation` in the node editor and switch to **Annotations**.
2. Select **`+`** next to your project name.
3. Enter `person` as **Annotation type** and `Mention of a person in the text.` as description.
4. Next to **Annotates**, select **`+`** and choose `Text`. A `person` annotation marks a passage of a text.
5. Next to **References**, select **`+`** and choose `Person`.

The annotation type is the value stored in each annotation's `type`, so use short lowerCamelCase names. It must be unique on this node, including annotation types inherited from other levels.

## Set how many targets are allowed

<Screenshot
  src="/images/tools/nori/nori-annotation-count.jpg"
  alt="The count menu of the Person reference, offering Any number, Optional, Required, and At least one."
/>

**Annotates** starts at exactly one target; **References** starts at any number. Select the count next to `Person` and choose **Required**: a `person` annotation without a person, or with two, now fails validation.

The targets you can choose come from the relationships you drew in [chapter 5](/tools/nori/relationships). If a target is missing, draw the relationship first. The pencil icon in a rule lets you add more targets: a rule with `Person` and `Place` accepts either.

## Take types from the vocabulary

<Screenshot
  src="/images/tools/nori/nori-annotation-vocabulary.jpg"
  alt="The Annotation vocabulary dialog, showing the Correspondence category with letterOpening, letterClosing, salutation, signature, dateline, postscript, and address."
/>

**Annotation vocabulary** below the editor collects common annotation types in eight categories, from text structure and textual changes to names and entities. Each comes with a description and, where useful, properties.

1. Open **Names & entities** and select **`+`** next to `place`.
2. Open **Correspondence** and add `sent`.
3. Open **Text structure** and add `paragraph`.
4. Close the dialog. The new types appear in the list.

Vocabulary types record their source and matching terms in other standards, such as TEI's `placeName` for `place`. They still need rules: give `place` the rules **Annotates** `Text` and **References** `Place` (**Required**), and `paragraph` the rule **Annotates** `Text`.

## Add properties to an annotation type

<Screenshot
  src="/images/tools/nori/nori-annotation-sent.jpg"
  alt="The annotation type sent with the properties date, notBefore, and notAfter of type Date, annotating exactly one Letter."
/>

`sent` came with the properties `date`, `notBefore`, and `notAfter`, so you can record an exact or an approximate date of sending. Give it the rules **Annotates** `Letter` and **References** `Person`: a `sent` annotation says who sent a letter and when.

Annotation properties work like node properties, including settings and validation rules. A property that all annotation types share, such as a `certainty`, can be defined once on the `Annotation` node under **Properties** instead.

See [Typing Content Annotations](/concepts/content#typing-content-annotations) for the idea and the [worked example](/specification/example#the-annotation-shape) for the resulting file.

Next: [Check and export the model](/tools/nori/check-and-export).
