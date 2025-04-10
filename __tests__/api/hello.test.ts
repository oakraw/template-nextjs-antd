import { GET } from "@/app/api/hello/route";

describe("GET /hello", () => {
  it("should return data with status 200", async () => {
    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.message).toBe("Hello World");
  });
});
