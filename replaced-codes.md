### Replaced code due to some reason

- Reason - Changing API from req-res to stream like continuous data sending API

```js
"use client"

import axios from "axios"
import { useEffect, useRef, useState } from "react"
import Markdown from "markdown-to-jsx"
import CodeBlock from "@/components/ui/code-block"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { options } from "@/app/configs/markdown-option"
import { createMockResponse } from "../page-temp"
import {
  Main,
  MessageBubble,
  PanelContent,
  ChatText,
  ChatContent,
} from "@/components/panel"
import { StripedSeparator } from "@/components/striped-separator"
import { ArrowRightIcon } from "lucide-react"
import { cn } from "@/lib/utils"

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

    try {
      const content = {
        contents: [
          {
            parts: [
              {
                text: question,
              },
            ],
          },
        ],
      }

      const result = await axios.post("/api/gemini-api", content)

      console.log(result)

      const answer =
        result.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response received"

      // ACTUAL
      setResponse((prev) => [
        ...prev,
        {
          id: Date.now(),
          question: question,
          answer: answer,
        },
      ])

      // // Mock for testing purpose
      // setResponse((prev) => [...prev, createMockResponse(question)])
      // // delete above part when done with it
    } catch (error) {
      console.error(error)

      setResponse((prev) => [
        ...prev,
        {
          id: Date.now(),
          question: question,
          answer: "Something went wrong. Please try again.",
        },
      ])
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

                        <div className="prose prose-headings:font-semibold prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-code:text-pink-600 prose-pre:bg-transparent prose-pre:px-6 prose-li:text-foreground max-w-none">
                          <div className="flex justify-start">
                            <Markdown
                              className="w-full"
                              options={{
                                overrides: {
                                  options,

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
            <div className="bg- text-foreground fixed bottom-6 left-1/2 z-50 w-full max-w-1/2 -translate-x-1/2 rounded-xl border p-1.5 shadow-2xl backdrop-blur">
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
```

```js
import axios from "axios"
import { NextResponse } from "next/server"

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
```

---

- Reason - To check response locally & Also to not waste the token of api-key

```js
export const createMockResponse = (question) => ({
  id: Date.now(),
  question,
  answer: `# Comprehensive Mock Response

Testing response rendering for **"${question}"**.

---

## Introduction

This mock content is designed to test various Markdown features in your application, including:

- Headings (H1–H4)
- Bold and italic text
- Ordered and unordered lists
- Nested lists
- Task lists
- Inline code
- Code blocks
- Tables
- Blockquotes
- Horizontal separators

### Text Formatting Examples

This text contains **bold**, *italic*, ***bold italic***, and ~~strikethrough~~ formatting.

You can also highlight inline code such as \`const name = "Gemini";\`.

---

## Key Features

### Unordered List

- User Authentication
- API Integration
- State Management
- Error Handling
- Responsive Design

### Nested List

- Frontend
  - React
  - Redux
  - Tailwind CSS
- Backend
  - Node.js
  - Express
  - MongoDB

### Ordered List

1. Install dependencies
2. Configure environment variables
3. Start the development server
4. Test all components
5. Deploy the application

---

## Task List

- [x] Setup project structure
- [x] Implement authentication
- [x] Create API services
- [ ] Add unit tests
- [ ] Deploy to production

---

## Blockquote Example

> This is a sample blockquote.
>
> It can span multiple lines and is useful for displaying important notes or highlighted content.

---

## Table Example

| Feature | Status | Priority |
|----------|---------|-----------|
| Login | Completed | High |
| Dashboard | In Progress | High |
| Notifications | Pending | Medium |
| Analytics | Planned | Low |

---

## Short Code Example (3–4 lines)

\`\`\`javascript
const greeting = "Hello World";
console.log(greeting);
console.log("Testing short code block");
\`\`\`

---

## Longer Code Example (15–20 lines)

\`\`\`javascript
async function fetchUserData(userId) {
  try {
    const response = await fetch(
      \`https://jsonplaceholder.typicode.com/users/\${userId}\`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch user data");
    }

    const user = await response.json();

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      company: user.company.name,
    };
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  }
}

fetchUserData(1).then(console.log);
\`\`\`

---

## JSON Example

\`\`\`json
{
  "success": true,
  "message": "Data fetched successfully",
  "data": {
    "id": 101,
    "name": "Sample User",
    "role": "Administrator"
  }
}
\`\`\`

---

## API Response Example

\`\`\`bash
GET /api/users

Status: 200 OK

Response Time: 245ms
Content-Type: application/json
\`\`\`

---

## Additional Notes

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.

Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

---

## Summary

This mock response validates:

- Markdown rendering
- Syntax highlighting
- List rendering
- Table support
- Quote formatting
- Inline code support
- Multiple code block handling
- Long content scrolling behavior

**End of mock response.**
`,
})
```

---

- Globals CSS file copied to protect from npx shadcn command wipe out

```css
@import "tailwindcss";
@import "tw-animate-css";

@plugin "@tailwindcss/typography";

@custom-variant dark (&:where(.dark, .dark *));

@custom-variant supports-timeline-scroll {
  @supports (animation-timeline: scroll()) {
    @slot;
  }
}

@custom-variant data-open {
  &:where([data-state="open"]),
  &:where([data-open]:not([data-open="false"])) {
    @slot;
  }
}

@custom-variant data-closed {
  &:where([data-state="closed"]),
  &:where([data-closed]:not([data-closed="false"])) {
    @slot;
  }
}

@custom-variant data-checked {
  &:where([data-state="checked"]),
  &:where([data-checked]:not([data-checked="false"])) {
    @slot;
  }
}

@custom-variant data-unchecked {
  &:where([data-state="unchecked"]),
  &:where([data-unchecked]:not([data-unchecked="false"])) {
    @slot;
  }
}

@custom-variant data-selected {
  &:where([data-selected="true"]) {
    @slot;
  }
}

@custom-variant data-disabled {
  &:where([data-disabled="true"]),
  &:where([data-disabled]:not([data-disabled="false"])) {
    @slot;
  }
}

@custom-variant data-active {
  &:where([data-state="active"]),
  &:where([data-active]:not([data-active="false"])) {
    @slot;
  }
}

@custom-variant data-horizontal {
  &:where([data-orientation="horizontal"]) {
    @slot;
  }
}

@custom-variant data-vertical {
  &:where([data-orientation="vertical"]) {
    @slot;
  }
}

@custom-variant retina {
  @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 2x) {
    @slot;
  }
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-accent: var(--accent);
  --color-accent-muted: var(--accent-muted);
  --color-accent-foreground: var(--accent-foreground);
  --color-border: var(--border);
  --color-line: var(--line);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-info: var(--info);
  --color-success: var(--success);
  --color-destructive: var(--destructive);
  --color-link: var(--link);
  --color-surface: var(--surface);
  --color-surface-foreground: var(--surface-foreground);
  --color-code: var(--code);
  --color-code-foreground: var(--code-foreground);
  --color-code-number: var(--code-number);
  --color-code-highlight: var(--code-highlight);
  --color-selection: var(--selection);
  --color-selection-foreground: var(--selection-foreground);

  --font-sans: var(--font-sans);
  --font-mono: var(--font-mono);
  --font-serif: var(--font-serif);
  --font-heading: var(--font-sans);

  --default-mono-font-feature-settings: "ss11" 1, "zero" 1, "tnum" 1;

  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);

  --color-chart-label: var(--chart-label);
  --color-chart-ring-background: var(--chart-ring-background);
  --color-chart-marker-foreground: var(--chart-marker-foreground);
  --color-chart-marker-border: var(--chart-marker-border);
  --color-chart-marker-background: var(--chart-marker-background);
  --color-chart-tooltip-muted: var(--chart-tooltip-muted);
  --color-chart-tooltip-foreground: var(--chart-tooltip-foreground);
  --color-chart-tooltip-background: var(--chart-tooltip-background);
  --color-chart-grid: var(--chart-grid);
  --color-chart-crosshair: var(--chart-crosshair);
  --chart-line-secondary: var(--chart-line-secondary);
  --chart-line-primary: var(--chart-line-primary);
  --color-chart-foreground-muted: var(--chart-foreground-muted);
  --color-chart-foreground: var(--chart-foreground);
  --color-chart-background: var(--chart-background);
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);

  --animate-spin-ccw: spin-ccw
    var(--tw-animation-duration, var(--tw-duration, 6s)) linear infinite;

  @keyframes spin-ccw {
    to {
      rotate: -360deg;
    }
  }
}

@utility link {
  @apply decoration-1 underline-offset-3 hover:underline;
}

@utility link-underline {
  @apply underline decoration-current/30 decoration-1 underline-offset-3 transition-colors hover:decoration-current;
}

@utility screen-line-top {
  @apply relative;
  &:before {
    content: "";
    @apply bg-line absolute top-0 left-[-100vw] -z-1 h-px w-[200vw];
  }
}

@utility screen-line-bottom {
  @apply relative;
  &:after {
    content: "";
    @apply bg-line absolute bottom-0 left-[-100vw] -z-1 h-px w-[200vw];
  }
}

@utility screen-dashed-line-top {
  @apply screen-line-top;
  &:before {
    content: "";
    @apply bg-inherit bg-[linear-gradient(to_right,var(--line)_4px,transparent_2px)] bg-size-[6px_1px] bg-repeat-x;
  }
}

@utility screen-dashed-line-bottom {
  @apply screen-line-bottom;
  &:after {
    content: "";
    @apply bg-inherit bg-[linear-gradient(to_right,var(--line)_4px,transparent_2px)] bg-size-[6px_1px] bg-repeat-x;
  }
}

@utility screen-line-top-none {
  @apply before:content-none;
}

@utility screen-line-bottom-none {
  @apply after:content-none;
}

@utility diagonal-stripes {
  @apply [--pattern-foreground:var(--color-line)]/56;
  @apply bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px];
}

@utility stripe-divider {
  @apply relative h-8;
  &:before {
    content: "";
    @apply diagonal-stripes absolute left-[-100vw] -z-1 h-full w-[200vw];
  }
}

@utility step {
  counter-increment: step;
  @apply max-md:pl-10;

  &:before {
    content: counter(step);
    @apply bg-muted text-foreground absolute inline-flex size-6 items-center justify-center rounded-lg text-center indent-0 text-[0.8125rem]/6 font-normal max-md:left-0 md:-ml-10;
  }
}

@utility prose-rehman {
  @apply prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-pretty md:prose-headings:text-balance prose-h2:text-xl prose-h3:text-lg;
  @apply prose-a:font-normal prose-a:wrap-break-word prose-a:text-foreground prose-a:link-underline;
  @apply prose-code:rounded-md prose-code:border prose-code:bg-muted/50 prose-code:px-1 prose-code:py-px prose-code:text-sm prose-code:font-normal prose-code:before:content-none prose-code:after:content-none retina:prose-code:border-[0.5px];
  @apply prose-strong:font-medium;
  @apply prose-hr:border-line;
  @apply prose-blockquote:border-l prose-blockquote:border-line prose-blockquote:font-normal prose-blockquote:text-muted-foreground prose-blockquote:not-italic prose-blockquote:[&_p:first-of-type]:before:content-none prose-blockquote:[&_p:last-of-type]:after:content-none;
  @apply prose-ul:marker:text-xs/none;
}

@utility code-inline {
  @apply bg-muted/50 retina:border-[0.5px] rounded-md border px-1 py-px font-mono text-sm font-normal whitespace-pre-wrap in-data-table-nowrap:whitespace-nowrap;
}

@utility prose-no-margin {
  & > :first-child {
    @apply mt-0;
  }

  & > :last-child {
    @apply mb-0;
  }

  :where(p):not(:where([class~="not-prose"], [class~="not-prose"] *)),
  :where([data-rehype-pretty-code-figure]) {
    @apply mt-3 mb-3;
  }
}

@utility extend-touch-target {
  @media (pointer: coarse) {
    @apply relative touch-manipulation after:absolute after:-inset-2;
  }
}

@utility no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

:root {
  /* white */
  --background: oklch(1 0 0);

  /* zinc-950 */
  --foreground: oklch(0.141 0.005 285.823);

  /* zinc-950 */
  --primary: oklch(0.141 0.005 285.823);

  /* zinc-50 */
  --primary-foreground: oklch(0.985 0 0);

  /* zinc-100 */
  --secondary: oklch(0.967 0.001 286.375);

  /* zinc-950 */
  --secondary-foreground: oklch(0.141 0.005 285.823);

  /* zinc-100 */
  --muted: oklch(0.967 0.001 286.375);

  /* zinc-500 */
  --muted-foreground: oklch(0.552 0.016 285.938);

  /* white */
  --card: oklch(1 0 0);

  /* zinc-950 */
  --card-foreground: oklch(0.141 0.005 285.823);

  /* white */
  --popover: oklch(1 0 0);

  /* zinc-950 */
  --popover-foreground: oklch(0.141 0.005 285.823);

  /* zinc-100 */
  --accent: oklch(0.967 0.001 286.375);

  --accent-muted: color-mix(in oklab, var(--accent) 50%, transparent);

  /* zinc-900 */
  --accent-foreground: oklch(0.21 0.006 285.885);

  /* zinc-200 */
  --border: oklch(0.92 0.004 286.32);

  /* color-mix */
  --line: color-mix(in oklab, var(--border) 64%, var(--background));

  /* zinc-200 */
  --input: oklch(0.92 0.004 286.32);

  /* zinc-400 */
  --ring: oklch(0.705 0.015 286.067);

  --info: oklch(0.67 0.17 244.98);

  /* green-500 */
  --success: oklch(0.723 0.219 149.579);

  /* red-600 */
  --destructive: oklch(0.577 0.245 27.325);

  /* blue-700 */
  --link: oklch(0.488 0.243 264.376);

  /* zinc-50 */
  --surface: oklch(0.985 0 0);

  /* zinc-950 */
  --surface-foreground: oklch(0.141 0.005 285.823);

  --code: var(--background);
  --code-foreground: var(--foreground);
  --code-number: oklch(0.24 0.01 0 / 0.3);
  --code-highlight: oklch(0.49 0.18 257.61 / 0.06);

  /* zinc-950 */
  --selection: oklch(0.141 0.005 285.823);

  /* zinc-50 */
  --selection-foreground: oklch(0.985 0 0);

  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.141 0.005 285.823);
  --sidebar-primary: oklch(0.21 0.006 285.885);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.967 0.001 286.375);
  --sidebar-accent-foreground: oklch(0.21 0.006 285.885);
  --sidebar-border: oklch(0.92 0.004 286.32);
  --sidebar-ring: oklch(0.705 0.015 286.067);

  --expo-out: linear(
    0 0%,
    0.1684 2.66%,
    0.3165 5.49%,
    0.446 8.52%,
    0.5581 11.78%,
    0.6535 15.29%,
    0.7341 19.11%,
    0.8011 23.3%,
    0.8557 27.93%,
    0.8962 32.68%,
    0.9283 38.01%,
    0.9529 44.08%,
    0.9711 51.14%,
    0.9833 59.06%,
    0.9915 68.74%,
    1 100%
  );

  --chart-1: oklch(0.32 0 none);
  --chart-2: oklch(0.41 0 none);
  --chart-3: oklch(0.54 0 none);
  --chart-4: oklch(0.71 0 none);
  --chart-5: oklch(0.89 0 none);
  --chart-background: oklch(1 0 0);
  --chart-foreground: oklch(0.141 0.005 285.823);
  --chart-foreground-muted: oklch(0.552 0.016 285.938);
  --chart-line-primary: var(--chart-1);
  --chart-line-secondary: var(--chart-2);
  --chart-crosshair: oklch(0.705 0.015 286.067);
  --chart-grid: color-mix(in oklab, var(--border) 64%, var(--background));
  --chart-tooltip-background: oklch(1 0 0);
  --chart-tooltip-foreground: oklch(0.141 0.005 285.823);
  --chart-tooltip-muted: oklch(0.552 0.016 285.938);
  --chart-marker-background: oklch(0.97 0.005 260);
  --chart-marker-border: oklch(0.85 0.01 260);
  --chart-marker-foreground: oklch(0.3 0.01 260);
  --chart-ring-background: oklch(0.9 0.005 260 / 0.25);
  --chart-label: oklch(0.45 0.01 260);

  /* Layout */
  --header-height: --spacing(14);
  --fade-bottom-height: --spacing(24);
}

.dark {
  /* zinc-950 */
  --background: oklch(0.141 0.005 285.823);

  /* zinc-50 */
  --foreground: oklch(0.985 0 0);

  /* zinc-50 */
  --primary: oklch(0.985 0 0);

  /* zinc-950 */
  --primary-foreground: oklch(0.141 0.005 285.823);

  /* zinc-800 */
  --secondary: oklch(0.274 0.006 286.033);

  /* zinc-50 */
  --secondary-foreground: oklch(0.985 0 0);

  /* zinc-800 */
  --muted: oklch(0.274 0.006 286.033);

  /* zinc-400 */
  --muted-foreground: oklch(0.705 0.015 286.067);

  /* zinc-900 */
  --card: oklch(0.21 0.006 285.885);

  /* zinc-50 */
  --card-foreground: oklch(0.985 0 0);

  /* zinc-900 */
  --popover: oklch(0.21 0.006 285.885);

  /* zinc-50 */
  --popover-foreground: oklch(0.985 0 0);

  /* zinc-800 */
  --accent: oklch(0.274 0.006 286.033);

  --accent-muted: color-mix(in oklab, var(--accent) 20%, transparent);

  /* zinc-50 */
  --accent-foreground: oklch(0.985 0 0);

  /* zinc-800 */
  --border: oklch(0.274 0.006 286.033);

  /* --line: color-mix(in oklab, var(--border) 64%, var(--background)); */

  --input: lab(100% 0 0 / 0.15);

  /* zinc-500 */
  --ring: oklch(0.552 0.016 285.938);

  /* green-500 */
  --success: oklch(0.723 0.219 149.579);

  /* red-700 */
  --destructive: oklch(0.505 0.213 27.518);

  /* blue-500 */
  --link: oklch(0.623 0.214 259.815);

  /* zinc-900 */
  --surface: oklch(0.21 0.006 285.885);

  /* zinc-50 */
  --surface-foreground: oklch(0.985 0 0);

  --code: var(--background);
  --code-foreground: var(--foreground);
  --code-number: oklch(0.43 0 0);
  --code-highlight: oklch(0.71 0.24 42.36 / 0.06);

  /* zinc-50 */
  --selection: oklch(0.985 0 0);

  /* zinc-950 */
  --selection-foreground: oklch(0.141 0.005 285.823);

  --sidebar: oklch(0.21 0.006 285.885);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.274 0.006 286.033);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.552 0.016 285.938);

  --chart-1: oklch(1 0 none);
  --chart-2: oklch(0.73 0 none);
  --chart-3: oklch(0.51 0 none);
  --chart-4: oklch(0.39 0 none);
  --chart-5: oklch(0.32 0 none);
  --chart-background: oklch(0.141 0.005 285.823);
  --chart-foreground: oklch(0.985 0 0);
  --chart-foreground-muted: oklch(0.705 0.015 286.067);
  --chart-crosshair: oklch(0.442 0.017 285.786);
  --chart-tooltip-background: oklch(0.21 0.006 285.885);
  --chart-tooltip-foreground: oklch(0.985 0 0);
  --chart-tooltip-muted: oklch(0.705 0.015 286.067);
  --chart-marker-background: oklch(0.25 0.01 260);
  --chart-marker-border: oklch(0.4 0.01 260);
  --chart-marker-foreground: oklch(0.9 0 0);
  --chart-ring-background: oklch(0.35 0.01 260 / 0.25);
  --chart-label: oklch(0.75 0.01 260);
}

@layer base {
  *,
  ::after,
  ::before,
  ::backdrop,
  ::file-selector-button {
    @apply border-border outline-ring/50;
  }

  ::selection {
    @apply bg-selection text-selection-foreground;
  }

  body {
    @apply bg-background text-foreground antialiased;
    font-synthesis-weight: none;
    text-rendering: optimizeLegibility;
  }

  /* Custom scrollbar styling. Thanks @shadcn-ui */
  ::-webkit-scrollbar {
    width: 5px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    background: var(--border);
    border-radius: 5px;
  }
  * {
    scrollbar-width: thin;
    scrollbar-color: var(--border) transparent;
  }

  [id] {
    @apply scroll-mt-18;
  }
}

@layer components {
  [data-rehype-pretty-code-figure] {
    @apply bg-surface text-surface-foreground inset-ring-border/64 relative my-[1.25em] rounded-xl p-1 inset-ring-1;
    @apply has-data-rehype-pretty-code-title:pt-0;
    @apply has-data-[slot=code-block-command]:pt-0;

    pre {
      @apply no-scrollbar overflow-x-auto overscroll-x-contain py-4 outline-none;
    }

    code {
      @apply min-w-full font-mono text-sm;
    }

    [data-line] {
      @apply pr-(--code-padding-right,0) pl-4;
    }
  }

  [data-line] span {
    @apply text-(--shiki-light) dark:text-(--shiki-dark);
  }

  [data-rehype-pretty-code-title] {
    @apply text-muted-foreground [&_svg]:text-muted-foreground flex items-center gap-3 py-2.5 pr-8.5 pl-3 font-mono text-sm [&_svg]:size-4 [&_svg]:shrink-0;
  }

  [data-line-numbers] {
    counter-reset: line;
  }

  [data-line-numbers] [data-line] {
    @apply pl-0;
  }

  [data-line-numbers] [data-line]::before {
    counter-increment: line;
    content: counter(line);
    @apply bg-code text-code-number sticky left-0 z-1 inline-block w-16 pe-6 text-right text-sm;
  }

  [data-highlighted-line] {
    @apply after:bg-code-highlight relative after:pointer-events-none after:absolute after:inset-0 after:z-2;
  }

  [data-highlighted-chars] {
    @apply before:bg-code-highlight relative bg-transparent before:pointer-events-none before:absolute before:inset-0 before:rounded-sm;
  }

  [data-fade-overlay] {
    @apply pointer-events-none absolute top-0 right-0 z-1 rounded-tr-lg;

    --fade-linear-gradient: linear-gradient(
      to right,
      transparent 0,
      color-mix(in oklab, var(--fade-color, var(--background)) 20%, transparent)
        10px,
      color-mix(in oklab, var(--fade-color, var(--background)) 50%, transparent)
        25px,
      color-mix(in oklab, var(--fade-color, var(--background)) 80%, transparent)
        35px,
      var(--fade-color, var(--background)) 45px
    );

    --fade-radial-gradient: radial-gradient(
      ellipse at top right,
      var(--fade-color, var(--background)) 30%,
      color-mix(in oklab, var(--fade-color, var(--background)) 80%, transparent)
        40%,
      color-mix(in oklab, var(--fade-color, var(--background)) 50%, transparent)
        50%,
      color-mix(in oklab, var(--fade-color, var(--background)) 20%, transparent)
        60%,
      transparent 70%
    );

    width: var(--fade-width, 5rem);
    height: var(--fade-height, 2.25rem);
    background: var(--fade-background, var(--fade-linear-gradient));
  }

  .duck-follower {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 50;

    pointer-events: none;
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;

    will-change: transform;
    transition: none;
  }

  .twemoji {
    display: inline-block;
    height: 1em;
    width: 1em;
    margin: 0 0.05em 0 0.1em;
    vertical-align: -0.1em;
  }

  .activity-mosaic-cell {
    @apply data-[level=0]:fill-muted-foreground/10;
    @apply data-[level=1]:fill-muted-foreground/20;
    @apply data-[level=2]:fill-muted-foreground/40;
    @apply data-[level=3]:fill-muted-foreground/60;
    @apply data-[level=4]:fill-muted-foreground/80;
  }
}
```

---

## For Prettier Formatting Check

```bash
npm run pretty-check
```

## For Prettier Formatting

```bash
npm run pretty-fix
```

## For Type Checking

```bash
npm run typecheck
```

## For Linting

```bash
npm run lint
```

## Husky Command

```bash
npm run prepare
```
