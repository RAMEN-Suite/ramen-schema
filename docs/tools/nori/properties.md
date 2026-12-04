---
title: Add properties and rules
description: Add properties to a node type, choose data types, and set validation rules.
slug: /tools/nori/properties
---

# Add properties and rules

Properties describe what each record holds. In this tutorial you give `Letter` a `date` and decide which values are acceptable.

## Add a property

![The node editor for Letter. The new property date is being created, and the data type list offers Date and DateTime.](/images/tools/nori/nori-add-property.jpg)

1. Select `Letter` in the graph and choose **Edit node**. The node editor opens on the **Properties** tab.
2. Under **Inherited properties** you see `uuid` and `label` from RAMEN. Your own properties go in the section for your model.
3. In the empty row, type `date` as the property name.
4. In the data type field, search for `Date` and select it. `Date` accepts calendar dates such as `1898-12-19`.
5. Select **`+`** to create the property.

The layers icon next to the data type allows several values, for example several dates for one letter.

## Set rules for a property

![The settings for date. Under General, switches for Require a value, Read-only values, and Use as ID, followed by a description field.](/images/tools/nori/nori-property-settings.jpg)

Select the settings icon in the property row.

- **Require a value** makes the property mandatory.
- **Read-only values** tells editing tools that a value cannot change once set.
- **Use as ID** marks the property that identifies a record. RAMEN's `uuid` already does this.
- **Description** explains the property to the people who record data.

![The Validation rules tab with fields for minimum and maximum text length, a text pattern, and allowed values.](/images/tools/nori/nori-property-rules.jpg)

**Validation rules** restrict the values themselves: a minimum or maximum text length, a text pattern written as a regular expression, or a list of allowed values with one value per line. A pattern such as `^[A-Z]{2}-[0-9]+$` must match the whole value because it starts with `^` and ends with `$`.

:::tip

**Property suggestions** below the editor offer common additions. **Add provenance**, for example, adds properties for who created a record and when. See [Provenance](/concepts/related-standards#provenance).

:::

The [reference model](/specification/reference-model#properties-and-constraints) describes the rules RAMEN supports.

Next: [Connect node types](/tools/nori/relationships).
