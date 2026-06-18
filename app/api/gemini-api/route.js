// import axios from "axios"
// import { NextResponse } from "next/server"

// Stream Like API

export async function POST(request) {
  const body = await request.json()

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse&key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  )

  return new Response(response.body, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}

// Older
{
  /*

  Request - Response API

export async function POST(request) {
  try {
    const body = await request.json()

    if (!body.contents) {
      return NextResponse.json(
        { error: "Contents are required" },
        { status: 400 }
      )
    }

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      body
    )

    return NextResponse.json(response.data)
  } catch (error) {
    return NextResponse.json(
      {
        message: "Something went wrong",
        error: error.response?.data || error.message,
      },
      { status: 500 }
    )
  }
}
  
  
  */
}
