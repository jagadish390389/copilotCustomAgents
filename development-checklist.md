# Task Management CRUD Development Checklist

## Scope
Implement Task CRUD API in TypeScript with controller/service/repository architecture.

## Ordered Plan
1. [x] Data model and types
2. [x] Create endpoint
3. [x] Read list/detail endpoints
4. [x] Update endpoint
5. [x] Delete endpoint with Admin-only authorization
6. [x] Validation and error middleware
7. [x] Basic API smoke tests

## Runtime Conventions
- Roles from request header: x-user-role (admin | member)
- Status enum: todo | in_progress | done
- Required title on create
- Standard error shape:
  - error.code
  - error.message
  - error.details (optional)
