"use client"

import Markdown from "markdown-to-jsx"
import CodeBlock from "@/components/ui/code-block"
import React from "react"

export const mockResponse = `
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

`

export default function Page() {
  return (
    <>
      <div className="prose prose-headings:font-semibold prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-code:text-pink-600 prose-pre:bg-transparent prose-pre:px-6 prose-li:text-foreground max-w-none">
        <Markdown
          className="w-full"
          options={{
            overrides: {
              code: {
                component: ({ className, children }) => {
                  const match = /language-(\w+)/.exec(className || "")

                  // Inline code
                  if (!match) {
                    return <code className="">{children}</code>
                  }

                  // Code block
                  return (
                    <CodeBlock
                      language={match[1]}
                      code={String(children).replace(/\n$/, "")}
                    />
                  )
                },
              },
            },
          }}
        >
          {mockResponse}
        </Markdown>
      </div>
    </>
  )
}
