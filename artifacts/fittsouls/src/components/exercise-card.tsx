import { motion } from "framer-motion";
import { Play, Clock, Flame } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Exercise } from "@workspace/api-client-react/src/generated/api.schemas";
import { cn } from "@/lib/utils";

interface ExerciseCardProps {
  exercise: Exercise;
  onClick: () => void;
  className?: string;
  delay?: number;
}

const difficultyColors = {
  beginner: "bg-green-500/10 text-green-500 border-green-500/20",
  intermediate: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  advanced: "bg-red-500/10 text-red-500 border-red-500/20",
};

export function ExerciseCard({ exercise, onClick, className, delay = 0 }: ExerciseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -5 }}
      className={cn("h-full cursor-pointer group", className)}
      onClick={onClick}
    >
      <Card className="h-full overflow-hidden bg-card/50 border-border hover:border-primary/50 transition-colors rounded-none">
        <div className="relative aspect-video overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
          <img 
            src={exercise.imageUrl} 
            alt={exercise.name}
            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 z-20 flex gap-2">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur font-bold uppercase tracking-wider text-[10px] rounded-none">
              {exercise.categoryName}
            </Badge>
          </div>
          <div className="absolute top-3 right-3 z-20">
            <Badge variant="outline" className={cn("font-bold uppercase tracking-wider text-[10px] rounded-none", difficultyColors[exercise.difficulty])}>
              {exercise.difficulty}
            </Badge>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center shadow-[0_0_15px_rgba(var(--primary),0.5)]">
              <Play className="w-6 h-6 text-primary-foreground ml-1" />
            </div>
          </div>
        </div>
        
        <CardContent className="p-5">
          <h3 className="font-bold text-lg mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-1 uppercase italic tracking-wide">
            {exercise.name}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
            {exercise.description}
          </p>
          
          <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <span>{exercise.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-primary" />
              <span className="capitalize">{exercise.muscleGroups.slice(0, 2).join(", ")}{exercise.muscleGroups.length > 2 ? "..." : ""}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
