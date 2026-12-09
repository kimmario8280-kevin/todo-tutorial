import Link from "next/link"
import { BookOpenIcon } from "lucide-react"

import { TodoApp } from "@/components/todo-app"

export default function Page() {
  return (
    <main className="relative min-h-svh w-full overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-6 px-4 pt-12 pb-16 sm:pt-20">
        <header className="flex items-end justify-between gap-4 px-1">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-primary">오늘도 한 걸음씩</p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              할 일
            </h1>
          </div>
          <Link
            href="/guide"
            className="inline-flex items-center gap-1.5 rounded-full border bg-background/70 px-3 py-1.5 text-sm text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
          >
            <BookOpenIcon className="size-4" aria-hidden />
            사용법
          </Link>
        </header>
        <TodoApp />
      </div>
    </main>
  )
}
