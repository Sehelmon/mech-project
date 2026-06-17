
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { Paradox } from "@/components/sections/Paradox"
import { LifecycleComparison } from "@/components/sections/LifecycleComparison"
import { ExpandingEcosystem } from "@/components/sections/ExpandingEcosystem"
import { Marketplace } from "@/components/sections/Marketplace"
import { Pillars } from "@/components/sections/Pillars"
import { Technology } from "@/components/sections/Technology"
import { MatchingLogic } from "@/components/sections/MatchingLogic"
import { CostAnalysis } from "@/components/sections/CostAnalysis"
import { AIDiagnostics } from "@/components/sections/AIDiagnostics"
import { Roadmap } from "@/components/sections/Roadmap"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <div id="paradox">
          <Paradox />
        </div>
        <LifecycleComparison />
        <ExpandingEcosystem />
        <div id="marketplace">
          <Marketplace />
        </div>
        <Pillars />
        <Technology />
        <MatchingLogic />
        <CostAnalysis />
        <div id="diagnostics">
          <AIDiagnostics />
        </div>
        <div id="roadmap">
          <Roadmap />
        </div>
      </main>
      <Footer />
    </div>
  );
}
