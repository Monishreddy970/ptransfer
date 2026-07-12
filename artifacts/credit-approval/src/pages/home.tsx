import { Link } from "wouter";
import { Button, buttonVariants } from "@/components/ui/button";
import { Shield, Zap, TrendingUp, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative px-6 pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                Bank-Grade Approval Engine
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-foreground">
                Know where you stand <br className="hidden md:block" />
                <span className="text-primary">before you apply.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                Check your credit card approval odds instantly. No credit checks, no impact on your score—just precise, actionable insights powered by real financial models.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link 
                  href="/predict" 
                  className={buttonVariants({ 
                    size: "lg", 
                    className: "w-full sm:w-auto text-lg h-14 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all" 
                  })}
                >
                  Evaluate My Profile
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Link>
                <p className="text-sm text-muted-foreground sm:hidden mt-2">100% Free & Secure</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Value Props Section */}
        <section className="py-24 bg-card">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Zero Impact on Score</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our evaluation uses your self-reported profile. There is no hard or soft pull on your credit report.
                </p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">Instant Precision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Get a decision in milliseconds. We evaluate 14 critical factors to give you a bank-grade approval prediction.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold">Actionable Insights</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Understand exactly why you would be approved or declined, with clear reasons based on your risk profile.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="py-8 border-t border-border text-center text-muted-foreground text-sm">
        <p>© {new Date().getFullYear()} CreditCardPrediction. Not an actual bank.</p>
      </footer>
    </div>
  );
}
