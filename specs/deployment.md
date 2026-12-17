# Deployment Planning Specification

## Status

Planning draft. This document records the intended deployment provider and decisions that remain open. It does not define a deployable configuration.

## Goal

Plan how Music Workspace will be deployed to a production environment.

## Current Direction

- Vercel is the planned deployment provider.
- The project is a monorepo with a React/Vite/TypeScript frontend and a FastAPI/Python backend.
- The frontend communicates with the backend through the REST API.

## Scope

This specification covers production hosting and release deployment planning. It does not authorize application or infrastructure changes.

## Decisions Needed

- Whether Vercel will host only the frontend or both frontend and backend.
- If the backend is hosted elsewhere, which provider will host it.
- Production and preview environment strategy.
- Domain name and DNS ownership/configuration.
- Required environment variables and secret management.
- Backend API URL configuration and CORS policy for deployed environments.
- Database provider, provisioning, backups, and migration process, if applicable to deployment.
- Deployment triggers, promotion, rollback, and operational ownership.
- Availability, monitoring, and logging expectations.

## Constraints

- Preserve the existing REST API contract.
- Keep frontend and backend responsibilities aligned with `docs/architecture.md`.
- Do not add hosting behavior or infrastructure assumptions until the open decisions are specified.

## Acceptance Criteria

- The hosting arrangement for frontend and backend is explicitly selected.
- Required environments, configuration, domain, data services, and release/rollback process are documented.
- A deployment implementation can be planned without guessing at product or operational decisions.
