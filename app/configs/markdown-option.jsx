export const options = {
  h1: {
    component: ({ children, ...props }) => (
      <h1
        className="mt-8 mb-4 text-xl font-bold tracking-tight text-zinc-900"
        {...props}
      >
        {children}
      </h1>
    ),
  },

  h2: {
    component: ({ children, ...props }) => (
      <h2 className="mt-8 mb-3 text-3xl font-semibold text-zinc-900" {...props}>
        {children}
      </h2>
    ),
  },

  h3: {
    component: ({ children, ...props }) => (
      <h3 className="mt-6 mb-3 text-2xl font-bold text-zinc-900" {...props}>
        {children}
      </h3>
    ),
  },

  p: {
    component: ({ children, ...props }) => (
      <p className="leading-7 text-zinc-700" {...props}>
        {children}
      </p>
    ),
  },

  ul: {
    component: ({ children, ...props }) => (
      <ul className="list-disc space-y-2 pl-6 !text-red-500" {...props}>
        {children}
      </ul>
    ),
  },

  ol: {
    component: ({ children, ...props }) => (
      <ol className="list-decimal space-y-2 pl-6" {...props}>
        {children}
      </ol>
    ),
  },

  blockquote: {
    component: ({ children, ...props }) => (
      <blockquote
        className="border-l-4 border-zinc-300 pl-4 text-zinc-600 italic"
        {...props}
      >
        {children}
      </blockquote>
    ),
  },


  tbody: {
    props: {
      className:
        "text-red-500",
    },
  },
}
