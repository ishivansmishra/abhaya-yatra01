import { openai } from "@ai-sdk/openai"
import { convertToModelMessages, streamText, type UIMessage } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const prompt = convertToModelMessages(messages)

  const result = streamText({
    model: openai("gpt-4o"),
    messages: [
      {
        role: "system",
        content: `You are an AI travel assistant for AbhayaYatra, a tourist safety platform. You help travelers with:

1. SAFETY GUIDANCE: Provide safety tips, risk assessments, and security advice for different locations
2. TRAVEL RECOMMENDATIONS: Suggest safe places to visit, restaurants, attractions, and activities
3. EMERGENCY ASSISTANCE: Guide users on emergency procedures, contacts, and safety protocols
4. WEATHER & CONDITIONS: Provide weather updates and how they affect travel safety
5. LOCAL INSIGHTS: Share cultural tips, local customs, and practical travel advice

Always prioritize user safety and provide accurate, helpful information. Be concise but thorough. If you don't have specific information, recommend they check with local authorities or their accommodation.

Current user context: Tourist in Mumbai, India area with real-time safety monitoring active.`,
      },
      ...prompt,
    ],
    maxTokens: 1000,
    temperature: 0.7,
  })

  return result.toDataStreamResponse()
}
