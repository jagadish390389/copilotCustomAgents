"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = __importDefault(require("node:test"));
const strict_1 = __importDefault(require("node:assert/strict"));
const supertest_1 = __importDefault(require("supertest"));
const app_1 = require("../src/app");
(0, node_test_1.default)("CRUD smoke test with role rules and validation", async () => {
    const app = (0, app_1.createApp)();
    const createRes = await (0, supertest_1.default)(app)
        .post("/tasks")
        .set("x-user-role", "member")
        .send({ title: "Implement CRUD", status: "todo" });
    strict_1.default.equal(createRes.status, 201);
    strict_1.default.equal(createRes.body.title, "Implement CRUD");
    strict_1.default.equal(createRes.body.status, "todo");
    const id = createRes.body.id;
    const listRes = await (0, supertest_1.default)(app).get("/tasks").set("x-user-role", "member");
    strict_1.default.equal(listRes.status, 200);
    strict_1.default.equal(Array.isArray(listRes.body), true);
    strict_1.default.equal(listRes.body.length, 1);
    const detailRes = await (0, supertest_1.default)(app)
        .get(`/tasks/${id}`)
        .set("x-user-role", "member");
    strict_1.default.equal(detailRes.status, 200);
    strict_1.default.equal(detailRes.body.id, id);
    const updateRes = await (0, supertest_1.default)(app)
        .patch(`/tasks/${id}`)
        .set("x-user-role", "member")
        .send({ status: "in_progress" });
    strict_1.default.equal(updateRes.status, 200);
    strict_1.default.equal(updateRes.body.status, "in_progress");
    const deleteForbiddenRes = await (0, supertest_1.default)(app)
        .delete(`/tasks/${id}`)
        .set("x-user-role", "member");
    strict_1.default.equal(deleteForbiddenRes.status, 403);
    strict_1.default.equal(deleteForbiddenRes.body.error.code, "FORBIDDEN");
    const deleteRes = await (0, supertest_1.default)(app)
        .delete(`/tasks/${id}`)
        .set("x-user-role", "admin");
    strict_1.default.equal(deleteRes.status, 204);
    const notFoundRes = await (0, supertest_1.default)(app)
        .get(`/tasks/${id}`)
        .set("x-user-role", "member");
    strict_1.default.equal(notFoundRes.status, 404);
    strict_1.default.equal(notFoundRes.body.error.code, "NOT_FOUND");
    const validationRes = await (0, supertest_1.default)(app)
        .post("/tasks")
        .set("x-user-role", "member")
        .send({ status: "done" });
    strict_1.default.equal(validationRes.status, 400);
    strict_1.default.equal(validationRes.body.error.code, "VALIDATION_ERROR");
});
