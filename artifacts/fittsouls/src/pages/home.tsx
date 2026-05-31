import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Activity, Flame, Zap, Trophy, Users, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetFeaturedExercises, useGetSiteStats } from "@workspace/api-client-react";
import { ExerciseCard } from "@/components/exercise-card";
import { useState } from "react";
import { ExerciseDetail } from "@/components/exercise-detail";
import type { Exercise } from "@workspace/api-client-react/src/generated/api.schemas";

export default function Home() {
  const { data: featuredExercises } = useGetFeaturedExercises();
  const { data: stats } = useGetSiteStats();
  
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="Fitness Hero" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
          <div className="absolute inset-0 bg-background/40" />
        </div>

        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <Badge className="bg-primary text-primary-foreground hover:bg-primary font-bold uppercase tracking-widest px-4 py-1.5 rounded-none mb-4">
              Movement is Lifestyle
            </Badge>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase italic tracking-tighter text-foreground drop-shadow-2xl">
              Unleash Your <br />
              <span className="text-primary">True Potential</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Join 30K+ athletes transforming their bodies through Yoga, Calisthenics, Parkour, and pure strength.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Button asChild size="lg" className="w-full sm:w-auto font-bold uppercase tracking-wider italic rounded-none h-14 px-8 text-lg">
                <Link href="/exercises">
                  Explore Library <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto font-bold uppercase tracking-wider italic rounded-none h-14 px-8 text-lg border-2 hover:bg-primary/10 hover:text-primary">
                <Link href="/personal-training">
                  Personal Training
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="text-xs font-bold uppercase tracking-widest" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
          <div className="w-px h-12 bg-primary" />
        </motion.div>
      </section>

      {/* Stats Section */}
      {stats && (
        <section className="py-20 border-y border-border bg-card/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
            >
              <motion.div variants={itemVariants} className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto bg-primary/10 flex items-center justify-center rounded-full mb-4">
                  <Activity className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-4xl md:text-5xl font-black text-foreground italic">{stats.totalExercises}+</h4>
                <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Unique Exercises</p>
              </motion.div>
              <motion.div variants={itemVariants} className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto bg-primary/10 flex items-center justify-center rounded-full mb-4">
                  <Dumbbell className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-4xl md:text-5xl font-black text-foreground italic">{stats.totalCategories}</h4>
                <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Disciplines</p>
              </motion.div>
              <motion.div variants={itemVariants} className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto bg-primary/10 flex items-center justify-center rounded-full mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-4xl md:text-5xl font-black text-foreground italic">30K+</h4>
                <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Community</p>
              </motion.div>
              <motion.div variants={itemVariants} className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto bg-primary/10 flex items-center justify-center rounded-full mb-4">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-4xl md:text-5xl font-black text-foreground italic">100%</h4>
                <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Dedication</p>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Featured Exercises */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter flex items-center gap-3">
                <Flame className="w-10 h-10 text-primary" />
                Signature Moves
              </h2>
              <p className="text-muted-foreground mt-4 max-w-xl text-lg">
                Master the movements that build true functional strength and aesthetic physique.
              </p>
            </div>
            <Button asChild variant="ghost" className="font-bold uppercase tracking-wider group hover:bg-transparent hover:text-primary">
              <Link href="/exercises">
                View All <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {featuredExercises && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredExercises.slice(0, 3).map((exercise, idx) => (
                <ExerciseCard 
                  key={exercise.id} 
                  exercise={exercise} 
                  onClick={() => setSelectedExercise(exercise)}
                  delay={idx * 0.1}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 z-0 mix-blend-overlay" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Zap className="w-16 h-16 text-primary-foreground/80 mx-auto mb-6" />
          <h2 className="text-5xl md:text-6xl font-black uppercase italic tracking-tighter text-primary-foreground mb-6">
            Ready to transform?
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 font-medium">
            Whether you're looking for calisthenics mastery or heavy lifting power, the journey starts now.
          </p>
          <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90 font-black uppercase tracking-widest italic rounded-none h-16 px-10 text-xl border-4 border-background">
            <Link href="/personal-training">
              Train With Akash
            </Link>
          </Button>
        </div>
      </section>

      <ExerciseDetail 
        exercise={selectedExercise} 
        isOpen={!!selectedExercise} 
        onClose={() => setSelectedExercise(null)} 
      />
    </div>
  );
}
