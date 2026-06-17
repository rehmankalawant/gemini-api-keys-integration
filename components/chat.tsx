import React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

function Main({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="main"
      className={cn(
        "screen-line-top screen-line-bottom border-x border-line text-foreground",
        className
      )}
      {...props}
    />
  )
}

function ChatText({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="chat-text"
      className={cn("group/chat-text tracking-tight", className)}
      {...props}
    />
  )
}

function MessageBubble({
  children,
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="message-bubble"
      className={cn("group/message-bubble tracking-tight", className)}
      {...props}
    >
      <div className="flex justify-end">
        <div className="rounded-3xl rounded-br-md bg-foreground px-4 py-2 text-background shadow-sm">
          {children}
        </div>
      </div>
    </Comp>
  )
}

function TextSup({ className, ...props }: React.ComponentProps<"sup">) {
  return (
    <sup
      className={cn(
        "top-[-0.75em] ml-1 text-sm font-medium tracking-normal text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function ChatDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-description"
      className={cn(
        "py-4 text-base text-balance text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function ChatContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="chat-body" className={cn("p-6", className)} {...props} />
  )
}

export {
  Main,
  ChatContent,
  ChatDescription,
  MessageBubble,
  ChatText,
  TextSup,
}
