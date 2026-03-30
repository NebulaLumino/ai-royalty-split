import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { contributors } = await req.json();

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          {
            role: "system",
            content:
              "You are a music business expert. Generate fair royalty splits by contribution, publishing vs master breakdown, and draft contract language per contributor.",
          },
          {
            role: "user",
            content: `Contributors & Roles:\n${contributors}`,
          },
        ],
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content || "No response generated";

    return NextResponse.json({ result });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate content" }, { status: 500 });
  }
}
