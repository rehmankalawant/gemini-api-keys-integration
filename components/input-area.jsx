import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const InputArea = ({ search, loading, setSearch, fetchAPI }) => {
  return (
    <>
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
    </>
  )
}

export default InputArea
