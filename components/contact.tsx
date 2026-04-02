"use client"

import { useState, type FormEvent } from "react"
import { cn } from "@/lib/utils"

declare global {
  interface Window {
    turnstile?: {
      execute: (container: string | HTMLElement) => void
      getResponse: (container?: string | HTMLElement) => string | undefined
      reset: (container?: string | HTMLElement) => void
    }
  }
}

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "pending" | "success" | "error"
  >("idle")

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("pending")

    const form = e.currentTarget
    const data = new FormData(form)
    const name = data.get("name") as string
    const email = data.get("email") as string
    const website = data.get("website") as string
    const message = data.get("message") as string

    try {
      // Execute invisible Turnstile challenge
      if (window.turnstile) {
        window.turnstile.execute("#turnstile-widget")
      }

      // Brief wait for Turnstile to complete
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const turnstileToken = window.turnstile?.getResponse() ?? ""

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, website, message, turnstileToken }),
      })

      if (res.ok) {
        setStatus("success")
        form.reset()
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    } finally {
      window.turnstile?.reset()
    }
  }

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16">
        {/* Left — copy */}
        <div>
          <p className="mb-3 font-mono text-sm tracking-wide text-muted">
            CONTACT
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-prose">
            Let&rsquo;s build something.
          </h2>
          <p className="mb-8 text-sm leading-relaxed text-muted">
            Need a web presence built and maintained, or want to talk about a
            software project? Reach out. I&rsquo;ll respond within one business
            day.
          </p>
          <div className="space-y-2 text-sm text-muted">
            <p>
              <span className="font-mono text-faint">email</span>
              &nbsp;&nbsp;&nbsp;
              <a
                href="mailto:foxxdev.collab@gmail.com"
                className="text-accent transition-colors hover:text-accent-lt"
              >
                foxxdev.collab@gmail.com
              </a>
            </p>
            <p>
              <span className="font-mono text-faint">location</span>
              &nbsp;Colorado Springs, CO
            </p>
          </div>
        </div>

        {/* Right — form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-1 block text-sm font-medium text-prose"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-prose placeholder:text-faint focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-medium text-prose"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-prose placeholder:text-faint focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="website"
                className="mb-1 block text-sm font-medium text-prose"
              >
                Website URL
              </label>
              <input
                id="website"
                name="website"
                type="url"
                placeholder="Leave blank if you don't have one"
                className="w-full rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-prose placeholder:text-faint focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-medium text-prose"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Tell me about your project..."
                className="w-full resize-none rounded-md border border-border bg-bg2 px-3 py-2 text-sm text-prose placeholder:text-faint focus:border-accent focus:outline-none"
              />
            </div>

            {/* Invisible Turnstile widget */}
            <div
              id="turnstile-widget"
              className="cf-turnstile"
              data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
              data-size="invisible"
            />

            <button
              type="submit"
              disabled={status === "pending"}
              className={cn(
                "w-full rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent-lt disabled:opacity-50",
              )}
            >
              {status === "pending" ? "Sending..." : "Send Message \u2192"}
            </button>

            {status === "success" && (
              <p className="text-sm text-green">
                Got it — I&rsquo;ll be in touch within one business day.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-400">
                Something went wrong. Email me at{" "}
                <a
                  href="mailto:foxxdev.collab@gmail.com"
                  className="underline"
                >
                  foxxdev.collab@gmail.com
                </a>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
