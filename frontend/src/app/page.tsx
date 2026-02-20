import { TattooGenerator } from "@/components/TattooGenerator"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-4 md:p-8 lg:p-12 font-sans selection:bg-white/20">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <header className="flex flex-col items-center text-center space-y-4 py-8">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
            Ink Your Legacy
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Create custom tattoo designs instantly. Type your text, pick your vibe, and get inked.
          </p>
        </header>

        {/* App Container */}
        <TattooGenerator />

        {/* Footer */}
        <footer className="text-center text-sm text-muted-foreground py-12">
          <p>© {new Date().getFullYear()} Tattoo Generator. Design responsibly.</p>
        </footer>
      </div>
    </main>
  )
}
