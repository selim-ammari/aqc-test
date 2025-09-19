# AQC Data Platform – Technical Assessment

## Part 1: Data Flow & Performance Analysis

### Data Flow Diagram – Viewing Defects on a Roll

```mermaid
flowchart LR
    subgraph DB[PostgreSQL Database]
        DEF[Defects Table]
        ROLL[Rolls Table]
    end

    API[Next.js API Route /api/rolls/:id/defects] --> DB
    API --> DB
    DB --> API

    API -->|JSON summary & defects| CONTEXT[Context API State]

    CONTEXT --> CHART[React Chart - defects by type]
    CONTEXT --> KONVA[React-Konva Canvas - defects on roll map]

    CHART <--> KONVA
