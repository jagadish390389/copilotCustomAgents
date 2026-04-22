# Task Management CRUD Test Plan

## Objective
Validate Task CRUD API behavior against stories in task-management-crud-stories.md for authorization, validation, error handling, and CRUD flow.

## In Scope
- Create Task
- Read Task List
- Read Task Detail
- Update Task
- Delete Task
- Role enforcement (admin/member)
- Standard error responses

## Test Categories

### 1. Create
- Creates task with required title.
- Defaults status to todo when omitted.
- Rejects missing title with VALIDATION_ERROR.
- Rejects invalid status enum with VALIDATION_ERROR.
- Rejects invalid dueDate with VALIDATION_ERROR.

### 2. Read
- Returns list for authorized users.
- Returns created task in detail endpoint.
- Returns NOT_FOUND for unknown id.

### 3. Update
- Updates status/title fields when valid.
- Supports partial updates.
- Rejects empty title on update.
- Rejects invalid status on update.

### 4. Delete + Authorization
- Member delete attempt returns FORBIDDEN.
- Admin delete returns 204 No Content.
- Reading deleted task returns NOT_FOUND.

### 5. Cross-Cutting Error Handling
- Missing role header returns FORBIDDEN.
- Invalid role value returns FORBIDDEN.
- Error payload includes error.code and error.message.

## Out of Scope / Gaps
- Pagination behavior for list endpoint (not implemented in API yet).
- Strict malformed id validation format (current API validates only non-empty id).
- Persistence-layer and concurrent update conflict testing.
