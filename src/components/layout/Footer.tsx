
import { Recycle, Mail, Github, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Recycle className="text-primary-foreground w-5 h-5" />
              </div>
              <span className="text-2xl font-headline font-bold tracking-tight">Volt<span className="text-primary">Loop</span></span>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              Accelerating the global transition to sustainable energy by repurposing retired EV batteries for home, grid, and industrial storage.
            </p>
          </div>
          <div>
            <h4 className="font-headline font-bold mb-6">Marketplace</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Browse Cells</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sell Your Battery</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Volume Pricing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Success Stories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-bold mb-6">Connect</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">Join our newsletter for circular economy updates.</p>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground uppercase tracking-widest font-semibold">
          <p>© 2024 VoltLoop Engineering. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
