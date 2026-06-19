"use client"

import { useEffect, useRef, useState } from "react"
import Markdown from "markdown-to-jsx"
import CodeBlock from "@/components/ui/code-block"
import { Main, MessageBubble, ChatText, ChatContent } from "@/components/chat"
import { StripedSeparator } from "@/components/striped-separator"
import Loader from "@/components/ui/loader"
import InputArea from "@/components/input-area"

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

            console.log(text) //checked

            // accumulatedAnswer += text

            // console.log(accumulatedAnswer) //checked

            for (const char of text) {
              accumulatedAnswer += char

              setResponse((prev) =>
                prev.map((item) =>
                  item.id === assistantId
                    ? { ...item, answer: accumulatedAnswer, loading: false }
                    : item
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
          <div className="bg- text-background min-h-screen">
            {!response.length ? (
              <div className="relative flex min-h-screen items-center justify-center overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-primary/10 h-72 w-72 rounded-full blur-3xl" />
                </div>

                <h1 className="text-foreground relative z-10 text-center text-base font-normal uppercase md:text-xl">
                  Hello User &#44; What&lsquo;s On Your Mind Today &#63;
                </h1>
              </div>
            ) : (
              <>
                {response.map((item) => (
                  <div key={item.id}>
                    <div className="border-b-none">
                      <Main>
                        <StripedSeparator />
                        <div className="screen-line-top flex justify-center py-2"></div>
                        <ChatText className="w-full">
                          {/* Date */}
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

                          {/* Added shadcn colors & tailwind config for typography */}
                          <div className="prose dark:prose-invert prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-li:text-foreground prose-blockquote:text-muted-foreground prose-a:text-primary hover:prose-a:text-primary/80 prose-code:text-primary prose-pre:bg-transparent max-w-none">
                            <div className="flex justify-start">
                              {item.loading && !item.answer ? (
                                <>
                                  <Loader />
                                  <span className="text-muted-foreground ms-2">
                                    generating response . . .
                                  </span>
                                </>
                              ) : (
                                <Markdown
                                  className="w-full"
                                  options={{
                                    overrides: {
                                      code: {
                                        component: ({
                                          className,
                                          children,
                                        }) => {
                                          const match = /language-(\w+)/.exec(
                                            className || ""
                                          )

                                          // Inline code
                                          if (!match) {
                                            return (
                                              <code className="">
                                                {children}
                                              </code>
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
                  </div>
                ))}
              </>
            )}
          </div>
          {/* Input Area */}
          <InputArea
            search={search}
            loading={loading}
            setSearch={setSearch}
            fetchAPI={fetchAPI}
          />
        </div>
      </div>
      <div ref={bottomRef} />
    </>
  )
}
