# VectorShift — Frontend Technical Assessment

A React Flow–based visual pipeline editor with a FastAPI backend. The frontend lets you drag node types onto a canvas, wire them together, and submit the resulting graph to the backend, which validates it (including a DAG check) and returns a summary.

## Repository layout

```
.
├── frontend/   # Vite + React 18 app (React Flow, Zustand, Tailwind v4, shadcn/ui)
├── backend/    # Single-file FastAPI app (main.py)
└── VectorShift - Frontend Technical Assessment Instructions.pdf
```

The two apps are independent

## Prerequisites

- **Node.js** 18+ and **npm** (for the frontend)
- **Python** 3.10+ and **pip** (for the backend)
- A modern browser (Chrome, Firefox, Safari, Edge)

## 1. Clone the repository

```bash
   git clone https://github.com/sunny-sk/vectorshift.git
   cd vectorshift
```

## 2. Backend setup (FastAPI)

The backend exposes `GET /` (health) and `POST /pipelines/parse` (graph validation). It runs on **http://localhost:8000**.

```bash
cd backend

# (Recommended) create and activate a virtualenv
python3 -m venv .venv
source .venv/bin/activate          # macOS / Linux
# .venv\Scripts\activate           # Windows (PowerShell)

# No requirements file is committed — install deps manually:
pip install fastapi "uvicorn[standard]" python-multipart

# Start the dev server (auto-reload on file changes)
uvicorn main:app --reload
```

Verify it's up: open [http://localhost:8000](http://localhost:8000) — you should see `{"Ping":"Pong"}`.

> `python-multipart` is required because `/pipelines/parse` accepts a form field.

## 3. Frontend setup (Vite + React)

The frontend runs on **http://localhost:3000** and talks to the backend at `http://localhost:8000`.

Open a **new terminal** (keep the backend running):

```bash
cd frontend
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).


## 4. Using the app

1. Drag a node from the **toolbar** onto the canvas.
2. Connect nodes by dragging from one handle to another.
3. Edit node fields inline (values are persisted in the Zustand store).
4. Click **Submit** to send the pipeline to the backend. The response includes:
   - `num_nodes` — total node count
   - `num_edges` — total edge count
   - `is_dag` — whether the graph is a Directed Acyclic Graph
5. Click **Clear** to reset the canvas.

## Project structure (frontend)

```
frontend/src/
├── App.jsx                 # Composes canvas + toolbar + submit
├── index.jsx               # React entry point
├── ui.jsx                  # React Flow canvas + drop handling + nodeTypes registry
├── store/store.js          # Zustand store (nodes, edges, handlers, updateNodeField, clear)
├── nodes/                  # Custom React Flow node components
│   ├── Node.jsx            # Compound-component wrapper (Node, Node.Handle, Node.Label, Node.Body)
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

### Adding a new node type

1. Create the component in `src/nodes/` (compose `Node.jsx` rather than hand-rolling card chrome and handles).
2. Register it in the `nodeTypes` map in [src/ui.jsx](frontend/src/ui.jsx).
3. Add a `DraggableNode` entry in [src/components/toolbar.jsx](frontend/src/components/toolbar.jsx). The `type` string must match the key in `nodeTypes`.

## Tech stack

**Frontend:** React 18, Vite 8, React Flow 11, Zustand 5, Tailwind CSS v4, shadcn/ui, Radix UI, Lucide icons, Sonner (toasts).
**Backend:** FastAPI, Uvicorn.

For assessment purposes only.
