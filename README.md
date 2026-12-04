# TaskFlow Database · Week 7

Start with [INSTRUCTIONS.md](./INSTRUCTIONS.md). This is a standalone academy lab template with its own baseline and student exercises.

## Task priority

Task responses include a priority of low, normal, or high. New tasks default to normal. POST accepts an optional priority, and PATCH accepts priority, status, or both. Invalid values return HTTP 400 before any fields are saved.

## Hosted sample API

Set TASKFLOW_API_TOKEN to a strong random secret to restrict the sample task routes. Send it as an Authorization bearer token for reads and writes. The health endpoint stays public. Keep MONGO_URI and the token in the host's environment settings.
