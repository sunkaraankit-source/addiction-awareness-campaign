import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { CheckCircle2, Users, Heart, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

export function PledgeCounter() {
  const [pledgeCount, setPledgeCount] = useState(297500);
  const [hasPledged, setHasPledged] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Load pledge state from localStorage
  useEffect(() => {
    const storedCount = localStorage.getItem('pledgeCount');
    const userPledged = localStorage.getItem('userHasPledged');
    
    if (storedCount) {
      setPledgeCount(parseInt(storedCount));
    }
    if (userPledged === 'true') {
      setHasPledged(true);
    }
  }, []);

  const handleTakePledge = () => {
    if (!hasPledged) {
      const newCount = pledgeCount + 1;
      setPledgeCount(newCount);
      setHasPledged(true);
      setShowConfetti(true);
      
      // Save to localStorage
      localStorage.setItem('pledgeCount', newCount.toString());
      localStorage.setItem('userHasPledged', 'true');
      
      // Close dialog
      setIsDialogOpen(false);
      
      // Show success toast
      toast.success('Thank you for taking the pledge!', {
        description: 'Together we can make a difference in fighting addiction.',
        duration: 5000,
      });
      
      // Hide confetti after animation
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  // Animate counter number changes
  const [displayCount, setDisplayCount] = useState(pledgeCount);
  
  useEffect(() => {
    if (displayCount !== pledgeCount) {
      const diff = pledgeCount - displayCount;
      const duration = 1000;
      const steps = 30;
      const increment = diff / steps;
      let current = displayCount;
      
      const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= pledgeCount) || (increment < 0 && current <= pledgeCount)) {
          setDisplayCount(pledgeCount);
          clearInterval(timer);
        } else {
          setDisplayCount(Math.floor(current));
        }
      }, duration / steps);
      
      return () => clearInterval(timer);
    }
  }, [pledgeCount, displayCount]);

  return (
    <>
      {/* Floating Pledge Widget */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-6 right-6 z-40"
      >
        <Card className="bg-gradient-to-br from-orange-500/95 via-pink-500/95 to-purple-500/95 backdrop-blur-lg border-2 border-white/30 p-6 shadow-2xl shadow-pink-500/50 max-w-sm">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/50">
                <Users className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="w-5 h-5 text-white fill-white" />
                <span className="text-white text-sm">Join the Movement</span>
              </div>
              
              <motion.div
                key={displayCount}
                initial={{ scale: 1.2, color: '#fff' }}
                animate={{ scale: 1, color: '#fff' }}
                className="text-3xl text-white mb-1 tabular-nums"
              >
                {displayCount.toLocaleString()}
              </motion.div>
              
              <p className="text-white/90 text-sm mb-4">
                people have taken the pledge
              </p>
              
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    className={`w-full ${
                      hasPledged
                        ? 'bg-white/30 text-white cursor-default hover:bg-white/30'
                        : 'bg-white text-purple-600 hover:bg-white/90 shadow-lg'
                    } transition-all`}
                    disabled={hasPledged}
                  >
                    {hasPledged ? (
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        Pledge Taken
                      </span>
                    ) : (
                      'Take the Pledge'
                    )}
                  </Button>
                </DialogTrigger>
                
                <DialogContent className="bg-gradient-to-br from-slate-900 to-purple-900 border-violet-500/50 text-white max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-3xl bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
                      Take the Break Free Pledge
                    </DialogTitle>
                    <DialogDescription className="text-gray-300 text-base">
                      Join thousands of people committed to living addiction-free lives
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="mt-6 space-y-6">
                    <Card className="bg-gradient-to-br from-orange-500/10 to-pink-500/10 border-orange-500/30 p-6">
                      <h3 className="text-xl text-orange-300 mb-4">I Pledge To:</h3>
                      <ul className="space-y-3">
                        {[
                          'Recognize the signs of addiction in myself and others',
                          'Practice responsible and mindful use of technology and substances',
                          'Support friends and family members struggling with addiction',
                          'Educate myself about the risks and impacts of addiction',
                          'Seek help early if I or someone I know shows signs of dependency',
                          'Promote ethical awareness and healthy living in my community',
                          'Stand against stigma and support those in recovery'
                        ].map((item, index) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-3 text-gray-300"
                          >
                            <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </Card>
                    
                    <div className="flex items-center gap-3 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                      <TrendingUp className="w-8 h-8 text-blue-400" />
                      <div>
                        <p className="text-white">
                          <strong>{displayCount.toLocaleString()}</strong> people have already taken this pledge
                        </p>
                        <p className="text-sm text-gray-400">Be part of the change</p>
                      </div>
                    </div>
                    
                    <Button
                      onClick={handleTakePledge}
                      className="w-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 hover:from-orange-600 hover:via-pink-600 hover:to-purple-600 text-white py-6 text-lg shadow-lg shadow-pink-500/50"
                    >
                      I Take This Pledge
                    </Button>
                    
                    <p className="text-xs text-gray-500 text-center">
                      By taking this pledge, you commit to being part of the solution in addressing addiction in our communities
                    </p>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Confetti Animation */}
      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
                  y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
                  opacity: 1,
                }}
                animate={{
                  x: typeof window !== 'undefined' 
                    ? Math.random() * window.innerWidth 
                    : Math.random() * 1000,
                  y: typeof window !== 'undefined' 
                    ? Math.random() * window.innerHeight 
                    : Math.random() * 1000,
                  opacity: 0,
                  rotate: Math.random() * 360,
                }}
                transition={{ duration: 2, ease: 'easeOut' }}
                className={`absolute w-3 h-3 rounded-full ${
                  ['bg-orange-500', 'bg-pink-500', 'bg-purple-500', 'bg-yellow-500', 'bg-blue-500'][
                    Math.floor(Math.random() * 5)
                  ]
                }`}
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
