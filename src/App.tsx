import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'motion/react';
import { Activity, Shield, Zap, Info, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnalysisDialog from '@/src/components/AnalysisDialog';
import IdealProfile from '@/src/components/IdealProfile';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-indigo-500/30">
      {/* Decorative Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-zinc-800/50 backdrop-blur-md bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">MuscleVision<span className="text-indigo-500">AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#" className="hover:text-white transition-colors">Technology</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Community</a>
          </div>
          <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
            <Github className="w-5 h-5" />
          </Button>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <Tabs defaultValue="analyze" className="w-full space-y-12">
          <div className="flex flex-col items-center text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4 max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-widest mb-4">
                <Zap className="w-3 h-3" />
                Next-Gen Body Analysis
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.1]">
                Visualize Your <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Potential</span>
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                Professional-grade muscle mass detection and body composition analysis. 
                Powered by advanced computer vision to track your progress with precision.
              </p>
            </motion.div>

            <TabsList className="bg-zinc-900/50 border border-zinc-800 p-1 h-12 rounded-full backdrop-blur-sm">
              <TabsTrigger value="analyze" className="rounded-full px-8 data-[state=active]:bg-indigo-600 data-[state=active]:text-white transition-all">
                Analysis Lab
              </TabsTrigger>
              <TabsTrigger value="ideal" className="rounded-full px-8 data-[state=active]:bg-indigo-600 data-[state=active]:text-white transition-all">
                Ideal Profiles
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="analyze" className="mt-0 outline-none">
            <div className="flex flex-col items-center space-y-12">
              <div className="pt-8 flex flex-col items-center gap-12">
                <AnalysisDialog />
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">
                    <img 
                      src="https://picsum.photos/seed/fitness-body/1200/600?blur=2" 
                      alt="Neural Analysis Visualization" 
                      className="w-full h-auto opacity-60 mix-blend-luminosity hover:opacity-80 transition-opacity"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  </div>
                </motion.div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mt-12">
                <FeatureCard 
                  icon={<Shield className="w-6 h-6 text-indigo-400" />}
                  title="Privacy First"
                  description="Your photos are processed securely and never stored on our servers."
                />
                <ActivityCard />
                <FeatureCard 
                  icon={<Info className="w-6 h-6 text-pink-400" />}
                  title="Actionable Insights"
                  description="Get specific recommendations based on your unique body structure."
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="ideal" className="mt-0 outline-none">
            <IdealProfile />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="relative z-10 border-t border-zinc-800/50 py-12 mt-24">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <p className="text-zinc-500 text-sm">© 2026 MuscleVision AI. For fitness tracking purposes only.</p>
          <div className="flex justify-center gap-6 text-zinc-600 text-xs uppercase tracking-widest font-semibold">
            <a href="#" className="hover:text-zinc-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 backdrop-blur-sm space-y-4"
    >
      <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-zinc-100">{title}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}

function ActivityCard() {
  return (
    <FeatureCard 
      icon={<Activity className="w-6 h-6 text-purple-400" />}
      title="Neural Precision"
      description="Trained on thousands of professional body composition datasets."
    />
  );
}


