import React, { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Upload, Camera, Loader2, CheckCircle2, AlertCircle, ChevronRight } from 'lucide-react';
import { analyzeMuscleMass, MuscleAnalysis } from '@/src/services/gemini';
import { motion, AnimatePresence } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

export default function AnalysisDialog() {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<MuscleAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const analysis = await analyzeMuscleMass(image);
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze image. Please try again with a clearer photo.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <Dialog onOpenChange={(open) => !open && reset()}>
      <DialogTrigger asChild>
        <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 rounded-full text-lg font-semibold shadow-lg shadow-indigo-500/20 group">
          Start Analysis
          <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-zinc-950 border-zinc-800 text-zinc-100">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Body Composition Scan
          </DialogTitle>
          <DialogDescription className="text-zinc-400">
            Upload a clear photo of your physique for AI-powered muscle mass estimation.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-6 space-y-6">
          {!image ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-zinc-800 rounded-2xl p-12 flex flex-col items-center justify-center gap-4 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-indigo-400" />
              </div>
              <div className="text-center">
                <p className="text-lg font-medium">Click to upload</p>
                <p className="text-sm text-zinc-500">or drag and drop your photo</p>
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900">
                <img src={image} alt="Preview" className="w-full h-full object-contain" />
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="absolute top-4 right-4 bg-black/50 backdrop-blur-md hover:bg-black/70"
                  onClick={() => setImage(null)}
                >
                  Change Photo
                </Button>
              </div>

              {!result && !isAnalyzing && (
                <Button 
                  onClick={handleAnalyze} 
                  className="w-full bg-indigo-600 hover:bg-indigo-700 py-6"
                >
                  Analyze Muscle Mass
                </Button>
              )}

              {isAnalyzing && (
                <div className="flex flex-col items-center justify-center py-8 gap-4">
                  <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
                  <p className="text-zinc-400 animate-pulse">Processing neural networks...</p>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}

              <AnimatePresence>
                {result && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
                        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Muscle Mass</p>
                        <p className="text-xl font-bold text-indigo-400">{result.muscleMassEstimate}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800">
                        <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Body Fat</p>
                        <p className="text-xl font-bold text-purple-400">{result.bodyFatEstimate}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/20">
                      <span className="text-sm font-medium">Definition Level</span>
                      <Badge className="bg-indigo-500 hover:bg-indigo-500">{result.muscleDefinition}</Badge>
                    </div>

                    <Separator className="bg-zinc-800" />

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          Key Observations
                        </h4>
                        <ul className="space-y-1">
                          {result.keyObservations.map((obs, i) => (
                            <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                              <span className="mt-1.5 w-1 h-1 rounded-full bg-zinc-700 shrink-0" />
                              {obs}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                          <Camera className="w-4 h-4 text-indigo-400" />
                          Recommendations
                        </h4>
                        <ScrollArea className="h-[100px]">
                          <ul className="space-y-1">
                            {result.recommendations.map((rec, i) => (
                              <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                                <span className="mt-1.5 w-1 h-1 rounded-full bg-indigo-500/50 shrink-0" />
                                {rec}
                              </li>
                            ))}
                          </ul>
                        </ScrollArea>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
