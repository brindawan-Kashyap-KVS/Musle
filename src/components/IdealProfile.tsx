import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dumbbell, Target, Zap, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function IdealProfile() {
  const profiles = [
    {
      title: "Athletic Lean",
      muscleMass: "High",
      bodyFat: "8-12%",
      focus: "Definition & Agility",
      description: "Optimized for performance and aesthetic definition. Common in sprinters and functional fitness athletes.",
      icon: <Zap className="w-5 h-5 text-yellow-500" />
    },
    {
      title: "Hypertrophy Focus",
      muscleMass: "Very High",
      bodyFat: "12-15%",
      focus: "Volume & Strength",
      description: "Maximum muscle volume with sustainable body fat levels. Ideal for bodybuilding and strength sports.",
      icon: <Dumbbell className="w-5 h-5 text-blue-500" />
    },
    {
      title: "Functional Strength",
      muscleMass: "Moderate-High",
      bodyFat: "15-18%",
      focus: "Power & Endurance",
      description: "Balanced composition for real-world power and metabolic health. Great for general longevity.",
      icon: <Target className="w-5 h-5 text-green-500" />
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {profiles.map((profile, index) => (
          <motion.div
            key={profile.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full border-zinc-800 bg-zinc-900/50 backdrop-blur-sm hover:border-zinc-700 transition-colors">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between mb-2">
                  {profile.icon}
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider border-zinc-700 text-zinc-400">
                    {profile.focus}
                  </Badge>
                </div>
                <CardTitle className="text-lg text-zinc-100">{profile.title}</CardTitle>
                <CardDescription className="text-zinc-400 text-xs">
                  {profile.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pt-2">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Muscle Mass</span>
                  <span className="text-zinc-200 font-medium">{profile.muscleMass}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Body Fat</span>
                  <span className="text-zinc-200 font-medium">{profile.bodyFat}</span>
                </div>
                <div className="pt-2">
                  <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-indigo-500"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-zinc-100">
            <TrendingUp className="w-5 h-5 text-indigo-400" />
            Progression Metrics
          </CardTitle>
          <CardDescription className="text-zinc-400">
            Key indicators of healthy muscle development and body composition.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[200px] pr-4">
            <div className="space-y-4">
              <div className="border-l-2 border-indigo-500/30 pl-4 py-1">
                <h4 className="text-sm font-semibold text-zinc-200">Skeletal Muscle Mass (SMM)</h4>
                <p className="text-xs text-zinc-500 mt-1">The weight of muscles that are connected to the skeleton. Increasing SMM is a primary goal for metabolic health.</p>
              </div>
              <div className="border-l-2 border-indigo-500/30 pl-4 py-1">
                <h4 className="text-sm font-semibold text-zinc-200">FFM (Fat-Free Mass)</h4>
                <p className="text-xs text-zinc-500 mt-1">Total body weight minus fat weight. Includes muscle, bone, and water.</p>
              </div>
              <div className="border-l-2 border-indigo-500/30 pl-4 py-1">
                <h4 className="text-sm font-semibold text-zinc-200">Sarcopenic Index</h4>
                <p className="text-xs text-zinc-500 mt-1">A measure used to assess muscle quality and age-related muscle loss.</p>
              </div>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
