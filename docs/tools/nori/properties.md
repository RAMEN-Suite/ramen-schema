---
title: Add properties and rules
description: Add properties to a node type, choose data types, and set validation rules.
slug: /tools/nori/properties
---

import Screenshot, { Marker } from '@site/src/components/Screenshot';

export const editorMarkers = [{ x: 8.47, y: 5.29 }, { x: 60.33, y: 3.97 }, { x: 46.69, y: 12.1 }, { x: 50.62, y: 28.31 }, { x: 69.83, y: 42.79 }, { x: 48.55, y: 88.69 }];

# Add properties and rules

Properties describe what each record holds. In this chapter you give `Letter` a date and a summary, decide which values are acceptable, and use suggestions for `Text`.

## Open the node editor

Select `Letter` in the graph and choose **Edit node** in **Details**.

<Screenshot
  src="/images/tools/nori/nori-node-editor.jpg"
  alt="The node editor for Letter, with numbered markers: 1 the type Letter, which refines Collection, above its place in the graph; 2 the tabs Properties and Relationships; 3 Inherited properties uuid and label; 4 the section From Brons Correspondence with date and summary; 5 the empty row New property; 6 Property suggestions."
  markers={editorMarkers}
/>

| Part                                        | What it does                                                                           |
| ------------------------------------------- | -------------------------------------------------------------------------------------- |
| <Marker n={1}>Type</Marker>                 | Name of the type and the type it refines, above its neighbours in the graph            |
| <Marker n={2}>Tabs</Marker>                 | Switch between **Properties** and **Relationships**; `Annotation` adds **Annotations** |
| <Marker n={3}>Inherited properties</Marker> | Properties from RAMEN and lower levels; they cannot be changed here                    |
| <Marker n={4}>Your project</Marker>         | The properties you add, in a section named after your project                          |
| <Marker n={5}>New property</Marker>         | The row where you add the next property                                                |
| <Marker n={6}>Property suggestions</Marker> | Common additions that fit the base type                                                |

## Add properties

1. In the row **New property…** <Marker n={5} />, type `date`.
2. In the data type field next to it, type `Date` and press <kbd>Enter</kbd>. Nori creates the property.
3. Type `summary` in the new empty row and press <kbd>Enter</kbd>. Without a choice, the data type is `String`.

`Date` accepts calendar dates such as `1898-12-19`. Other built-in choices include `DateTime`, `URI`, `Email`, `Integer`, `Float`, and `Boolean`. For `Person`, add `gnd` as `URI` and `birthDate` as `Date` in the same way.

Each property row has these controls, from left to right:

| Control            | Use it to                                                            |
| ------------------ | -------------------------------------------------------------------- |
| Handle (⋮⋮)        | drag the property to another position                                |
| Book icon          | open the data types, see [Create data types](/tools/nori/data-types) |
| Layers icon        | allow several values, for example several dates for one letter       |
| Sliders icon       | open the settings and validation rules of the property               |
| Copy and bin icons | duplicate or remove the property                                     |

## Make a property required

<Screenshot
  src="/images/tools/nori/nori-property-settings.jpg"
  alt="Settings for date. Under General, Require a value is switched on, Read-only values is off, and Use as ID is unavailable because uuid is already the ID. The description explains the date."
  width={600}
/>

Select the sliders icon in the `date` row.

- **Require a value** makes the property mandatory. Switch it on: every letter needs a date. Required properties show a red asterisk. In the model file, this sets the property's lower [bound](/specification/reference-model#properties-and-constraints) to `1`.
- **Read-only values** tells editing tools that a value cannot change once set.
- **Use as ID** marks the property that identifies a record. The specification calls it a [key](/specification/reference-model#properties-and-constraints). RAMEN's `uuid` already does this, so the switch is unavailable.
- **Description** explains the property to the people who record data. Write one for every property whose meaning is not obvious.

When **Allow multiple values** is on, a third tab, **List settings**, controls the number of values, whether their order is kept, and whether a value may repeat.

## Restrict values

<Screenshot
  src="/images/tools/nori/nori-property-rules.jpg"
  alt="The Validation rules tab for summary. Maximum text length is 500; minimum length, text pattern, and allowed values are empty."
  width={600}
/>

Open the settings of `summary`, switch to **Validation rules**, and set **Maximum text length** to `500`. The available rules depend on the data type:

| Rule                       | Applies to       | Example                                   |
| -------------------------- | ---------------- | ----------------------------------------- |
| Minimum and maximum length | text             | at most 500 characters                    |
| Text pattern               | text             | `^BR-[0-9]{4}$` accepts `BR-0042`         |
| Minimum and maximum value  | numbers          | a page number from 1                      |
| Allowed values             | text and numbers | one value per line, such as `de` and `en` |

The model file stores these rules as [constraints](/specification/reference-model#properties-and-constraints). A pattern is a regular expression. Start it with `^` and end it with `$` so that it must match the whole value.

:::tip

If several properties need the same rule, define it once as a [data type](/tools/nori/data-types) instead of repeating it on each property.

:::

## Use property suggestions

<Screenshot
  src="/images/tools/nori/nori-property-suggestions.jpg"
  alt="The Property suggestions bar with Add provenance, Add text, and Add image."
/>

Below the editor, **Property suggestions** <Marker n={6} /> offers common additions that fit the base type. Open `Text` and choose **Add text**: Nori adds a `text` property for the transcription. Add a `language` property by hand. Other suggestions add provenance (who created a record and when), an image URL, a language, or a media type. See [Provenance](/concepts/related-standards#provenance) for why provenance matters.

<Screenshot
  src="/images/tools/nori/nori-letter-properties.jpg"
  alt="The node editor for Letter after the next chapter: date (Date, required), summary (String), shelfmark (Shelfmark), and kind (LetterKind)."
/>

The [reference model](/specification/reference-model#properties-and-constraints) describes the rules RAMEN supports.

Next: [Create data types](/tools/nori/data-types).
