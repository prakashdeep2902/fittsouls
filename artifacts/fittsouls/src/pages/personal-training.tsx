import { motion } from "framer-motion";
import { Instagram, Facebook, Mail, ArrowRight, Zap, Target, Activity } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function PersonalTraining() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-background">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-card/30 z-0" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-4 leading-none">
                  Train With <br />
                  <span className="text-primary">Purpose</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg font-medium">
                  Stop exercising. Start moving. Build a resilient body capable of conquering any physical challenge with personalized coaching from Akash.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="h-14 px-8 font-black uppercase tracking-wider italic text-lg rounded-none">
                  <a href="#contact">
                    Book Consultation <ArrowRight className="ml-2 w-5 h-5" />
                  </a>
                </Button>
              </div>

              <div className="pt-8 border-t border-border flex gap-8">
                <div>
                  <p className="text-3xl font-black italic">5+</p>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Years Exp.</p>
                </div>
                <div>
                  <p className="text-3xl font-black italic">30K</p>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Followers</p>
                </div>
                <div>
                  <p className="text-3xl font-black italic">100%</p>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Results</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <div className="relative aspect-[3/4] max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
                <img 
                  src="/trainer-bio.png" 
                  alt="Akash - Fittsouls Trainer" 
                  className="w-full h-full object-cover border-4 border-card shadow-2xl"
                />
                <div className="absolute bottom-6 left-6 right-6 z-20 bg-background/90 backdrop-blur border border-border p-4">
                  <h3 className="text-xl font-black uppercase italic tracking-wider">Akash</h3>
                  <p className="text-sm font-bold uppercase tracking-widest text-primary">Founder, Fittsouls</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-24 bg-card/20 border-y border-border relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-4">
              The <span className="text-primary">Program</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Not a cookie-cutter template. A fully customized protocol designed around your life, your goals, and your current capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-background border-border hover:border-primary/50 transition-colors rounded-none">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 flex items-center justify-center text-primary rounded-full mb-6">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold uppercase italic tracking-wider">Custom Protocol</h3>
                <p className="text-muted-foreground">
                  Periodized training plans adapted to your exact goals, whether it's hypertrophy, calisthenics skills, or functional strength.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-background border-border hover:border-primary/50 transition-colors rounded-none">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 flex items-center justify-center text-primary rounded-full mb-6">
                  <Activity className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold uppercase italic tracking-wider">Form Analysis</h3>
                <p className="text-muted-foreground">
                  Video breakdowns of your lifts and movements to ensure perfect execution, preventing injury and maximizing gains.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-background border-border hover:border-primary/50 transition-colors rounded-none">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 flex items-center justify-center text-primary rounded-full mb-6">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold uppercase italic tracking-wider">Direct Access</h3>
                <p className="text-muted-foreground">
                  1-on-1 communication via WhatsApp. Adjustments on the fly, mindset coaching, and accountability when you need it most.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-6">
            Let's <span className="text-primary">Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12">
            Ready to commit? Reach out directly to secure your spot. Spaces are highly limited to ensure quality coaching.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button asChild size="lg" className="h-16 px-8 text-lg font-bold rounded-none bg-[#25D366] hover:bg-[#25D366]/90 text-white">
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp className="mr-3 w-6 h-6" /> WhatsApp Me
              </a>
            </Button>
            
            <Button asChild size="lg" variant="outline" className="h-16 px-8 text-lg font-bold rounded-none border-2">
              <a href="https://instagram.com/akash.fittsouls" target="_blank" rel="noopener noreferrer">
                <Instagram className="mr-3 w-6 h-6" /> DM on Instagram
              </a>
            </Button>
          </div>
          
          <div className="mt-16 flex justify-center gap-6 text-muted-foreground">
            <a href="https://facebook.com/search/top?q=fittsouls" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-wider text-sm">
              <Facebook className="w-5 h-5" /> Facebook
            </a>
            <a href="mailto:contact@fittsouls.com" className="hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-wider text-sm">
              <Mail className="w-5 h-5" /> Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
