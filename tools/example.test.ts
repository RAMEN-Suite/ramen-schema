import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import type { ValidationResult } from '@ramen-suite/core/model';
import { RamenModel } from '@ramen-suite/core/ramen';

interface InstanceNode {
  readonly id: string;
  readonly typeId: string;
  readonly properties: Readonly<Record<string, unknown>>;
}

interface InstanceRelation {
  readonly id: string;
  readonly typeId: string;
  readonly fromId: string;
  readonly toId: string;
}

interface InstanceGraph {
  readonly nodes: readonly InstanceNode[];
  readonly relations: readonly InstanceRelation[];
}

async function readJson(name: string): Promise<unknown> {
  return JSON.parse(await readFile(new URL(`../static/downloads/${name}`, import.meta.url), 'utf8'));
}

async function example(): Promise<{ readonly model: RamenModel; readonly graph: InstanceGraph }> {
  const project: unknown = await readJson('letters-project.json');
  const graph = (await readJson('letters-instances.json')) as InstanceGraph;
  return { model: RamenModel.load(project as Parameters<typeof RamenModel.load>[0]), graph };
}

function codes(result: ValidationResult): readonly string[] {
  return result.diagnostics.map(({ code }) => code);
}

// The worked example in docs/specification/example.mdx quotes these results.
test('the worked example model and data are valid', async (): Promise<void> => {
  const { model, graph } = await example();
  const result: ValidationResult = model.validateInstances(graph);
  assert.equal(result.hasErrors, false, JSON.stringify(result.diagnostics));
});

test('the worked example reports the documented diagnostics', async (): Promise<void> => {
  const { model, graph } = await example();
  const without = (id: string): InstanceGraph => ({ ...graph, relations: graph.relations.filter((r) => r.id !== id) });

  assert.deepEqual(codes(model.validateInstances(without('text-in-letter-0001'))), ['INSTANCE_CARDINALITY_INVALID']);
  assert.deepEqual(codes(model.validateInstances(without('annotation-refers-01'))), [
    'RAMEN_INSTANCE_ANNOTATION_RELATION_CARDINALITY',
  ]);

  const wrongDate: InstanceGraph = {
    ...graph,
    nodes: graph.nodes.map((node) =>
      node.id === 'letter-gaius-1898' ? { ...node, properties: { ...node.properties, date: '19.12.1898' } } : node,
    ),
  };
  assert.deepEqual(codes(model.validateInstances(wrongDate)), ['CONSTRAINT_FORMAT_MISMATCH']);
});
