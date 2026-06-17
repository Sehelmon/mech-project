
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Recycle } from "lucide-react"

export function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Recycle className="text-primary-foreground w-5 h-5" />
          </div>
          <span className="text-2xl font-headline font-bold tracking-tight">Volt<span className="text-primary">Loop</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="#paradox" className="hover:text-primary transition-colors">80% Paradox</Link>
          <Link href="#marketplace" className="hover:text-primary transition-colors">Marketplace</Link>
          <Link href="#diagnostics" className="hover:text-primary transition-colors">AI Diagnostics</Link>
          <Link href="#roadmap" className="hover:text-primary transition-colors">Roadmap</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:flex">Log In</Button>
          <Button size="sm" className="px-5">Get Started</Button>
        </div>
      </div>
    </header>
  )
}
