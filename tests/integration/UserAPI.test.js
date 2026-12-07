
const request = require("supertest");
const app = require("../../src/app");

describe("User API Integration Tests", () => {

    test("GET /api/users should return all users", async () => {
        const response = await request(app)
            .get("/api/users");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    test("POST /api/users should create a new user", async () => {
        const response = await request(app)
            .post("/api/users")
            .send({
                name: "Ahmed",
                email: "ahmed@gmail.com"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty("id");
        expect(response.body.name).toBe("Ahmed");
        expect(response.body.email).toBe("ahmed@gmail.com");
    });

    test("POST /api/users should reject missing data", async () => {
        const response = await request(app)
            .post("/api/users")
            .send({
                name: "",
                email: ""
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Name and email are required");
    });

});
