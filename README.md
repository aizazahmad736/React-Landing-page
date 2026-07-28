# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler:

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```
<img width="941" height="440" alt="ether 1" src="https://github.com/user-attachments/assets/51e32319-3577-4066-8b36-2d4c21b0599e" />

<img width="943" height="419" alt="ether 2" src="https://github.com/user-attachments/assets/98517ca4-cfdc-4f0e-a1bc-4e875d4d9f3f" />

<img width="908" height="425" alt="ether 3" src="https://github.com/user-attachments/assets/6d517c15-f8d0-44f2-ad1f-e4685cca37ae" />

<img width="881" height="425" alt="ethre 5" src="https://github.com/user-attachments/assets/1f5729d4-8882-4aa4-b816-b490ffb63ad6" />

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
