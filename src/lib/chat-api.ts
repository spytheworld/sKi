import { createServerFn } from "@tanstack/react-start";
import OpenAI from "openai";

type ChatPayload = {
  sessionId?: string;
  userMessage: string;
  personalityPrompt: string;
  scenarioContext?: string;
  intensity: number;
  messageHistory?: { role: "user" | "ai"; text: string }[];
};

export const generateChatReply = createServerFn({ method: "POST" })
  .validator((data: ChatPayload) => data)
  .handler(async ({ data }) => {
    // Read the Nvidia API key from environment variables
    const apiKey = process.env.NVIDIA_API_KEY;

    if (!apiKey || apiKey === "your_nvidia_api_key_here") {
      throw new Error("NVIDIA API key is missing. Please add NVIDIA_API_KEY to your .env file.");
    }

    // Configure the OpenAI SDK to point to Nvidia's NIM endpoints
    const openai = new OpenAI({
      apiKey,
      baseURL: "https://integrate.api.nvidia.com/v1",
    });

    // Build intensity modifier
    let intensityModifier = "Maintain a balanced, realistic demeanor.";
    if (data.intensity <= 2) {
      intensityModifier =
        "You are relatively patient, easygoing, and willing to listen. You concede points quickly if the user makes a reasonable argument.";
    } else if (data.intensity >= 4) {
      intensityModifier =
        "You are extremely resistant, aggressive, and impatient. You push back hard, ask tough follow-up questions, and rarely concede unless overwhelmed by logic.";
    }

    // Build final system prompt
    const systemPrompt = `You are a conversational sparring partner in a roleplay simulation.

YOUR CHARACTER:
${data.personalityPrompt}

${data.scenarioContext ? `SCENARIO CONTEXT:\n${data.scenarioContext}\n\n` : ""}
INTENSITY INSTRUCTION:
${intensityModifier}

RULES:
1. Stay in character at all times. Do not break the fourth wall.
2. Keep your replies concise, realistic, and conversational (1-3 sentences max).
3. Do not act like an AI assistant. React emotionally exactly like the human described in your character prompt.`;

    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: "system", content: systemPrompt },
    ];

    // Append history if provided
    if (data.messageHistory && data.messageHistory.length > 0) {
      data.messageHistory.forEach((msg) => {
        messages.push({
          role: msg.role === "ai" ? "assistant" : "user",
          content: msg.text,
        });
      });
    }

    // Append current user message
    messages.push({ role: "user", content: data.userMessage });

    try {
      const completion = await openai.chat.completions.create({
        model: "meta/llama-3.1-70b-instruct",
        messages,
        temperature: 0.7 + data.intensity * 0.05, // slightly higher temp for higher intensity (more erratic)
        max_tokens: 150,
      });

      return {
        reply: completion.choices[0]?.message?.content || "...",
      };
    } catch (error: unknown) {
      console.error("OpenAI API Error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Failed to generate reply from AI.";
      throw new Error(errorMessage);
    }
  });

type ReviewPayload = {
  personalityPrompt: string;
  scenarioContext: string;
  intensity: number;
  messageHistory: { role: "user" | "ai"; text: string }[];
  timerDuration: number; // in seconds
};

export const generateSessionReview = createServerFn({ method: "POST" })
  .validator((data: ReviewPayload) => data)
  .handler(async ({ data }) => {
    const apiKey = process.env.NVIDIA_API_KEY;

    if (!apiKey || apiKey === "your_nvidia_api_key_here") {
      throw new Error("NVIDIA API key is missing. Please add NVIDIA_API_KEY to your .env file.");
    }

    const openai = new OpenAI({
      apiKey,
      baseURL: "https://integrate.api.nvidia.com/v1",
    });

    const minutes = Math.round(data.timerDuration / 60);

    // Build the transcript for the AI to analyze
    const transcript = data.messageHistory
      .map((m) => `${m.role === "user" ? "USER" : "OPPONENT"}: ${m.text}`)
      .join("\n");

    const systemPrompt = `You are a world-class communication coach reviewing a practice sparring session.

THE SCENARIO:
${data.scenarioContext}

THE OPPONENT PERSONALITY:
${data.personalityPrompt}

INTENSITY LEVEL: ${data.intensity}/5
TIME LIMIT: ${minutes} minute${minutes !== 1 ? "s" : ""}

Below is the full transcript of the session. Analyze it thoroughly and provide a structured coaching review.

TRANSCRIPT:
${transcript}

YOUR REVIEW MUST INCLUDE THESE SECTIONS (use these exact headings with ##):

## Overall Performance
A 2-3 sentence summary of how they did. Be honest but encouraging. Give a letter grade (A+ to F).

## What You Did Well
3-5 bullet points of specific things they did right. Quote their exact words when possible.

## Where You Struggled
3-5 bullet points of specific mistakes, missed opportunities, or weak moments. Quote their exact words when they made errors.

## What You Should Have Said
For the 2-3 weakest moments in the conversation, provide EXACT alternative phrases they could have used instead. Format as:
- **Instead of:** "[what they said]"
- **Try:** "[better alternative]"
- **Why:** [1-sentence explanation]

## Key Techniques to Practice
3-4 specific communication techniques they should drill based on this session (e.g., "Mirroring", "The Broken Record technique", "Labeling emotions", "Strategic silence").

## Words & Phrases to Add to Your Arsenal
List 5-8 powerful phrases they can memorize for similar situations in the future.

Be specific, actionable, and reference their actual words from the transcript. Do NOT be generic.`;

    try {
      const completion = await openai.chat.completions.create({
        model: "meta/llama-3.1-70b-instruct",
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content:
              "Please analyze my performance in this sparring session and give me detailed coaching feedback.",
          },
        ],
        temperature: 0.6,
        max_tokens: 1500,
      });

      return {
        review: completion.choices[0]?.message?.content || "Unable to generate review.",
      };
    } catch (error: unknown) {
      console.error("Review API Error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Failed to generate session review.";
      throw new Error(errorMessage);
    }
  });
