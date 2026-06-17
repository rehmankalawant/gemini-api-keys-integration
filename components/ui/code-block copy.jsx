import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { Copy, Check } from "lucide-react"
import { useState } from "react"
import { darcula } from "react-syntax-highlighter/dist/esm/styles/prism"
import { Button } from "./button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"


export default function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false)
  const [copiedText, setCopiedText] = useState("Copy")

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setCopiedText("Copied")

      setTimeout(() => {
        setCopied(false)
        setCopiedText("Copy")
      }, 2000)
    } catch (error) {
      console.error("Failed to copy:", error)
    }
  }

  return (
    <div className="m-2 overflow-hidden rounded-md border border-foreground/40 bg-background dark:bg-background/10">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-300 bg-background px-3 py-2 dark:bg-foreground/10">
        <span className="text-sm font-medium text-foreground capitalize">
          {language}
        </span>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check size={16} />
                </>
              ) : (
                <>
                  <Copy size={16} />
                </>
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{copiedText}</p>
          </TooltipContent>
        </Tooltip>
      </div>

      {/* Code */}
      <SyntaxHighlighter
        language={language}
        style={darcula}
        customStyle={{
          background: "transparent",
          margin: 0,
          padding: "1rem",
        }}
        codeTagProps={{
          style: {
            background: "transparent",
          },
        }}
        PreTag="div"
      >
        {code}
      </SyntaxHighlighter>
    </div>
  )
}
