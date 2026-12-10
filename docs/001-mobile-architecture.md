
# ADR 001: React Native Mobile Architecture

## Status
Accepted

## Context
HealthMonitor requires a scalable mobile architecture
supporting iOS and Android.

## Technology Decisions

| Area | Technology |
|---|---|
| Mobile framework | React Native |
| Framework tooling | Expo |
| Language | TypeScript |
| Navigation | Expo Router |
| Server state | TanStack Query |
| Client state | Zustand |
| API communication | Axios |
| Secure storage | Expo SecureStore |
| UI testing | React Native Testing Library |
| E2E testing | Maestro |

## Architecture Principles

1. Feature-oriented folder structure.
2. Separation of UI and business logic.
3. Centralized API communication.
4. Reusable design system.
5. Strict TypeScript.
6. Centralized application configuration.
7. Automated code quality checks.

## Consequences

Features can be developed independently.
Business logic can be tested separately.
Common UI components can be reused.
Application infrastructure can evolve independently.
