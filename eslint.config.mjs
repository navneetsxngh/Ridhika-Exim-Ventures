// Minimal flat ESLint config. Linting is intentionally light-touch after the
// migration away from `eslint-config-next`; type checking is handled by `tsc`.
export default [
  {
    ignores: ["dist", ".ssr-dist", "node_modules", "out", ".next"],
  },
];
