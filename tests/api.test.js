import { test, expect } from "@jest/globals";
import request from "supertest";
import app from "../server.js";

test("GET / should return API running message", async () => {

    const response = await request(app).get("/");

    expect(response.status).toBe(200);

    expect(response.text).toBe("Task Manager API is running");

});

test("GET /api/tasks without token should return 401", async () => {

    const response = await request(app).get("/api/tasks");

    expect(response.status).toBe(401);

});


test("GET /api/tasks with invalid ID should return error", async () => {

    const response = await request(app)
        .get("/api/tasks/invalid123");

    expect(response.status).toBe(401);

});