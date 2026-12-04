import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  ramenSidebar: [
    {
      type: 'category',
      label: 'Concepts',
      items: [
        'concepts/overview',
        'concepts/why-ramen',
        'concepts/context',
        'concepts/content',
        'concepts/knowledge',
        'concepts/related-standards',
      ],
    },
    {
      type: 'category',
      label: 'Specification',
      items: [
        'specification/overview',
        'specification/reference-model',
        'specification/json-schemas',
        'specification/validation',
        'specification/example',
      ],
    },
    'examples',
    'publications',
  ],
  // The tools get their own sidebar, so each guide starts at the top level instead of under a Tools category.
  toolsSidebar: [
    { type: 'doc', id: 'tools/index', label: 'Overview' },
    {
      type: 'category',
      label: 'Nori – Project Modelling',
      link: { type: 'doc', id: 'tools/nori/index' },
      collapsed: false,
      items: [
        'tools/nori/create-project',
        'tools/nori/node-types',
        'tools/nori/properties',
        'tools/nori/data-types',
        'tools/nori/relationships',
        'tools/nori/annotation-types',
        'tools/nori/check-and-export',
        {
          type: 'category',
          label: 'Advanced',
          collapsed: false,
          items: ['tools/nori/advanced/model-levels', 'tools/nori/advanced/reuse', 'tools/nori/advanced/ai-assistance'],
        },
      ],
    },
    'tools/miso',
    'tools/shoyu',
  ],
};

export default sidebars;
