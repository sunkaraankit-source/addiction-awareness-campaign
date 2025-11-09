import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Pill, Wine, Cigarette, Syringe, AlertCircle, TrendingDown } from 'lucide-react';
import { motion } from 'motion/react';

export function PhysicalAddictions() {
  const addictions = [
    {
      icon: Pill,
      title: 'Substance Abuse',
      color: 'from-red-500 to-orange-500',
      stats: '284 million people globally',
      description: 'Misuse of prescription drugs, opioids, and illegal substances leading to dependency and severe health consequences.',
      effects: [
        'Organ damage and chronic diseases',
        'Mental health deterioration',
        'Risk of overdose and death',
        'Social and economic burden'
      ],
      recovery: '45% success rate with professional treatment'
    },
    {
      icon: Wine,
      title: 'Alcohol Addiction',
      color: 'from-amber-500 to-yellow-500',
      stats: '195 million affected worldwide',
      description: 'Chronic disease characterized by uncontrolled drinking and preoccupation with alcohol despite negative consequences.',
      effects: [
        'Liver cirrhosis and organ failure',
        'Impaired judgment and accidents',
        'Family and relationship breakdowns',
        'Workplace and financial problems'
      ],
      recovery: '52% maintain sobriety after 1 year'
    },
    {
      icon: Cigarette,
      title: 'Smoking & Tobacco',
      color: 'from-gray-500 to-slate-600',
      stats: '180 million with nicotine dependence',
      description: 'Nicotine addiction from tobacco products causing significant health risks and premature death.',
      effects: [
        'Cancer and respiratory diseases',
        'Cardiovascular problems',
        'Reduced life expectancy (10+ years)',
        'Secondhand smoke affects others'
      ],
      recovery: '30% quit successfully with support'
    },
    {
      icon: Syringe,
      title: 'Opioid Crisis',
      color: 'from-purple-500 to-pink-500',
      stats: '58 million misuse opioids annually',
      description: 'Epidemic of opioid addiction including prescription painkillers and illegal drugs like heroin.',
      effects: [
        'High risk of fatal overdose',
        'Infectious disease transmission',
        'Neonatal abstinence syndrome',
        'Economic costs exceed $78 billion/year'
      ],
      recovery: '38% sustained recovery with medication-assisted treatment'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-950 via-slate-950 to-orange-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
            Physical Addictions
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Understanding substance dependencies and their devastating impact on health and well-being
          </p>
        </motion.div>

        {/* Warning Banner */}
        <Card className="bg-gradient-to-r from-red-500/20 to-orange-500/20 border-red-500/50 p-6 mb-12 backdrop-blur-sm">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-8 h-8 text-red-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl text-red-300 mb-2">Critical Health Alert</h3>
              <p className="text-gray-300">
                Physical addictions cause over 11.8 million deaths annually worldwide. Early intervention and treatment can save lives. 
                The economic burden exceeds $740 billion per year in healthcare costs, crime, and lost productivity.
              </p>
            </div>
          </div>
        </Card>

        {/* Addiction Types Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {addictions.map((addiction, index) => {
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
                  <p className="text-orange-400 mb-4">{addiction.stats}</p>
                  <p className="text-gray-400 mb-4">{addiction.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm text-violet-300 mb-2">Key Effects:</h4>
                    <ul className="space-y-1">
                      {addiction.effects.map((effect, i) => (
                        <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                          <span className="text-red-400 mt-1">•</span>
                          <span>{effect}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-green-400 bg-green-500/10 p-3 rounded-lg border border-green-500/30">
                    <TrendingDown className="w-4 h-4" />
                    <span>{addiction.recovery}</span>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Statistics Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border-red-500/30 p-6 text-center backdrop-blur-sm">
            <div className="text-4xl text-red-400 mb-2">340M+</div>
            <div className="text-gray-400">Total affected by physical addictions</div>
          </Card>
          <Card className="bg-gradient-to-br from-yellow-500/10 to-amber-500/10 border-yellow-500/30 p-6 text-center backdrop-blur-sm">
            <div className="text-4xl text-yellow-400 mb-2">$740B</div>
            <div className="text-gray-400">Annual economic cost globally</div>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30 p-6 text-center backdrop-blur-sm">
            <div className="text-4xl text-purple-400 mb-2">11.8M</div>
            <div className="text-gray-400">Deaths per year from substance abuse</div>
          </Card>
        </div>
      </div>
    </div>
  );
}
