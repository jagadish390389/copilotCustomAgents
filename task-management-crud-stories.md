# Task Management CRUD Stories

## 1. Feature Summary
Task Management CRUD for two roles:
1. Admin: full CRUD access.
2. Member: create/read/update tasks, but cannot delete.

Entity fields: id, title, description, status, dueDate with status enum: todo | in_progress | done.

## 2. User Stories

### 2.1 Story TM-01: Create Task
As a Member or Admin, I want to create a task with required title and optional details so that work can be tracked.

#### Acceptance Criteria
1. Given a valid payload with title, when I submit create task, then a new task is created with unique id.
2. Given description is provided, when task is created, then description is stored as entered.
3. Given status is omitted, when task is created, then default status is todo.
4. Given status is provided, then it must be one of todo, in_progress, done.
5. Given title is missing, empty, or whitespace-only, when I submit, then request is rejected with validation error.
6. Given dueDate is provided, then it must be a valid date format.
7. Given unauthorized user, when create is attempted, then request is rejected.

#### Edge Cases
1. Title length exceeds max allowed.
2. Title with leading/trailing spaces should be trimmed (or rejected, based on policy).
3. dueDate in invalid format (for example, 32-13-2026).
4. status with wrong casing (In_Progress) should fail unless normalization is explicitly supported.

### 2.2 Story TM-02: Read Task List
As a Member or Admin, I want to view a list of tasks so that I can track all work items.

#### Acceptance Criteria
1. Given tasks exist, when I request task list, then I receive paginated list of tasks.
2. Each task in list includes id, title, status, and dueDate (and optionally description preview).
3. Given no tasks exist, when I request list, then I receive empty list with success response.
4. Given invalid pagination params, then request is rejected with validation error.
5. Given unauthorized user, then list access is rejected.

#### Edge Cases
1. Very large task volume should still return within acceptable response time.
2. Pagination boundary handling (page=0, negative values, excessively large page size).
3. Null dueDate should not break sorting/filtering behavior.

### 2.3 Story TM-03: Read Task Detail
As a Member or Admin, I want to view full details of a task so that I can understand and update it correctly.

#### Acceptance Criteria
1. Given a valid existing id, when I request details, then I receive full task record.
2. Given non-existent id, when I request details, then I receive not-found response.
3. Given malformed id, then request is rejected with validation error.
4. Given unauthorized user, then detail access is rejected.

#### Edge Cases
1. Special characters in description render safely.
2. Soft-deleted or non-visible records should return not-found (or forbidden) consistently.

### 2.4 Story TM-04: Update Task
As a Member or Admin, I want to update task fields so that task information stays current.

#### Acceptance Criteria
1. Given existing task and valid payload, when I update, then changed fields are persisted.
2. Partial update is supported: omitted fields remain unchanged.
3. If status is updated, then value must be one of todo, in_progress, done.
4. If title is updated, then it cannot be empty or whitespace.
5. Given non-existent task id, update returns not-found.
6. Given malformed payload, update returns validation error.
7. Given unauthorized user, update is rejected.

#### Edge Cases
1. Concurrent updates on same task (define last-write-wins or conflict response).
2. Update with no actual field changes should return success/no-op (or validation error) consistently.
3. Attempt to set dueDate to invalid or unsupported timezone format.

### 2.5 Story TM-05: Delete Task
As an Admin, I want to delete tasks so that obsolete items can be removed.

#### Acceptance Criteria
1. Given Admin and existing task id, when delete is requested, then task is deleted successfully.
2. Given Member role, when delete is requested, then request is rejected with forbidden response.
3. Given non-existent task id, delete returns not-found.
4. Given malformed id, delete returns validation error.
5. Delete response behavior is consistent (for example, 204 No Content on success).

#### Edge Cases
1. Repeated delete on same task returns predictable result (not-found or idempotent success per API policy).
2. Delete request during concurrent update is handled safely.
3. If audit logging is enabled, delete action records actor, timestamp, and task id.

## 3. Cross-Cutting Acceptance Criteria

### 3.1 Authorization
1. Admin: create/read/update/delete.
2. Member: create/read/update only.
3. Unauthorized or unauthenticated calls are blocked consistently.

### 3.2 Validation
1. title required on create; required when present on update.
2. status strictly in enum: todo | in_progress | done.
3. dueDate must be valid date when present.

### 3.3 Error Handling
1. Standard error schema for validation, forbidden, not-found.
2. Error messages are actionable and consistent across endpoints.

### 3.4 Observability
1. CRUD actions are logged with request correlation id.
2. Sensitive data is not leaked in error messages.

## 4. Open Questions and Assumptions
1. Is description optional with max length constraint?
2. Should dueDate allow past dates?
3. Should Members be allowed to update all fields or only status/description?
4. Is delete hard delete or soft delete?
5. What pagination defaults and max page size should be enforced?
