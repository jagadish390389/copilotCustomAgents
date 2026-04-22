---
agent: agent
description: "Implement CRUD API from stories using controller/service/repository architecture in JavaScript/TypeScript."
---
Implement the feature from these stories:
- Stories file: {{stories_file_path}}

Tech stack:
- Language: {{javascript_or_typescript}}
- Framework: {{framework}}
- Runtime: {{runtime}}

Implementation requirements:
1. Build/Create data model and types first.
2. Implement Create endpoint.
3. Implement Read list/detail endpoints.
4. Implement Update endpoint.
5. Implement Delete endpoint with Admin-only authorization.
6. Add validation middleware and standard error middleware.
7. Add or update basic API smoke tests.

Architecture constraints:
- Use controller/service/repository style.
- Keep changes minimal and aligned with project conventions.
- Do not perform unrelated refactors.

Rules to enforce:
- title required.
- status enum limited to: todo, in_progress, done.
- only Admin can delete.
- standard errors for validation, forbidden, and not-found.

Output format:
1. Development checklist before coding.
2. Files changed and why.
3. Verification commands run and results.
4. Remaining gaps/risk.
