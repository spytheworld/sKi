import { getServerEnv } from "../env";

type ChatMessage = {
  role: "user" | "ai";
  content: string;
};

export async function generateAiReply(
  systemPrompt: string,
  messages: ChatMessage[],
): Promise<string> {
  const provider = getServerEnv("AI_PROVIDER") ?? "ollama";

  if (provider !== "ollama") {
    throw new Error(`Unsupported AI_PROVIDER: ${provider}`);
  }

  return generateOllamaReply(systemPrompt, messages);
}

async function generateOllamaReply(systemPrompt: string, messages: ChatMessage[]): Promise<string> {
  const baseUrl = getServerEnv("OLLAMA_BASE_URL") ?? "http://localhost:11434";
  const model = getServerEnv("AI_MODEL") ?? "llama3.1";

  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      stream: false,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.map((message) => ({
          role: message.role === "ai" ? "assistant" : "user",
          content: message.content,
        })),
      ],
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Ollama request failed: ${text || response.statusText}`);
  }

  const payload = (await response.json()) as { message?: { content?: string } };
  const reply = payload.message?.content?.trim();

  if (!reply) {
    throw new Error("Ollama returned an empty reply.");
  }

  return reply;
}
