# Architecture — ContextSlim

## System Flow

```mermaid
flowchart LR
    Source_Files --> JS_Python_AST_Parser --> Body_Stripper --> Compact_Markdown_Map
```

## Deterministic Execution & Failure Modes
- Designed for local-first, low-latency deterministic execution with zero hidden network dependencies.
- Invalid inputs fail closed or return explicit structured error states without crashing the host pipeline.
