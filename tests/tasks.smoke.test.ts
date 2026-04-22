import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../src/app";

async function createTask(app: ReturnType<typeof createApp>) {
  const createRes = await request(app)
    .post("/tasks")
    .set("x-user-role", "member")
    .send({ title: "Implement CRUD", status: "todo" });

  assert.equal(createRes.status, 201);
  return createRes.body.id as string;
}

test("create task succeeds and defaults status to todo", async () => {
  const app = createApp();

  const createRes = await request(app)
    .post("/tasks")
    .set("x-user-role", "member")
    .send({ title: "Create with default status" });

  assert.equal(createRes.status, 201);
  assert.equal(createRes.body.title, "Create with default status");
  assert.equal(createRes.body.status, "todo");
  assert.equal(typeof createRes.body.id, "string");
});

test("create rejects missing title", async () => {
  const app = createApp();

  const res = await request(app)
    .post("/tasks")
    .set("x-user-role", "member")
    .send({ status: "todo" });

  assert.equal(res.status, 400);
  assert.equal(res.body.error.code, "VALIDATION_ERROR");
});

test("create rejects invalid status enum", async () => {
  const app = createApp();

  const res = await request(app)
    .post("/tasks")
    .set("x-user-role", "member")
    .send({ title: "Bad Status", status: "started" });

  assert.equal(res.status, 400);
  assert.equal(res.body.error.code, "VALIDATION_ERROR");
});

test("create rejects invalid dueDate", async () => {
  const app = createApp();

  const res = await request(app)
    .post("/tasks")
    .set("x-user-role", "member")
    .send({ title: "Bad Date", dueDate: "32-13-2026" });

  assert.equal(res.status, 400);
  assert.equal(res.body.error.code, "VALIDATION_ERROR");
});

test("read list and detail succeed for member", async () => {
  const app = createApp();
  const id = await createTask(app);

  const listRes = await request(app).get("/tasks").set("x-user-role", "member");
  assert.equal(listRes.status, 200);
  assert.equal(Array.isArray(listRes.body), true);
  assert.equal(listRes.body.length, 1);

  const detailRes = await request(app)
    .get(`/tasks/${id}`)
    .set("x-user-role", "member");
  assert.equal(detailRes.status, 200);
  assert.equal(detailRes.body.id, id);
});

test("update task behavior succeeds for partial payload", async () => {
  const app = createApp();
  const id = await createTask(app);

  const updateRes = await request(app)
    .patch(`/tasks/${id}`)
    .set("x-user-role", "member")
    .send({ status: "in_progress" });
  assert.equal(updateRes.status, 200);
  assert.equal(updateRes.body.status, "in_progress");
  assert.equal(updateRes.body.title, "Implement CRUD");
});

test("update rejects empty title", async () => {
  const app = createApp();
  const id = await createTask(app);

  const res = await request(app)
    .patch(`/tasks/${id}`)
    .set("x-user-role", "member")
    .send({ title: "   " });

  assert.equal(res.status, 400);
  assert.equal(res.body.error.code, "VALIDATION_ERROR");
});

test("update rejects invalid dueDate", async () => {
  const app = createApp();
  const id = await createTask(app);

  const res = await request(app)
    .patch(`/tasks/${id}`)
    .set("x-user-role", "member")
    .send({ dueDate: "32-13-2026" });

  assert.equal(res.status, 400);
  assert.equal(res.body.error.code, "VALIDATION_ERROR");
});

test("malformed id (whitespace) returns validation error", async () => {
  const app = createApp();

  const res = await request(app)
    .get("/tasks/%20%20")
    .set("x-user-role", "member");

  assert.equal(res.status, 400);
  assert.equal(res.body.error.code, "VALIDATION_ERROR");
});

test("not-found handling for unknown id", async () => {
  const app = createApp();

  const res = await request(app)
    .get("/tasks/non-existent-id")
    .set("x-user-role", "member");

  assert.equal(res.status, 404);
  assert.equal(res.body.error.code, "NOT_FOUND");
});

test("member delete is forbidden and admin delete succeeds", async () => {
  const app = createApp();
  const id = await createTask(app);

  const deleteForbiddenRes = await request(app)
    .delete(`/tasks/${id}`)
    .set("x-user-role", "member");
  assert.equal(deleteForbiddenRes.status, 403);
  assert.equal(deleteForbiddenRes.body.error.code, "FORBIDDEN");

  const deleteRes = await request(app)
    .delete(`/tasks/${id}`)
    .set("x-user-role", "admin");
  assert.equal(deleteRes.status, 204);

  const notFoundAfterDeleteRes = await request(app)
    .get(`/tasks/${id}`)
    .set("x-user-role", "member");
  assert.equal(notFoundAfterDeleteRes.status, 404);
  assert.equal(notFoundAfterDeleteRes.body.error.code, "NOT_FOUND");
});

test("repeated delete returns not-found on second attempt", async () => {
  const app = createApp();
  const id = await createTask(app);

  const firstDeleteRes = await request(app)
    .delete(`/tasks/${id}`)
    .set("x-user-role", "admin");
  assert.equal(firstDeleteRes.status, 204);

  const secondDeleteRes = await request(app)
    .delete(`/tasks/${id}`)
    .set("x-user-role", "admin");
  assert.equal(secondDeleteRes.status, 404);
  assert.equal(secondDeleteRes.body.error.code, "NOT_FOUND");
});

test("missing role header returns forbidden", async () => {
  const app = createApp();

  const res = await request(app).get("/tasks");

  assert.equal(res.status, 403);
  assert.equal(res.body.error.code, "FORBIDDEN");
});

test("invalid role header returns forbidden", async () => {
  const app = createApp();

  const res = await request(app).get("/tasks").set("x-user-role", "guest");

  assert.equal(res.status, 403);
  assert.equal(res.body.error.code, "FORBIDDEN");
});
