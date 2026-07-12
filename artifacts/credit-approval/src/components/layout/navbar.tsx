import { Link } from "wouter";
import { ShieldCheck } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-6">
        <Link href="/" className="flex items-center space-x-2">
          <ShieldCheck className="h-7 w-7 text-primary" />
          <span className="font-bold text-xl tracking-tight">CreditCardPrediction</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/predict" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Predictor
          </Link>
        </nav>
      </div>
    </header>
  );
}
