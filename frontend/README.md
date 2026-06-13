# Frontend — VectorShift Pipeline Editor

A React Flow–based visual pipeline editor built with Vite + React 18. Drag node types from the toolbar onto the canvas, wire them together, and submit the resulting graph to the backend for validation.

## Prerequisites

- **Node.js** 18+
- **npm** 9+
- A modern browser (Chrome, Firefox, Safari, Edge)
- The backend running on `http://localhost:8000` (for the Submit flow)

## Getting started

From the `frontend/` directory:

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:3000)
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

> There is no `dev` script — use `npm start` (it runs `vite`).

## Available scripts

| Script            | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm start`       | Start the Vite dev server on port 3000            |
| `npm run build`   | Production build to `dist/`                       |
| `npm run preview` | Serve the production build locally                |
| `npm run lint`    | Run ESLint over the project                       |

## Tech stack

- **React 18** + **Vite 8**
- **React Flow 11** — canvas, nodes, edges, handles
- **Zustand 5** — global store for nodes/edges/IDs
- **Tailwind CSS v4** (via `@tailwindcss/vite`) + **shadcn/ui** + **Radix UI**
- **Lucide** icons, **Sonner** toasts

## Project structure

```
src/
├── App.jsx                 # Composes canvas + toolbar + submit
├── index.jsx               # React entry point
├── ui.jsx                  # React Flow canvas, drop handling, nodeTypes registry
├── store/store.js          # Zustand store (nodes, edges, handlers, updateNodeField, clear)
├── nodes/                  # Custom React Flow node components
│   ├── Node.jsx            # Compound wrapper (Node, Node.Handle, Node.Label, Node.Body)
│   ├── inputNode.jsx
│   ├── outputNode.jsx
│   ├── llmNode.jsx
│   ├── textNode.jsx
│   ├── apiNode.jsx
│   ├── filterNode.jsx
│   ├── ifElseNode.jsx
│   ├── mathNode.jsx
│   ├── mergerNode.jsx
│   └── parserNode.jsx
├── components/
│   ├── toolbar.jsx         # Draggable node palette
│   ├── draggableNode.jsx   # Drag source — sets the drag payload
│   ├── submit.jsx          # Submit + Clear buttons
│   └── ui/                 # shadcn/ui primitives (button, card, input, etc.)
├── services/               # API calls to the backend
└── lib/utils.js            # `cn` helper for class merging
```

## Path aliases

`@` resolves to `src/` (configured in `vite.config.js` and `jsconfig.json`). Prefer `@/...` imports for cross-directory references; relative imports are fine within a folder.

```js
import { useStore } from '@/store/store';
import { Node } from '@/nodes/Node';
```

## Using the app

1. Drag a node from the **toolbar** onto the canvas.
2. Connect nodes by dragging from one handle to another.
3. Edit node fields inline — values are persisted in the Zustand store via `updateNodeField`.
4. Click **Submit** to send the pipeline to the backend. The response includes:
   - `num_nodes` — total node count
   - `num_edges` — total edge count
   - `is_dag` — whether the graph is a Directed Acyclic Graph
5. Click **Clear** to reset the canvas.

## Adding a new node type

1. Create the component in `src/nodes/`. Compose `Node.jsx` rather than hand-rolling card chrome and handles:

   ```jsx
   import { Node } from './Node';

   export const MyNode = ({ id, data }) => (
     <Node>
       <Node.Label>My Node</Node.Label>
       <Node.Body>
         {/* fields */}
       </Node.Body>
       <Node.Handle type="source" position="right" id="out" />
     </Node>
   );
   ```

2. Register it in the `nodeTypes` map in [src/ui.jsx](src/ui.jsx).
3. Add a `DraggableNode` entry in [src/components/toolbar.jsx](src/components/toolbar.jsx). The `type` string must match the key in `nodeTypes`.

## Styling

- Tailwind CSS v4 is enabled via the `@tailwindcss/vite` plugin — no separate `tailwind.config.js` needed.
- shadcn/ui is wired up via `components.json`. Add new primitives with the shadcn CLI; they land in `src/components/ui/`.
- Prefer Tailwind utility classes over inline `style={{...}}` for new code.

## Production build

```bash
npm run build      # outputs to dist/
npm run preview    # serves the build locally for verification
```

## Troubleshooting

- **Port 3000 already in use** — run `npm start -- --port 3001`.
- **Submit fails / network errors** — confirm the backend is running on `http://localhost:8000`.
- **Blank canvas or module errors after `git pull`** — wipe and reinstall:

  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

- **ESLint errors blocking commits** — run `npm run lint` to see details.
