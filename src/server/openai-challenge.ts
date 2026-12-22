export const OPENAI_CHALLENGE_PATH = "/.well-known/openai-apps-challenge";

/**
 * Prove to the OpenAI plugin portal that we control the MCP server's domain.
 * The body must be exactly the token the portal issues, with nothing around it.
 */
export function openaiChallenge(request: Request): Response {
  if (request.method !== "GET" && request.method !== "HEAD")
    return new Response(null, {
      status: 405,
      headers: { Allow: "GET, HEAD" },
    });
  const token = process.env.OPENAI_APPS_CHALLENGE_TOKEN?.trim();
  if (!token) return new Response("Not found", { status: 404 });
  return new Response(request.method === "HEAD" ? null : token, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
