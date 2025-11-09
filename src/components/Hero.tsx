import { motion } from 'motion/react';
import { ArrowDown, Shield, Heart, Users } from 'lucide-react';
import { Button } from './ui/button';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-40 right-1/3 w-72 h-72 bg-violet-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-6000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl sm:text-7xl mb-6 bg-gradient-to-r from-orange-400 via-pink-400 via-yellow-400 via-blue-400 to-violet-400 bg-clip-text text-transparent animate-gradient">
            Break Free from Addiction
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Exploring how addictions—both physical and digital—affect individuals, families, and society. 
            Join us in promoting ethical awareness and responsible behavior for healthier living.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          <Button
            onClick={() => onNavigate('statistics')}
            className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 px-8 py-6 text-lg shadow-lg shadow-pink-500/50"
          >
            Explore Statistics
          </Button>
          <Button
            onClick={() => onNavigate('solutions')}
            variant="outline"
            className="border-2 border-violet-400 text-violet-300 hover:bg-violet-500/20 px-8 py-6 text-lg"
          >
            Find Solutions
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-sm p-6 rounded-2xl border border-orange-500/30">
            <Shield className="w-12 h-12 text-orange-400 mb-4 mx-auto" />
            <h3 className="text-xl mb-2 text-orange-300">Protection</h3>
            <p className="text-gray-400">Understanding risks and building resilience</p>
          </div>
          <div className="bg-gradient-to-br from-pink-500/10 to-purple-500/10 backdrop-blur-sm p-6 rounded-2xl border border-pink-500/30">
            <Heart className="w-12 h-12 text-pink-400 mb-4 mx-auto" />
            <h3 className="text-xl mb-2 text-pink-300">Recovery</h3>
            <p className="text-gray-400">Pathways to healing and wellness</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500/10 to-violet-500/10 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/30">
            <Users className="w-12 h-12 text-blue-400 mb-4 mx-auto" />
            <h3 className="text-xl mb-2 text-blue-300">Community</h3>
            <p className="text-gray-400">Support systems that make a difference</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1, repeat: Infinity, repeatDelay: 2 }}
          className="mt-16"
        >
          <ArrowDown className="w-8 h-8 text-violet-400 mx-auto animate-bounce" />
        </motion.div>
      </div>
    </div>
  );
}
