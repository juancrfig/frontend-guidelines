# Upstream notice — theme-toggle

`theme-toggle.tsx`, `action-swap.tsx`, `../lib/ease.ts` and `../lib/utils.ts` are vendored
verbatim from **beUI**.

- Project: beUI — https://beui.dev
- Source: https://github.com/starc007/ui-components
- Component page: https://beui.dev/components/motion/theme-toggle
- Fetched from: `https://beui.dev/r/theme-toggle.json` on 2026-09-05
- Author: Saurabh Chauhan `<saurabh10102@gmail.com>`

Retained as required by the MIT licence:

```
MIT License

Copyright (c) 2026 Saurabh Chauhan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

`theme-toggle.tsx` imports its sibling as `@/components/motion/action-swap` — upstream's own
path. The file is stored here at `registry/theme-toggle/action-swap.tsx` and the import is
resolved by an alias in `catalog/vite.config.ts` and `catalog/tsconfig.json`; the source itself
is unmodified. A project copying these files in should place them wherever its own `@/` alias
expects, or add the same one-line mapping.

This notice travels with the code. When copying the files in `files:` into a project, copy
this attribution too.
