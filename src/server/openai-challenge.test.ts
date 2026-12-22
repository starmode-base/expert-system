import { afterEach, describe, expect, it, vi } from "vitest";
import { OPENAI_CHALLENGE_PATH, openaiChallenge } from "./openai-challenge";

const request = (method = "GET") =>
  new Request(`https://example.com${OPENAI_CHALLENGE_PATH}`, { method });

describe("OpenAI domain verification", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("serves exactly the configured token as plain text", async () => {
    vi.stubEnv("OPENAI_APPS_CHALLENGE_TOKEN", "token-123\n");
    const response = openaiChallenge(request());
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/plain");
    expect(await response.text()).toBe("token-123");
  });

  it("is not found until a token is configured", () => {
    vi.stubEnv("OPENAI_APPS_CHALLENGE_TOKEN", "");
    expect(openaiChallenge(request()).status).toBe(404);
  });

  it("rejects other methods", () => {
    vi.stubEnv("OPENAI_APPS_CHALLENGE_TOKEN", "token-123");
    expect(openaiChallenge(request("POST")).status).toBe(405);
  });
});
