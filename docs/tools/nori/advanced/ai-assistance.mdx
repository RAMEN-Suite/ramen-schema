---
title: Model with AI assistance
description: Use an AI assistant to plan, extend, and review a Nori model, and let Nori check the result.
slug: /tools/nori/advanced/ai-assistance
---

import Screenshot from '@site/src/components/Screenshot';

# Model with AI assistance

Nori has no built-in AI, but a model is easy to discuss with one: it is a set of named types, and its export is a documented JSON file. An AI assistant can help you plan a model, write rules, extend an exported file, and look for gaps. Nori stays in charge of checking: whatever the assistant produces, you build or import it in Nori and validate it there.

## Plan the model before you build it

Describe your sources and what the project should make searchable, and ask for a proposal in RAMEN's terms. The more concrete the description, the better the proposal.

```text
I am planning a research project in RAMEN, a data model with four base types:
Collection, Content, Entity, and Annotation. Relationships: PART_OF
(Collection or Content to Collection), HAS_ANNOTATION (any type to
Annotation), and REFERS_TO (Annotation to any type). Statements about
people and places are made through annotations that refer to them.

Sources: letters by Antje Brons, in German, many undated, some
surviving in several copies. Users should find letters by
correspondent, place, and date, and read transcriptions with people and
places marked.

Propose node types (with the base type each refines), properties with
data types and whether they are required, relationships with bounds,
and annotation types with what they annotate and refer to. List open
questions instead of guessing.
```

Treat the answer as a draft. Check every type against real sources, and build the parts you keep with the [guide](/tools/nori). The open questions are often the most useful part: they show where your project has to decide.

## Let the assistant write rules

Small, well-defined tasks work best:

- **Patterns:** “Write a regular expression that matches the whole value for shelfmarks like `BR-0042` and `BR-1310`, but not `BR-42`.” Test the pattern with a few valid and invalid values before you enter it under **Validation rules**.
- **Allowed values:** “List the forms in which nineteenth-century letters were sent, as short lowercase values with English names.” Enter the result in a [data type](/tools/nori/data-types).
- **Descriptions:** “Write one-sentence descriptions for these properties that a student assistant can follow.” Clear descriptions help everyone who records data.

## Extend an exported model

For larger changes, give the assistant the exported file and let it edit it:

1. **Export model** in Nori and attach the file to your conversation.
2. Describe the change and state the rules the file must keep:

   ```text
   This is a RAMEN file exported from Nori. Add a type Witness that
   refines Collection and is PART_OF Letter (each witness belongs to
   exactly one letter), with properties repository (String, required)
   and shelfmark (the existing Shelfmark data type).
   Keep all existing elements and IDs unchanged. Give new elements
   unique IDs of at least 16 characters (A–Z, a–z, 0–9, - and _).
   Refer to imported elements with qualified IDs (modelId:elementId).
   Do not change the RAMEN model. Return the complete file.
   ```

3. Save the answer as a `.json` file and open it with **Import model** on the Nori start page. Nori creates a new project, so your original stays untouched.
4. Run **Model validation** and look at the graph.

<Screenshot
  src="/images/tools/nori/nori-validation-issues.jpg"
  alt="Model validation of an imported model reports a duplicate property name and an invalid value rule, with an explanation of the selected issue and how to fix it."
/>

Edited files often contain small mistakes, such as a property name used twice or a pattern that cannot be parsed. Nori lists them with an explanation and a way to fix them, as described in [Fix reported issues](/tools/nori/check-and-export#fix-reported-issues). If the file cannot be opened at all, Nori names the reason; give that message back to the assistant. Rules that Nori cannot edit are removed during import, and Nori tells you which.

The [JSON schemas](/specification/json-schemas) and the [worked example](/specification/example) describe the format. Give them to the assistant if it does not know RAMEN.

## Review the model against your sources

An assistant is a useful second reader. Attach the exported model and a typical source, and ask:

- Which statements in this letter cannot be recorded with this model?
- Which properties are required but will often be unknown?
- Which names or descriptions are ambiguous?

Decide on each point yourself. A model that is valid can still miss what your project needs.

## Plan for AI suggestions in your data

If AI will also suggest transcriptions or identifications later, plan for it in the model now. Add provenance with **Property suggestions** → **Add provenance**, so each record states which person or software created it. A `certainty` property on annotation types lets people mark suggestions that still need review. See [AI-Assisted Editing](/concepts/why-ramen#ai-assisted-editing) for how RAMEN treats such suggestions.

:::caution

Sending files to an AI service passes their content to that service. Do not upload unpublished transcriptions, personal data, or other material your project may not share, and follow your institution's rules for AI tools. Validation checks that a model is well formed; it does not check that it fits your research.

:::
