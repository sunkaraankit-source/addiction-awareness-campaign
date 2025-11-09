import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Lightbulb, HeartHandshake, BookOpen, Phone, Shield, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';

export function SolutionsSection() {
  const solutions = [
    {
      icon: HeartHandshake,
      title: 'Early Intervention',
      color: 'from-green-500 to-emerald-500',
      description: 'Identifying and addressing addiction early significantly improves recovery outcomes.',
      strategies: [
        'Regular mental health screenings',
        'Education in schools and workplaces',
        'Family awareness programs',
        'Community support networks'
      ]
    },
    {
      icon: BookOpen,
      title: 'Education & Awareness',
      color: 'from-blue-500 to-cyan-500',
      description: 'Knowledge is power in preventing and combating addiction.',
      strategies: [
        'Evidence-based prevention programs',
        'Digital literacy training',
        'Peer education initiatives',
        'Public awareness campaigns'
      ]
    },
    {
      icon: Shield,
      title: 'Ethical Digital Use',
      color: 'from-purple-500 to-pink-500',
      description: 'Responsible technology use and digital boundaries.',
      strategies: [
        'Screen time management tools',
        'Digital wellness practices',
        'Social media breaks',
        'Mindful technology consumption'
      ]
    },
    {
      icon: Users,
      title: 'Support Systems',
      color: 'from-orange-500 to-red-500',
      description: 'Building strong networks for recovery and prevention.',
      strategies: [
        'Support groups (AA, NA, SMART Recovery)',
        'Family therapy programs',
        'Peer mentorship',
        'Community recovery centers'
      ]
    }
  ];

  const actionSteps = [
    {
      step: '1',
      title: 'Recognize the Signs',
      description: 'Learn to identify warning signs of addiction in yourself or loved ones'
    },
    {
      step: '2',
      title: 'Seek Professional Help',
      description: 'Contact healthcare providers, therapists, or addiction specialists'
    },
    {
      step: '3',
      title: 'Build Support Network',
      description: 'Connect with support groups and involve family and friends'
    },
    {
      step: '4',
      title: 'Commit to Recovery',
      description: 'Engage in treatment programs and maintain long-term wellness practices'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-slate-950 to-teal-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Solutions & Recovery
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ethical awareness and responsible behavior can transform lives and build healthier communities
          </p>
        </motion.div>

        {/* Hero Image */}
        <Card className="overflow-hidden border-emerald-500/30 bg-slate-900/50 backdrop-blur-sm mb-12">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1635545999375-057ee4013deb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwd2VsbG5lc3N8ZW58MXx8fHwxNzYyNjc1OTQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Wellness and meditation"
            className="w-full h-96 object-cover"
          />
          <div className="p-6 bg-gradient-to-r from-emerald-900/50 to-teal-900/50">
            <h3 className="text-2xl text-emerald-300 mb-2">Recovery is Possible</h3>
            <p className="text-gray-300">With the right support, tools, and commitment, 82% achieve sustained recovery after 2+ years</p>
          </div>
        </Card>

        {/* Solution Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/50 border-violet-500/30 p-6 backdrop-blur-sm h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${solution.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className={`text-2xl mb-2 bg-gradient-to-r ${solution.color} bg-clip-text text-transparent`}>
                    {solution.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{solution.description}</p>
                  <div className="space-y-2">
                    {solution.strategies.map((strategy, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-300">
                        <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                        <span>{strategy}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Action Steps */}
        <Card className="bg-gradient-to-br from-slate-900/90 to-purple-900/30 border-violet-500/30 p-8 backdrop-blur-sm mb-12">
          <h3 className="text-3xl mb-8 text-center bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            Path to Recovery: 4 Essential Steps
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {actionSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 p-6 rounded-xl border border-emerald-500/30 h-full">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white text-xl mb-4">
                    {step.step}
                  </div>
                  <h4 className="text-lg text-emerald-300 mb-2">{step.title}</h4>
                  <p className="text-sm text-gray-400">{step.description}</p>
                </div>
                {index < actionSteps.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute -right-8 top-1/2 -translate-y-1/2 text-emerald-500 w-6 h-6" />
                )}
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Prevention Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/30 p-6 backdrop-blur-sm">
            <Lightbulb className="w-10 h-10 text-blue-400 mb-4" />
            <h4 className="text-xl text-blue-300 mb-3">Prevention Tips</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• Set healthy boundaries with technology</li>
              <li>• Practice stress management techniques</li>
              <li>• Build strong social connections</li>
              <li>• Maintain physical health through exercise</li>
              <li>• Seek help early when struggling</li>
            </ul>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30 p-6 backdrop-blur-sm">
            <HeartHandshake className="w-10 h-10 text-purple-400 mb-4" />
            <h4 className="text-xl text-purple-300 mb-3">For Families</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• Maintain open communication</li>
              <li>• Educate about addiction risks</li>
              <li>• Create supportive environment</li>
              <li>• Participate in family therapy</li>
              <li>• Practice self-care and boundaries</li>
            </ul>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30 p-6 backdrop-blur-sm">
            <Phone className="w-10 h-10 text-green-400 mb-4" />
            <h4 className="text-xl text-green-300 mb-3">Get Help Now</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• National helplines: 24/7 support</li>
              <li>• Local treatment centers</li>
              <li>• Online therapy platforms</li>
              <li>• Support group meetings</li>
              <li>• Crisis intervention services</li>
            </ul>
          </Card>
        </div>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/50 p-8 text-center backdrop-blur-sm">
          <h3 className="text-3xl mb-4 text-green-300">Together, We Can Make a Difference</h3>
          <p className="text-xl text-gray-300 mb-6 max-w-2xl mx-auto">
            Join our campaign to raise awareness, support those in need, and build healthier communities free from addiction.
          </p>
          <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 px-8 py-6 text-lg shadow-lg shadow-green-500/50">
            Join the Campaign
          </Button>
        </Card>
      </div>
    </div>
  );
}
