# Day 14 · Exercise 03 — React Project Structure

## 1. Exercise Title & Day
**Day 14 — React Introduction & Setup | Exercise 03: Understanding Vite + React Project Structure**

## 2. Objective
Understand the purpose and responsibilities of every file and folder generated in a Vite + React 18 project, referencing **Exercise 02** (`../Exercise-02-React-Application/Source-Code/`).

## 3. Concepts Covered
- Separation between static assets (`public/`), source code (`src/`), and configuration files
- Dependency management via `package.json` and `package-lock.json`
- How HTML, JavaScript entry points, and root React components connect

## 4. Prerequisites
- Completed **Exercise 02** (`Exercise-02-React-Application/Source-Code/`)

## 5. Project / Folder Location
- Documentation: `Lab_Practice_Exercises/Day-14-React-Introduction-Setup/Exercise-03-Project-Structure/`
- Referenced App: `Lab_Practice_Exercises/Day-14-React-Introduction-Setup/Exercise-02-React-Application/Source-Code/`

## 6. Folder Structure
```text
Exercise-02-React-Application/Source-Code/
├── index.html              # Single HTML page with <div id="root"></div>
├── package.json            # Dependencies, metadata, and npm scripts
├── package-lock.json       # Exact locked dependency tree for reproducible installs
├── vite.config.js          # Vite configuration with @vitejs/plugin-react
├── node_modules/           # Installed third-party packages (ignored by Git)
├── dist/                   # Production build output from npm run build (ignored by Git)
├── public/                 # Static assets copied verbatim to dist/
│   └── .gitkeep
└── src/                    # Application source code compiled by Vite
    ├── main.jsx            # JavaScript entry point mounting <App /> to #root
    ├── App.jsx             # Root React component defining the UI layout
    ├── index.css           # Global base styles (reset, typography, page background)
    └── App.css             # Component/layout styles used by App.jsx
```

## 7. Key Files & Roles

| File / Folder | Purpose |
| --- | --- |
| `package.json` | Declares project name, `"type": "module"`, `dev`/`build`/`preview` scripts, `dependencies` (`react`, `react-dom`), and `devDependencies` (`vite`, `@vitejs/plugin-react`). |
| `package-lock.json` | Records exact resolved versions of every installed package and sub-dependency so `npm install` behaves consistently across machines. |
| `index.html` | Loaded first by the browser. Hosts `<div id="root"></div>` and imports `/src/main.jsx` via `<script type="module">`. |
| `vite.config.js` | Configures Vite plugins and build/server options; here it registers `react()` from `@vitejs/plugin-react`. |
| `public/` | Stores static files (favicons, robots.txt, unbundled images) served directly at `/` without processing. |
| `src/` | Contains all React components, JSX files, stylesheets, and assets that Vite transforms and bundles. |
| `src/main.jsx` | Bootstraps React using `ReactDOM.createRoot(document.getElementById('root')).render(...)`. |
| `src/App.jsx` | Root component returned to `main.jsx`; organizes page layout and child components. |

## 8. Implementation Summary
This is a documentation and code-walkthrough exercise mapping the exact structure of Exercise 02's React project.

## 9. Setup Instructions
Refer to Exercise 02 if you have not yet installed its dependencies:
```bash
cd ../Exercise-02-React-Application/Source-Code
npm install
```

## 10. How to Run
Inspect the structure from the terminal:
```bash
cd ../Exercise-02-React-Application/Source-Code
ls -la
ls -la src public
```

## 11. Build / Verification Commands
```bash
cd ../Exercise-02-React-Application/Source-Code
npm run build
ls -la dist
```

## 12. Expected Output / UI Behavior
- Running `ls -la` displays `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, `public/`, `src/`, `node_modules/`, and (after build) `dist/`.
- Running `npm run build` outputs bundled HTML, CSS, and JS files inside `dist/`.

## 13. Key Code Snippets / Walkthrough
Execution flow when a user opens the app:
```text
Browser requests index.html
  -> Finds <div id="root"></div>
  -> Loads <script type="module" src="/src/main.jsx">
  -> main.jsx calls ReactDOM.createRoot(#root).render(<App />)
  -> App.jsx returns JSX -> React renders DOM inside #root
```

## 14. Common Errors & Troubleshooting
- **Putting `node_modules/` in Git**: Always ignore `node_modules/` and `dist/` in `.gitignore`.
- **Expecting files inside `public/` to be imported via JS**: Reference them by root URL path (e.g., `/logo.png`), not relative imports.
- **Editing files inside `dist/`**: Never edit `dist/` directly; edit `src/` and rebuild.

## 15. Student Viva Questions & Answers
1. **Q: What is the difference between `dependencies` and `devDependencies` in `package.json`?**
   A: `dependencies` (like `react`, `react-dom`) are needed by the running application; `devDependencies` (like `vite`, `@vitejs/plugin-react`) are only needed during development and building.
2. **Q: Should `package-lock.json` be committed to Git?**
   A: Yes. It ensures every developer and CI build installs the exact same dependency versions.
3. **Q: Why does Vite place `index.html` at the project root instead of inside `public/`?**
   A: Vite treats `index.html` as part of the source graph and entry point, resolving `<script type="module" src="/src/main.jsx">` directly.
4. **Q: What is the difference between `src/main.jsx` and `src/App.jsx`?**
   A: `main.jsx` connects React to the actual HTML DOM (`#root`), whereas `App.jsx` defines the root React UI component tree.
5. **Q: Why should `node_modules/` and `dist/` be excluded from Git?**
   A: Both are generated artifacts—`node_modules/` is recreated by `npm install` and `dist/` is recreated by `npm run build`.

## 16. Screenshot Reference
Save project structure screenshot to `Screenshots/01-project-structure.png`.

## 17. Summary & Takeaways
A clear folder structure separates configuration, static assets, React source code, and build outputs, making larger projects easy to navigate and maintain.

## 18. Completion Checklist
- [x] Documented every key file and directory
- [x] Added visual ASCII project tree
- [x] Explained runtime boot sequence
- [x] Added 5 viva Q&As
- [x] `Screenshots/.gitkeep` present
- [ ] Manual screenshot captured
