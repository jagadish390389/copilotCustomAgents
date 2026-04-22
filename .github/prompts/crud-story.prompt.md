---
agent: ask
description: "Generate CRUD user stories with acceptance criteria and edge cases for JS/TS projects."
---
Create user stories for this feature:

Feature: {{feature_name}}
Entity: {{entity_name}} ({{entity_fields}})
Users/Roles: {{roles}}
Need: Create, Read list/detail, Update, Delete
Business Rules:
- {{rule_1}}
- {{rule_2}}
- {{rule_3}}

Output requirements:
1. Feature summary.
2. User stories (one per CRUD action).
3. Acceptance criteria per story.
4. Edge cases per story.
5. Cross-cutting rules for authorization, validation, and error handling.
6. Open questions and assumptions.

Formatting requirements:
- Use clear Given/When/Then style in acceptance criteria.
- Keep language implementation-ready for JavaScript/TypeScript API development.
- Include status enum validation and role-based access where relevant.
