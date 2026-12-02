// Reads an OpenAPI spec at build time and publishes its operations (method,
// path, summary) as plugin global data. <EndpointTable /> uses them on the
// API reference page, so the table always matches the spec.
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import yaml from 'js-yaml';

const METHODS = ['get', 'post', 'put', 'patch', 'delete'];

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// tableFile: the page whose <EndpointTable> holds a Markdown copy of the table
// for LLMs. The site doesn't render that copy, so nothing else would notice
// when it falls behind the spec.
export default function apiEndpointsPlugin(context, {specPath, tableFile}) {
  const absPath = resolve(context.siteDir, specPath);
  const tablePath = tableFile && resolve(context.siteDir, tableFile);

  return {
    name: 'api-endpoints',

    getPathsToWatch() {
      return tablePath ? [absPath, tablePath] : [absPath];
    },

    async loadContent() {
      const spec = yaml.load(await readFile(absPath, 'utf8'));
      const endpoints = Object.entries(spec.paths ?? {}).flatMap(([path, ops]) =>
        // Spec order. <EndpointTable /> reorders rows to match the sidebar.
        Object.keys(ops).filter((key) => METHODS.includes(key)).map((method) => ({
          method,
          path,
          summary: ops[method].summary,
        })),
      );

      if (tablePath) {
        const page = await readFile(tablePath, 'utf8');
        const missing = endpoints.filter(({method, path, summary}) => {
          const row = new RegExp(
            `\\|\\s*\`${method.toUpperCase()}\`\\s*\\|\\s*\`${escapeRegExp(path)}\`\\s*\\|\\s*\\[${escapeRegExp(summary)}\\]`,
          );
          return !row.test(page);
        });
        for (const {method, path, summary} of missing) {
          console.warn(
            `[api-endpoints] ${tableFile} has no Markdown row for ${method.toUpperCase()} ${path} (${summary}). Update it and tag.mustache.`,
          );
        }
      }

      return endpoints;
    },

    async contentLoaded({content, actions}) {
      actions.setGlobalData({endpoints: content});
    },
  };
}
