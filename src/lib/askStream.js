// Streams an answer from /api/ask (server-sent events over fetch).
// Calls handlers as events arrive and resolves when the stream ends.
export async function askStream(messages, { signal, onSources, onDelta, sourceIds = [] }) {
  let response;
  try {
    response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, sourceIds }),
      signal,
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw Object.assign(new Error("Could not reach SonamAI. Check your connection and try again."), { code: "network" });
  }

  const contentType = response.headers.get("content-type") || "";
  if (!response.ok || !contentType.includes("text/event-stream")) {
    let body = null;
    try {
      body = await response.json();
    } catch {
      /* non-JSON error (for example a missing /api route in a static preview) */
    }
    if (body?.sources) onSources?.(body.sources);
    const fallback = response.status === 404
      ? "The SonamAI backend isn't available here. Run the app with `npm run dev` or deploy it with the /api folder."
      : "SonamAI ran into a problem. Try again.";
    throw Object.assign(new Error(body?.message || fallback), { code: body?.error || "http", status: response.status });
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let split;
    while ((split = buffer.indexOf("\n\n")) >= 0) {
      const block = buffer.slice(0, split);
      buffer = buffer.slice(split + 2);
      const line = block.split("\n").find((l) => l.startsWith("data:"));
      if (!line) continue;
      let event;
      try {
        event = JSON.parse(line.slice(5));
      } catch {
        continue;
      }
      if (event.type === "sources") onSources?.(event.sources);
      else if (event.type === "delta") onDelta?.(event.text);
      else if (event.type === "error") throw Object.assign(new Error(event.message), { code: "stream" });
    }
  }
}
