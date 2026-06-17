"use client"

import { useEffect, useRef, useState } from "react"
import Markdown from "markdown-to-jsx"
import CodeBlock from "@/components/ui/code-block"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { options } from "@/app/configs/markdown-option"
import { Main, MessageBubble, ChatText, ChatContent } from "@/components/chat"
import { StripedSeparator } from "@/components/striped-separator"
import Loader from "@/components/ui/loader"

export default function Home() {
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)

  const [response, setResponse] = useState([])

  const bottomRef = useRef(null)

  const fetchAPI = async () => {
    if (!search.trim()) return

    const question = search
    setSearch("")
    setLoading(true)

    const assistantId = Date.now()

    setResponse((prev) => [
      ...prev,
      {
        id: assistantId,
        question,
        answer: "",
        loading: true,
      },
    ])

    try {
      const response = await fetch("/api/gemini-api", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: question,
                },
              ],
            },
          ],
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to fetch response")
      }

      const reader = response.body?.getReader()

      if (!reader) {
        throw new Error("Stream reader not available")
      }

      const decoder = new TextDecoder()

      let accumulatedAnswer = ""

      while (true) {
        const { done, value } = await reader.read()

        if (done) break

        const chunk = decoder.decode(value, { stream: true })

        const lines = chunk.split("\n")

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue

          const jsonString = line.replace("data: ", "").trim()

          if (!jsonString) continue

          try {
            const parsed = JSON.parse(jsonString)

            const text =
              parsed?.candidates?.[0]?.content?.parts?.[0]?.text || ""

            // console.log(accumulatedAnswer) //checked

            // accumulatedAnswer += text

            // console.log(accumulatedAnswer) //checked

            for (const char of text) {
              accumulatedAnswer += char

              setResponse((prev) =>
                prev.map((item) =>
                  item.id === assistantId ? { ...item, loading: false } : item
                )
              )

              await new Promise((resolve) => setTimeout(resolve, 10))
            }
          } catch (error) {
            console.error("JSON Parse Error:", error)
          }
        }
      }
    } catch (error) {
      console.error(error)

      setResponse((prev) =>
        prev.map((item) =>
          item.id === assistantId
            ? {
                ...item,
                loading: false,
              }
            : item
        )
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    })
  }, [response])

  return (
    <>
      <div className="[--separator-height:--spacing(8)] **:data-[slot=main]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]">
        <div className="mx-auto md:max-w-3xl">
          <div className="bg- min-h-screen text-background">
            <div className="">
              {response.map((item) => (
                <div key={item.id}>
                  <div className="border-b-none">
                    {/* Date */}

                    <Main className="">
                      <StripedSeparator />
                      <div className="screen-line-top flex justify-center py-2"></div>

                      <ChatText className="w-full">
                        <h4 className="my-auto text-center text-sm">
                          {new Date(item.id).toLocaleDateString("en-GB", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </h4>
                      </ChatText>

                      <div className="screen-line-top flex justify-center py-2"></div>
                    </Main>
                    <StripedSeparator />

                    <Main className="">
                      <MessageBubble>
                        {/* Question */}
                        {item.question}
                      </MessageBubble>
                      <div className="screen-line-top flex justify-center py-2"></div>
                    </Main>

                    <Main className="">
                      <ChatContent className="">
                        {/* Answer */}

                        <div className="prose max-w-none prose-headings:font-semibold prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-code:text-pink-600 prose-pre:bg-transparent prose-pre:px-6 prose-li:text-foreground">
                          <div className="flex justify-start">
                            {item.loading && !item.answer ? (
                              <>
                                <Loader />
                                <span className="ms-2 text-muted-foreground">
                                  generating response . . .
                                </span>
                              </>
                            ) : (
                              <Markdown
                                className="w-full"
                                options={{
                                  overrides: {
                                    ...options,

                                    code: {
                                      component: ({ className, children }) => {
                                        const match = /language-(\w+)/.exec(
                                          className || ""
                                        )

                                        // Inline code
                                        if (!match) {
                                          return (
                                            <code className="">{children}</code>
                                          )
                                        }

                                        // Code block
                                        return (
                                          <CodeBlock
                                            language={match[1]}
                                            code={String(children).replace(
                                              /\n$/,
                                              ""
                                            )}
                                          />
                                        )
                                      },
                                    },
                                  },
                                }}
                              >
                                {item.answer}
                              </Markdown>
                            )}
                          </div>
                        </div>
                      </ChatContent>
                    </Main>
                  </div>
                  {/* <Separator /> */}
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="bg- fixed bottom-6 left-1/2 z-50 w-full max-w-1/2 -translate-x-1/2 rounded-xl border p-1.5 text-foreground shadow-2xl backdrop-blur">
              <Field orientation="horizontal" className="gap-3">
                <Input
                  placeholder="Ask anything..."
                  value={search}
                  disabled={loading}
                  onChange={(e) => setSearch(e.target.value)}
                  className="!focus:ring-0 border-none shadow-none focus:ring-blue-500 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !loading) {
                      fetchAPI()
                    }
                  }}
                />

                <Button onClick={fetchAPI} disabled={loading}>
                  {loading ? "Generating..." : "Ask"}
                </Button>
              </Field>
            </div>
          </div>
        </div>
      </div>
      <div ref={bottomRef} />
    </>
  )
}
