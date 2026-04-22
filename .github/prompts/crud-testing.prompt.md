---
agent: agent
description: "Create and run CRUD API tests for JS/TS projects with edge-case coverage and gap summary."
---
Use implementation files and stories to build a full test suite.

Inputs:
- Stories file: {{stories_file_path}}
- App/router/controller/service/repository files: {{implementation_files}}
- Test framework: {{test_framework}}

Must cover:
1. Validation errors.
2. Forbidden delete for member.
3. Admin delete success.
4. Not-found handling.
5. Status enum validation.
6. Title required.
7. Update behavior.

Edge-case coverage:
- invalid dueDate
- malformed id
- repeated delete behavior
- role header missing/invalid

Execution requirements:
1. Implement or expand tests.
2. Run:
   - npm test
   - npm run build
3. Summarize pass/fail and coverage gaps.

Output format:
1. Test plan.
2. Added/updated test files.
3. Test execution results.
4. Remaining coverage gaps and next highest-value tests.
