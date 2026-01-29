export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8 font-sans">
      <main className="flex flex-col items-center gap-8 text-center">
        <h1 className="text-4xl font-bold">Welcome to Next.js</h1>
        <p className="text-lg text-foreground/70">
          Get started by editing <code className="rounded bg-foreground/10 px-2 py-1 font-mono">app/page.tsx</code>
        </p>
        <div className="flex gap-4">
          <a
            className="rounded-full bg-foreground px-6 py-3 text-background transition-opacity hover:opacity-80"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the docs
          </a>
          <a
            className="rounded-full border border-foreground/20 px-6 py-3 transition-colors hover:bg-foreground/5"
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
          >
            Deploy now
          </a>
        </div>
      </main>
    </div>
  )
}
