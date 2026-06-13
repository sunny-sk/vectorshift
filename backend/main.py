from fastapi import FastAPI, Form
from typing import Annotated
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =================
# HELPER FUNCTIONS
# =================
def is_directed_acyclic(nodes, edges):
    V = len(nodes)
    node_index = {node['id']: i for i, node in enumerate(nodes)}

    adj_sets = [set() for _ in range(V)]
    for edge in edges:
        adj_sets[node_index[edge['source']]].add(node_index[edge['target']])

    adj = [list(s) for s in adj_sets]

    visited = [False] * V
    rec_stack = [False] * V

    def is_cyclic(node):
        visited[node] = True
        rec_stack[node] = True

        for neighbor in adj[node]:
            if not visited[neighbor]:
                if is_cyclic(neighbor):
                    return True
            elif rec_stack[neighbor]:
                return True
        rec_stack[node] = False
        return False

    for u in range(V):
        if not visited[u] and is_cyclic(u):
            return False
    return True


@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


@app.post('/pipelines/parse')
def parse_pipeline(pipeline: Annotated[str, Form()]):
    data = json.loads(pipeline)
    nodes = data['nodes']
    edges = data['edges']
    is_dag = is_directed_acyclic(nodes, edges)

    return {'status': 'parsed', 'num_nodes': len(nodes), 'num_edges': len(edges), 'is_dag': is_dag}
