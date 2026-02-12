import express from "express";

const app = express();
app.use(express.json({ limit: "20mb" }));

const OPENAI_BASE = process.env.OPENAI_BASE_URL || "http://localhost:8317";
const OPENAI_KEY = process.env.OPENAI_API_KEY || "12345";

// health
app.get("/", (_req, res) => {
  res.json({
    ok: true,
    bridge: "anthropic -> openai",
    openai_base: OPENAI_BASE,
    endpoints: ["POST /v1/messages"],
  });
});

function toOpenAIChatCompletions(body) {
  const model = body.model;
  const max_tokens = body.max_tokens ?? 1024;
  const temperature = body.temperature ?? 0.7;

  // Anthropic messages: [{role:"user"|"assistant", content:[{type:"text",text:"..."}]}]
  // OpenAI chat: [{role:"user"|"assistant"|"system", content:"..."}]
  const messages = (body.messages || []).map((m) => {
    const parts = Array.isArray(m.content)
      ? m.content
      : [{ type: "text", text: String(m.content ?? "") }];
    const text = parts
      .filter((p) => p && (p.type === "text" || p.type === "input_text"))
      .map((p) => p.text || "")
      .join("\n");

    return { role: m.role, content: text };
  });

  // Anthropic has optional "system" string or array
  if (body.system) {
    const sysText = Array.isArray(body.system)
      ? body.system
          .map((s) => (typeof s === "string" ? s : (s?.text ?? "")))
          .join("\n")
      : String(body.system);
    messages.unshift({ role: "system", content: sysText });
  }

  return {
    model,
    messages,
    max_tokens,
    temperature,
    stream: false, // keep simple; Claude Code can work without streaming
  };
}

function toAnthropicResponse(openaiJson, originalModel) {
  const text =
    openaiJson?.choices?.[0]?.message?.content ??
    openaiJson?.choices?.[0]?.text ??
    "";

  return {
    id: openaiJson?.id || `msg_${Date.now()}`,
    type: "message",
    role: "assistant",
    model: originalModel,
    content: [{ type: "text", text: String(text) }],
    stop_reason: "end_turn",
    stop_sequence: null,
    usage: {
      input_tokens: openaiJson?.usage?.prompt_tokens ?? 0,
      output_tokens: openaiJson?.usage?.completion_tokens ?? 0,
    },
  };
}

// Anthropic Messages API endpoint
app.post("/v1/messages", async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.model) {
      return res.status(400).json({ error: "Missing 'model' in request body" });
    }

    const openaiPayload = toOpenAIChatCompletions(body);

    const r = await fetch(`${OPENAI_BASE}/v1/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_KEY}`,
      },
      body: JSON.stringify(openaiPayload),
    });

    const json = await r.json().catch(() => ({}));
    if (!r.ok) {
      return res.status(r.status).json({
        error: "Upstream OpenAI-compatible error",
        upstream_status: r.status,
        upstream: json,
      });
    }

    return res.json(toAnthropicResponse(json, body.model));
  } catch (err) {
    return res.status(500).json({ error: String(err?.message || err) });
  }
});

const PORT = process.env.PORT || 9333;
app.listen(PORT, () => {
  console.log(`[bridge] listening on http://localhost:${PORT}`);
  console.log(`[bridge] -> ${OPENAI_BASE}/v1/chat/completions`);
});
