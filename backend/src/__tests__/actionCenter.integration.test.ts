import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "../app";

describe("Action Center API", () => {
  it("GET /health returns ok", async () => {
    const res = await request(app).get("/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  it("GET /students/stu_001/action-center returns action center payload", async () => {
    const res = await request(app).get("/students/stu_001/action-center");

    expect(res.status).toBe(200);
    expect(res.headers["x-request-id"]).toBeDefined();
    expect(res.body.student).toMatchObject({ id: "stu_001" });
    expect(Array.isArray(res.body.tasks)).toBe(true);
    expect(res.body.tasks.length).toBeGreaterThan(0);
    expect(res.body).toHaveProperty("urgencyLevel");
    expect(res.body).toHaveProperty("unreadMessageCount");
    expect(res.body.summary).toMatchObject({
      openTaskCount: expect.any(Number),
      urgentOpenCount: expect.any(Number),
      overdueCount: expect.any(Number),
    });
  });

  it("GET /students/stu_001/action-center propagates client request id", async () => {
    const clientRequestId = "test-request-id-12345";
    const res = await request(app)
      .get("/students/stu_001/action-center")
      .set("X-Request-Id", clientRequestId);

    expect(res.status).toBe(200);
    expect(res.headers["x-request-id"]).toBe(clientRequestId);
  });

  it("GET /students/unknown-id/action-center returns 404 with requestId", async () => {
    const res = await request(app).get("/students/unknown-id/action-center");

    expect(res.status).toBe(404);
    expect(res.headers["x-request-id"]).toBeDefined();
    expect(res.body.error).toMatch(/not found/i);
    expect(res.body.requestId).toBe(res.headers["x-request-id"]);
    expect(res.body.code).toBe("NOT_FOUND");
  });

  it("PATCH /tasks/tsk_001/status with invalid status returns 400 with requestId", async () => {
    const res = await request(app)
      .patch("/tasks/tsk_001/status")
      .send({ status: "invalid_status" });

    expect(res.status).toBe(400);
    expect(res.headers["x-request-id"]).toBeDefined();
    expect(res.body.error).toMatch(/invalid status/i);
    expect(res.body.requestId).toBe(res.headers["x-request-id"]);
    expect(res.body.code).toBe("VALIDATION_ERROR");
  });
});
