# Day 24 — Angular 19 Project Structure Guide

## 1. Exercise Title & Day
**Day 24 — Angular 19 Project Structure Guide**

## 2. Objective
Understand the purpose of every core file and directory in a modern Angular 19 standalone project.

## 3. Concepts Covered
- Workspace & build config (`angular.json`, `tsconfig.json`, `tsconfig.app.json`)
- Source hierarchy (`src/`, `src/app/`, `public/`)
- HTML entry point and bootstrap chain (`index.html` → `main.ts` → `AppComponent`)

## 4. Prerequisites
- Node.js `v22.21.0`
- npm `10.9.4`
- Local Angular CLI `@angular/cli` `19.2.27` (`npx ng`)

## 5. Project / Folder Location
`Lab_Practice_Exercises/Day-24-Angular-Overview-CLI/Exercise-03-Project-Structure/`

## 6. Folder Structure
```text
Exercise-02-Angular-Application/Source-Code/
├── angular.json               # Angular CLI build, serve & budget config
├── package.json               # Dependencies, devDependencies & npm scripts
├── package-lock.json          # Exact locked dependency tree
├── tsconfig.json              # Base TypeScript & Angular compiler options
├── tsconfig.app.json          # App-specific TS config extending tsconfig.json
├── public/                    # Static public assets (Angular 19 replacement for src/assets/)
│   └── .gitkeep
└── src/
    ├── index.html             # Single-page HTML shell hosting <app-root>
    ├── main.ts                # Application bootstrap entry point
    ├── styles.css             # Global stylesheet loaded across all components
    └── app/
        ├── app.config.ts      # Application providers (zone change detection)
        ├── app.component.ts   # Root component class & metadata
        ├── app.component.html # Root component template
        └── app.component.css  # Scoped component stylesheet
```

## 7. Key Files & Roles
- `angular.json` — Defines builder (`@angular/build:application`), entry HTML, polyfills (`zone.js`), assets (`public`), styles, and bundle size budgets.
- `package.json` — Declares Angular 19 runtime deps, CLI dev deps, and scripts (`start`, `build`, `watch`).
- `tsconfig.json` — Enables `strict: true`, `strictTemplates: true`, and `ES2022` module settings.
- `public/` — Static files copied directly to the build output root (replaces older `src/assets/` convention).
- `src/index.html` — Contains `<app-root></app-root>`, where Angular mounts the root component.
- `src/main.ts` — Invokes `bootstrapApplication(AppComponent, appConfig)`.
- `src/app/` — Holds application components, configs, models, and services.

## 8. Implementation Summary
This reference guide maps directly to `Exercise-02-Angular-Application/Source-Code/`. Every file plays a clear role in separating configuration, static public assets, bootstrap logic, and feature components.

## 9. Setup Instructions
```bash
ls -la ../Exercise-02-Angular-Application/Source-Code
```

## 10. How to Run
```bash
find ../Exercise-02-Angular-Application/Source-Code -maxdepth 3 -not -path '*/node_modules*' -not -path '*/dist*' | sort
```

## 11. Build / Verification Commands
```bash
cat ../Exercise-02-Angular-Application/Source-Code/angular.json
```

## 12. Expected Output / UI Behavior
Terminal tree matches the ASCII diagram above with `public/`, `src/app/`, and root config files cleanly organized.

## 13. Key Code Snippets / Walkthrough
```ts
// Execution chain:
// 1. src/index.html loads <app-root></app-root>
// 2. src/main.ts calls bootstrapApplication(AppComponent, appConfig)
// 3. AppComponent renders src/app/app.component.html styled by app.component.css + styles.css
```

## 14. Common Errors & Troubleshooting
- **Looking for `src/assets/` in Angular 19**: Newer Angular 18/19 projects use `public/` at the project root by default.
- **Looking for `app.module.ts`**: Standalone apps replace `AppModule` with `app.config.ts` and component-level `imports`.

## 15. Student Viva Questions & Answers
1. **Q: What replaced `src/assets/` in Angular 19?**
   A: The root-level `public/` directory mapped in `angular.json` assets config.
2. **Q: What is the difference between `tsconfig.json` and `tsconfig.app.json`?**
   A: `tsconfig.json` holds workspace-wide strictness options; `tsconfig.app.json` extends it specifically for browser app compilation (`src/main.ts`).
3. **Q: What does `strictTemplates: true` check?**
   A: It type-checks component HTML template expressions, bindings, and pipe arguments at compile time.
4. **Q: What is the difference between `src/styles.css` and `app.component.css`?**
   A: `styles.css` applies globally across the entire app, while `app.component.css` is encapsulated to `AppComponent`.
5. **Q: Why is `package-lock.json` committed to source control?**
   A: It locks exact transitive dependency versions so every developer gets identical installs.

## 16. Screenshot Reference
Save project structure screenshot to `Screenshots/01-project-structure.png`.

## 17. Summary & Takeaways
Clear understanding of the complete Angular 19 project structure and bootstrap pipeline.

## 18. Completion Checklist
- [x] ASCII tree matches Exercise 02 accurately
- [x] All required files explained including `public/`
- [x] `Screenshots/.gitkeep` present
- [ ] Manual screenshot captured
