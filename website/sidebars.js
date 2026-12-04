// @ts-check

// A new doc does not appear in the navigation until it is listed here.
// Ids are the path of the file below ../docs without the .md extension.

/** Releases, newest first: add a new release at the top. */
const releases = [
  '1.1.44', '1.1.43', '1.1.42', '1.1.41', '1.1.40',
  '1.1.39', '1.1.38', '1.1.37', '1.1.36', '1.1.35', '1.1.34', '1.1.33', '1.1.32', '1.1.31', '1.1.30',
  '1.1.29', '1.1.28', '1.1.27', '1.1.26', '1.1.25', '1.1.24', '1.1.23', '1.1.22', '1.1.21', '1.1.20',
  '1.1.19', '1.1.18', '1.1.17', '1.1.16', '1.1.15', '1.1.14', '1.1.13', '1.1.12', '1.1.11', '1.1.10',
  '1.1.9', '1.1.8', '1.1.7', '1.1.6', '1.1.5', '1.1.4', '1.1.3', '1.1.2', '1.1.1', '1.1.0',
];

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: {
    'Overview': [
      'index',
      'overview/why-casefabric',
      'overview/product-overview',
    ],
    'Getting Started': [
      'getting-started/overview',
      'getting-started/genericUI',
      'getting-started/genericUIHTM',
      'getting-started/genericUIExamples',
      'getting-started/ObtainingCafDemo',
    ],
    'Training': [
      'training/Introduction',
      'training/part0',
      'training/part1',
      'training/part2',
      'training/part3',
      'training/part4',
    ],
    'Some CMMN': [
      'cmmn/overview',
      'cmmn/case-plan',
      'cmmn/case-file',
      'cmmn/case-team',
      'cmmn/modelOther',
    ],
    'Case Designer': [
      'designer/overview',
      'designer/design-case',
      'designer/parameter-mapping',
      'designer/expressions',
      'designer/deploy-case',
      'designer/debug-case',
    ],
    'Case Engine': [
      'engine/overview',
      'engine/authentication',
      'engine/authorization',
      'engine/authorization-pictures',
      'engine/configuration',
      'engine/logging',
      'engine/repository',
    ],
    'Extensions': [
      'extensions/overview',
      'extensions/fault-handling',
      'extensions/workflow',
      'extensions/business-identifiers',
    ],
    'API Reference': [
      'api/overview',
      'api/platform',
      'api/start-case',
      'api/case-team',
      'api/apiExecutingCase',
      'api/query-cases-tasks',
      'api/case-file',
    ],
    'DCM for Mendix': [
      'mendix/overview',
      'mendix/architecture',
      'mendix/designmodels',
      'mendix/usecases',
      'mendix/faq',
      'mendix/releases',
    ],
    'Releases': [
      'release/overview',
      ...releases.map((version) => `release/${version}`),
    ],
  },
};

module.exports = sidebars;
