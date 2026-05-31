import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerClose } from "@/components/ui/drawer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, Clock, Flame, Dumbbell, Activity, CheckCircle2 } from "lucide-react";
import type { Exercise } from "@workspace/api-client-react/src/generated/api.schemas";
import { cn } from "@/lib/utils";

interface ExerciseDetailProps {
  exercise: Exercise | null;
  isOpen: boolean;
  onClose: () => void;
}

const difficultyColors = {
  beginner: "bg-green-500/10 text-green-500 border-green-500/20",
  intermediate: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  advanced: "bg-red-500/10 text-red-500 border-red-500/20",
};

export function ExerciseDetail({ exercise, isOpen, onClose }: ExerciseDetailProps) {
  if (!exercise) return null;

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent className="max-h-[90vh] bg-background border-border rounded-t-xl">
        <div className="mx-auto w-full max-w-4xl h-full flex flex-col">
          <div className="absolute right-4 top-4 z-50">
            <DrawerClose asChild>
              <Button variant="ghost" size="icon" className="rounded-full bg-background/50 backdrop-blur hover:bg-muted">
                <X className="w-5 h-5" />
              </Button>
            </DrawerClose>
          </div>

          <div className="overflow-y-auto flex-1 pb-10">
            <div className="relative w-full h-[40vh] min-h-[300px] bg-muted">
              <img 
                src={exercise.imageUrl} 
                alt={exercise.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary" className="bg-primary/20 text-primary hover:bg-primary/30 border-none font-bold uppercase tracking-wider rounded-none">
                    {exercise.categoryName}
                  </Badge>
                  <Badge variant="outline" className={cn("font-bold uppercase tracking-wider rounded-none", difficultyColors[exercise.difficulty])}>
                    {exercise.difficulty}
                  </Badge>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold uppercase italic tracking-tighter text-foreground drop-shadow-md">
                  {exercise.name}
                </h2>
              </div>
            </div>

            <div className="px-6 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                  <section>
                    <h3 className="text-xl font-bold uppercase tracking-wider italic mb-4 flex items-center gap-2">
                      <Activity className="w-5 h-5 text-primary" />
                      About this movement
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {exercise.description}
                    </p>
                  </section>

                  <section>
                    <h3 className="text-xl font-bold uppercase tracking-wider italic mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      Execution Steps
                    </h3>
                    <ol className="space-y-4">
                      {exercise.steps.map((step, i) => (
                        <li key={i} className="flex gap-4">
                          <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-none bg-primary text-primary-foreground font-bold italic">
                            {i + 1}
                          </span>
                          <p className="text-muted-foreground pt-1">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </section>
                </div>

                <div className="space-y-6">
                  <div className="bg-card/50 border border-border p-6 rounded-none">
                    <h3 className="font-bold uppercase tracking-wider italic mb-4 border-b border-border pb-2">Specs</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-none bg-primary/10 flex items-center justify-center text-primary">
                          <Clock className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Duration</p>
                          <p className="font-medium">{exercise.duration}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-none bg-primary/10 flex items-center justify-center text-primary">
                          <Flame className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Difficulty</p>
                          <p className="font-medium capitalize">{exercise.difficulty}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card/50 border border-border p-6 rounded-none">
                    <h3 className="font-bold uppercase tracking-wider italic mb-4 flex items-center gap-2 border-b border-border pb-2">
                      <Dumbbell className="w-5 h-5 text-primary" />
                      Target Muscles
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {exercise.muscleGroups.map(muscle => (
                        <Badge key={muscle} variant="outline" className="rounded-none border-border/50 capitalize">
                          {muscle}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
