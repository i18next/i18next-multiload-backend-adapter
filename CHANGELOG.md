### Unreleased

- fix: with a wrapped backend whose `readMulti` returns a value or a promise (`callbackApi: false`, or two parameters), an error thrown by an i18next callback (a `loaded` listener, the callback of `init` or `loadNamespaces`) no longer counts as a failed read. Every namespace of the batch is called back once, then the error is thrown on: from the debounce timer for a value, as an unhandled rejection for a promise (which ends a Node.js process unless you handle `unhandledRejection`), like i18next 27.2.0. A `readMulti` that returns nothing gives each namespace `{}` instead of failing with a TypeError. Thanks [@adityasinghnx](https://github.com/adityasinghnx) ([#20](https://github.com/i18next/i18next-multiload-backend-adapter/pull/20))

### 2.3.2

- fix: with i18next 26.7.0 or later, `create` gets its options (`isUpdate`). i18next 26.7.0 deprecates guessing the calling convention of a backend from the number of parameters of its methods; the backend now declares it with `callbackApi`, so i18next calls `read` and `create` with a callback (and passes `create` its options), and debug mode no longer logs the deprecation notice. Older i18next versions ignore it.
- feat: the wrapped backend is called the way its own `callbackApi` declares (`true`: callbacks, `false`: a promise or a value), like i18next 26.7 does; without it, the number of parameters decides, as before.

### 2.3.1

- security: `extend()` iterates own enumerable keys only and skips `__proto__` / `constructor` / `prototype`. It merged with `for...in` and no own-property check, so a source object carrying an own `__proto__` key (as `JSON.parse` produces) reassigned the target's prototype, and an already-polluted `Object.prototype` had its inherited keys copied onto the target. The package itself never calls `extend()`, but it is published as part of `cjs/utils.js` / `esm/utils.js`, so it is kept and fixed rather than removed.
- chore: the same guard on `defaults()`. Its existing `=== undefined` check already blocked the pollution paths, so this is defense in depth and aligns the helper with the equivalents in `i18next-http-backend`, `i18next-fs-backend` and `i18next-http-middleware`.

### 2.3.0

- fix: separate cjs and mjs typings

### 2.2.2

- fix last build

### 2.2.1

- update dev deps

### 2.2.0

- types: export the backend options type

### 2.1.0

- extend to accept also backends with promise / async-await signature

### 2.0.0

- typescript fix for i18next v22

### 1.0.0

- typescript: add initial types

### 0.1.1
- initial version
