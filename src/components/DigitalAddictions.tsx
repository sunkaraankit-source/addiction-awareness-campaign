import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Smartphone, Gamepad2, Wifi, Youtube, Instagram, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export function DigitalAddictions() {
  const digitalAddictions = [
    {
      icon: Smartphone,
      title: 'Social Media Addiction',
      color: 'from-blue-500 to-cyan-500',
      stats: '320 million severely affected',
      description: 'Compulsive use of social platforms leading to anxiety, depression, and social isolation despite awareness of negative effects.',
      effects: [
        'Depression and anxiety disorders',
        'Sleep deprivation and insomnia',
        'FOMO (Fear of Missing Out)',
        'Reduced attention span',
        'Body image issues and comparison'
      ],
      data: 'Average 3.5 hours/day on social media'
    },
    {
      icon: Gamepad2,
      title: 'Gaming Disorder',
      color: 'from-purple-500 to-pink-500',
      stats: '210 million gaming addicts',
      description: 'Recognized by WHO as a mental health disorder characterized by impaired control over gaming and prioritizing gaming over other activities.',
      effects: [
        'Social withdrawal and isolation',
        'Academic/career decline',
        'Physical health deterioration',
        'Aggressive behavior patterns',
        'Sleep cycle disruption'
      ],
      data: 'Gamers spend avg 8-10 hours/day'
    },
    {
      icon: Wifi,
      title: 'Internet Addiction',
      color: 'from-indigo-500 to-blue-500',
      stats: '250 million internet dependent',
      description: 'Excessive internet use interfering with daily life, relationships, and productivity, often used as escape from real-world problems.',
      effects: [
        'Decreased productivity',
        'Relationship problems',
        'Physical health issues (eye strain, posture)',
        'Information overload',
        'Cybersecurity risks'
      ],
      data: 'Average screen time: 7+ hours daily'
    },
    {
      icon: Youtube,
      title: 'Content Consumption',
      color: 'from-red-500 to-orange-500',
      stats: '180 million binge-watching addicts',
      description: 'Compulsive consumption of streaming content, videos, and online media leading to procrastination and neglect of responsibilities.',
      effects: [
        'Time management issues',
        'Sedentary lifestyle',
        'Delayed gratification problems',
        'Reduced real-world interactions',
        'Mental fatigue'
      ],
      data: 'Avg 4.2 hours of video content/day'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-950 to-purple-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Digital Addictions
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            The modern epidemic: How technology and digital platforms are reshaping addiction in the 21st century
          </p>
        </motion.div>

        {/* Image Section */}
        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="overflow-hidden border-cyan-500/30 bg-slate-900/50 backdrop-blur-sm">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1423784346385-c1d4dac9893a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwYWRkaWN0aW9ufGVufDF8fHx8MTc2MjcwNjY1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Smartphone addiction"
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <p className="text-gray-400">Smartphone dependency affects daily life and relationships</p>
            </div>
          </Card>
          <Card className="overflow-hidden border-purple-500/30 bg-slate-900/50 backdrop-blur-sm">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1642783770696-5ce1b9e24263?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwZGV0b3h8ZW58MXx8fHwxNzYyNjgzMzk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Digital detox"
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <p className="text-gray-400">Digital detox is essential for mental well-being</p>
            </div>
          </Card>
        </div>

        {/* Warning Banner */}
        <Card className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-500/50 p-6 mb-12 backdrop-blur-sm">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-8 h-8 text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl text-blue-300 mb-2">The Silent Epidemic</h3>
              <p className="text-gray-300">
                Digital addiction rates have increased by 340% from 2015 to 2025. Young adults (18-24) show the highest addiction rates at 62%. 
                The average person now spends over 7 hours daily on digital devices, significantly impacting mental health and social connections.
              </p>
            </div>
          </div>
        </Card>

        {/* Digital Addiction Types */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {digitalAddictions.map((addiction, index) => {
            const Icon = addiction.icon;
            return (
              <motion.div
                key={addiction.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/50 border-violet-500/30 p-6 backdrop-blur-sm h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${addiction.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className={`text-2xl mb-2 bg-gradient-to-r ${addiction.color} bg-clip-text text-transparent`}>
                    {addiction.title}
                  </h3>
                  <p className="text-cyan-400 mb-4">{addiction.stats}</p>
                  <p className="text-gray-400 mb-4">{addiction.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm text-violet-300 mb-2">Common Effects:</h4>
                    <ul className="space-y-1">
                      {addiction.effects.map((effect, i) => (
                        <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                          <span className="text-blue-400 mt-1">•</span>
                          <span>{effect}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="text-sm text-purple-400 bg-purple-500/10 p-3 rounded-lg border border-purple-500/30">
                    📊 {addiction.data}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Key Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/30 p-6 text-center backdrop-blur-sm">
            <div className="text-4xl text-blue-400 mb-2">780M</div>
            <div className="text-gray-400">People with digital addiction</div>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30 p-6 text-center backdrop-blur-sm">
            <div className="text-4xl text-purple-400 mb-2">62%</div>
            <div className="text-gray-400">Young adults affected</div>
          </Card>
          <Card className="bg-gradient-to-br from-indigo-500/10 to-blue-500/10 border-indigo-500/30 p-6 text-center backdrop-blur-sm">
            <div className="text-4xl text-indigo-400 mb-2">7+ hrs</div>
            <div className="text-gray-400">Average daily screen time</div>
          </Card>
          <Card className="bg-gradient-to-br from-cyan-500/10 to-teal-500/10 border-cyan-500/30 p-6 text-center backdrop-blur-sm">
            <div className="text-4xl text-cyan-400 mb-2">340%</div>
            <div className="text-gray-400">Increase since 2015</div>
          </Card>
        </div>
      </div>
    </div>
  );
}
