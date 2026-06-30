# Glory Simon Interiors - Interior Project Workflow Tracker

A full-stack project workflow tracking prototype for managing interior design projects from first enquiry through final handover.

## Project Structure

```text
database/
  schema.sql        SQL schema for the relational data model
backend/
  server.js         Express server, REST API routes, and in-memory store
api/
  index.js          Vercel serverless entry point
frontend/
  index.html        Single-page Kanban dashboard UI
  styles.css        Responsive dashboard stylesheet
scratch/
  test.js           API verification script
package.json        Node scripts and dependencies
vercel.json         Vercel routing and build configuration
```

## Getting Started

### Prerequisites

Install Node.js 18 or newer.

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

The app runs at:

```text
http://localhost:3000
```

### Run verification tests

```bash
npm test
```

The test script starts the Express app on a temporary local port, checks project listing, validates a normal stage move, verifies rollback behavior, and confirms skipped forward transitions are blocked.

## Core Features

### Database Model

`database/schema.sql` defines tables for:

- `clients`: contact details and client type.
- `projects`: workflow stage, deadline, budget, priority, owner, and payment state.
- `room_details`: dimensions and concept board references.
- `workflow_history`: stage transition audit trail.

### Workflow Validation

The implemented workflow is:

```text
ENQUIRY -> QUOTATION -> DESIGN -> MATERIAL_SELECTION -> EXECUTION -> HANDOVER
```

Forward movement is only allowed to the immediate next stage. Rollbacks to earlier stages are allowed. Skipped forward transitions return `HTTP 400 Bad Request`.

### Analytics Alerts

- `CRITICAL DELAY`: deadline has passed and the project is not in `HANDOVER`.
- `APPROACHING RISK`: deadline is less than 7 days away while still in `ENQUIRY`.

### Dashboard UI

- Metrics for active enquiries, pending quotations, and critical delays.
- Horizontal Kanban board across all workflow stages.
- Slide-over project details with client, room, workflow history, payment, and stage controls.
- New project form for client, project, and room details.
