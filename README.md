# Spartan UI Module Resolution Issue

## Overview

This repository provides a minimal reproduction case for issue [#993](https://github.com/spartan-ng/spartan/issues/993) in the Spartan UI library. The issue demonstrates a module resolution failure when the `"include"` property is configured in `tsconfig.json`.

## Environment

- **Angular Version:** `20.3.0`
- **Spartan UI Version:** `^0.0.1-alpha.553`

## Steps to Reproduce

1. Create a new Angular workspace without an initial application:

   ```bash
   ng new my-workspace --no-create-application
   ```

2. Modify `tsconfig.json` by removing the following configuration:

   ```json
   "files": [],
   "references": [
       {
       "path": "./projects/test-app/tsconfig.app.json"
       },
       {
       "path": "./projects/test-app/tsconfig.spec.json"
       }
   ]
   ```

3. Install the Spartan UI CLI package:

   ```bash
   npm i -D @spartan-ng/cli
   ```

4. Generate a Spartan UI component (e.g., form-field) using the Angular CLI:

   ```bash
   ng g @spartan-ng/cli:ui formfield
   ```

5. Import the component module in `app.ts`:

   ```typescript
   import { HlmFormFieldImports } from '@spartan-ng/helm/form-field';
   ```

## Expected Behavior

The module import should resolve successfully without errors.

## Actual Behavior

TypeScript reports the following error:

```
Cannot find module '@spartan-ng/helm/form-field' or its corresponding type declarations.ts(2307)
```
