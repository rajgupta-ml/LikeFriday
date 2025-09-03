"use client"

import Link from "next/link"
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Action = {
  href: string
  label: string
}

export type ResultStateProps = {
  status: "success" | "error"
  title: string
  description?: string
  primary?: Action
  secondary?: Action
  className?: string
}

export function ResultState({ status, title, description, primary, secondary, className }: ResultStateProps) {
  const isSuccess = status === "success"
  const Icon = isSuccess ? CheckCircle2 : XCircle
  const iconColor = isSuccess ? "text-primary" : "text-destructive"

  return (
    <main className={cn("min-h-screen bg-background text-foreground", className)}>
      <section className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full rounded-lg border bg-card p-8 shadow-sm" role="status" aria-live="polite">
          <div className="flex items-center gap-3">
            <Icon aria-hidden className={cn("h-6 w-6", iconColor)} />
            <h1 className="text-pretty text-xl font-semibold">{title}</h1>
          </div>

          {description ? <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{description}</p> : null}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {primary ? (
              <Button asChild>
                <Link href={primary.href}>
                  {primary.label}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                </Link>
              </Button>
            ) : null}

            {secondary ? (
              <Button asChild variant="outline">
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  )
}
