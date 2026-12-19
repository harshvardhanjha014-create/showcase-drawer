import { ArrowUpRight } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { NavigationMenuProvider } from "@/components/layout/NavigationMenuContext";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { ProductPillars } from "@/components/sections/ProductPillars";
import { VinylShowcase } from "@/components/sections/VinylShowcase";
import { profile } from "@/data/profile";
import { ClickSparks } from "@/components/ui/ClickSparks";

export default function HomePage() {
  return (
    <NavigationMenuProvider>
      <div className="app-shell">
        <ClickSparks />
        <Sidebar />
        <main className="main-panel relative z-10">
          <Topbar />
          <div className="page-content">
            <HeroBanner />
            <ProductPillars />
            <VinylShowcase />
            <footer className="page-footer" id="contact">
              <div><span className="footer-kicker">GOT A GOOD ONE?</span><h2>Let&apos;s make something useful.</h2></div>
              <a className="button-primary" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={16} /></a>
              <span className="footer-signoff">DESIGNED & BUILT WITH INTENTION · {new Date().getFullYear()}</span>
            </footer>
          </div>
        </main>
      </div>
    </NavigationMenuProvider>
  );
}
