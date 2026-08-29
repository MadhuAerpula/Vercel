import { Button } from "./components/ui/button"
import { Calendar } from "./components/ui/calendar"
import React from "react"
function App() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return (
    <div className="p-10 flex flex-col items-center justify gap-3">
      <h1 className="text-3xl font-bold p-10 border-2">Welcome to Auth App</h1>
      <div className="flex flex-wrap items-center gap-2 md:flex-row">
        <Button >Button</Button>
        <Button variant="destructive">Button</Button>
      </div>
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-lg border"
      />
    </div>
  )
}

export default App
