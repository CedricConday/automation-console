# Automation Console

A small B2B workflow automation dashboard in Angular 20: standalone components, signals for state, strict TypeScript and strict templates.

## What it does

- Rules modelled as trigger, condition and action (schedule, webhook, event, threshold)
- A simulated run of every enabled rule, with per-rule latency and an execution log
- Rules switched on and off at runtime, with KPI rollups: active rules, total executions, average latency

The engine lives in one service (`src/app/automation-engine.service.ts`); the component only reads its signals and renders them.

## Run it

```bash
npm install
npm start
```

## Licence

MIT
