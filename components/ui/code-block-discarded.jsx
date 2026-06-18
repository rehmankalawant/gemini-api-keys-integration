// "use client"

// import { lazy, Suspense, useState } from "react"
// import { Copy, Check } from "lucide-react"
// import { Button } from "./button"
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipTrigger,
// } from "@/components/ui/tooltip"

// // Lazy-load the light build + only needed languages
// const SyntaxHighlighter = lazy(async () => {
//   const { PrismLight } = await import("react-syntax-highlighter")
//   const { default: darcula } = await import(
//     "react-syntax-highlighter/dist/esm/styles/prism/darcula"
//   )

//   const javascript = (await import(
//     "react-syntax-highlighter/dist/esm/languages/prism/javascript"
//   )).default
//   const typescript = (await import(
//     "react-syntax-highlighter/dist/esm/languages/prism/typescript"
//   )).default
//   const python = (await import(
//     "react-syntax-highlighter/dist/esm/languages/prism/python"
//   )).default
//   const bash = (await import(
//     "react-syntax-highlighter/dist/esm/languages/prism/bash"
//   )).default

//   PrismLight.registerLanguage("javascript", javascript)
//   PrismLight.registerLanguage("typescript", typescript)
//   PrismLight.registerLanguage("python", python)
//   PrismLight.registerLanguage("bash", bash)

//   // Return a wrapper so you can pass `style` normally
//   return {
//     default: function LazyHighlighter(props) {
//       return <PrismLight {...props} style={darcula} />
//     },
//   }
// })

// function CodeFallback() {
//   return (
//     <pre className="p-4 text-sm">
//       <code>Generating code . . .</code>
//     </pre>
//   )
// }

// export default function CodeBlock({ language, code }) {
//   const [copied, setCopied] = useState(false)
//   const [copiedText, setCopiedText] = useState("Copy")

//   const handleCopy = async () => {
//     try {
//       await navigator.clipboard.writeText(code)
//       setCopied(true)
//       setCopiedText("Copied")

//       setTimeout(() => {
//         setCopied(false)
//         setCopiedText("Copy")
//       }, 2000)
//     } catch (error) {
//       console.error("Failed to copy:", error)
//     }
//   }

//   return (
//     <div className="m-2 overflow-hidden rounded-md border ...">
//       {/* header unchanged */}

//       <Suspense fallback={<CodeFallback />}>
//         <SyntaxHighlighter
//           language={language}
//           customStyle={{
//             background: "transparent",
//             margin: 0,
//             padding: "1rem",
//           }}
//           codeTagProps={{ style: { background: "transparent" } }}
//           PreTag="div"
//         >
//           {code}
//         </SyntaxHighlighter>
//       </Suspense>
//     </div>
//   )
// }
