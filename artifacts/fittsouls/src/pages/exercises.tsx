import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Dumbbell } from "lucide-react";
import { useListCategories, useListExercises } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExerciseCard } from "@/components/exercise-card";
import { ExerciseDetail } from "@/components/exercise-detail";
import type { Exercise, ListExercisesDifficulty } from "@workspace/api-client-react/src/generated/api.schemas";
import { cn } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce"; // We'll need to create this

export default function Exercises() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<ListExercisesDifficulty>(null);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const { data: categories, isLoading: categoriesLoading } = useListCategories();
  
  const { data: exercises, isLoading: exercisesLoading } = useListExercises({
    search: debouncedSearch || null,
    categoryId: selectedCategory,
    difficulty: selectedDifficulty,
  });

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-background pb-20">
      {/* Header */}
      <div className="bg-card/30 border-b border-border py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-4">
            The <span className="text-primary">Arsenal</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A comprehensive library of movements ranging from foundational strength to advanced calisthenics flow.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row gap-6 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search movements..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 h-12 bg-card/50 border-border rounded-none text-lg focus-visible:ring-primary focus-visible:border-primary"
            />
          </div>
          
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 mr-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Difficulty:</span>
            </div>
            
            {([null, "beginner", "intermediate", "advanced"] as const).map((diff) => (
              <Button
                key={diff || "all"}
                variant={selectedDifficulty === diff ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedDifficulty(diff as ListExercisesDifficulty)}
                className={cn(
                  "rounded-none font-bold uppercase tracking-wider text-xs",
                  selectedDifficulty === diff ? "bg-primary text-primary-foreground" : "hover:text-primary hover:border-primary"
                )}
              >
                {diff || "All Levels"}
              </Button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-10 overflow-x-auto pb-4 hide-scrollbar">
          <div className="flex gap-3 min-w-max">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              className={cn(
                "rounded-full font-bold uppercase tracking-wider",
                selectedCategory === null ? "bg-foreground text-background" : "hover:text-foreground hover:border-foreground"
              )}
            >
              All Disciplines
            </Button>
            
            {!categoriesLoading && categories?.map(cat => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "rounded-full font-bold uppercase tracking-wider flex items-center gap-2",
                  selectedCategory === cat.id ? "bg-foreground text-background" : "hover:text-foreground hover:border-foreground"
                )}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Results */}
        {exercisesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="h-80 bg-card/20 animate-pulse border border-border" />
            ))}
          </div>
        ) : exercises && exercises.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {exercises.map((exercise, idx) => (
                <motion.div
                  key={exercise.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <ExerciseCard 
                    exercise={exercise} 
                    onClick={() => setSelectedExercise(exercise)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-24 bg-card/20 border border-border">
            <Dumbbell className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-2xl font-bold uppercase italic tracking-wider mb-2">No movements found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
            <Button 
              variant="outline" 
              className="mt-6 font-bold uppercase tracking-wider rounded-none"
              onClick={() => {
                setSearch("");
                setSelectedCategory(null);
                setSelectedDifficulty(null);
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      <ExerciseDetail 
        exercise={selectedExercise} 
        isOpen={!!selectedExercise} 
        onClose={() => setSelectedExercise(null)} 
      />
    </div>
  );
}
