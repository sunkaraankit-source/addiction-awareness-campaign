import { Card } from './ui/card';
import { Phone, MessageCircle, Globe, BookOpen, Users, Video, Mail, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';

export function ResourcesSection() {
  const hotlines = [
    {
      name: 'SAMHSA National Helpline',
      number: '1-800-662-4357',
      description: 'Free, confidential, 24/7 treatment referral and information service',
      available: '24/7, 365 days'
    },
    {
      name: 'Crisis Text Line',
      number: 'Text HOME to 741741',
      description: 'Free, 24/7 crisis support via text message',
      available: 'Always available'
    },
    {
      name: 'National Suicide Prevention Lifeline',
      number: '988',
      description: 'Free and confidential emotional support',
      available: '24/7, 365 days'
    }
  ];

  const onlineResources = [
    {
      icon: Globe,
      name: 'SMART Recovery',
      description: 'Science-based addiction recovery support',
      link: 'smartrecovery.org'
    },
    {
      icon: Users,
      name: 'Alcoholics Anonymous',
      description: 'Fellowship of people sharing experience and hope',
      link: 'aa.org'
    },
    {
      icon: BookOpen,
      name: 'Narcotics Anonymous',
      description: 'Recovery from the disease of addiction',
      link: 'na.org'
    },
    {
      icon: Video,
      name: 'Digital Wellness Lab',
      description: 'Research and resources for digital wellbeing',
      link: 'digitalwellnesslab.org'
    }
  ];

  const educationalResources = [
    'National Institute on Drug Abuse (NIDA)',
    'Center for Humane Technology',
    'Digital Detox Programs',
    'Mindfulness-Based Relapse Prevention',
    'Cognitive Behavioral Therapy Resources',
    'Family Support Programs'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-950 via-slate-950 to-blue-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Resources & Support
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive resources to help you or your loved ones on the journey to recovery
          </p>
        </div>

        {/* Emergency Hotlines */}
        <Card className="bg-gradient-to-r from-red-500/20 to-orange-500/20 border-red-500/50 p-8 mb-12 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-6">
            <Phone className="w-8 h-8 text-red-400" />
            <h3 className="text-2xl text-red-300">Emergency Hotlines - Get Help Now</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hotlines.map((hotline, index) => (
              <div key={index} className="bg-slate-900/50 p-6 rounded-lg border border-red-500/30">
                <h4 className="text-white mb-2">{hotline.name}</h4>
                <div className="text-2xl text-red-400 mb-2">{hotline.number}</div>
                <p className="text-sm text-gray-400 mb-2">{hotline.description}</p>
                <p className="text-xs text-green-400">⏰ {hotline.available}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Online Resources */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-2xl mb-6 text-cyan-300">Online Support Communities</h3>
            <div className="space-y-4">
              {onlineResources.map((resource, index) => {
                const Icon = resource.icon;
                return (
                  <Card key={index} className="bg-gradient-to-br from-slate-900/90 to-slate-800/50 border-violet-500/30 p-6 backdrop-blur-sm hover:border-cyan-500/50 transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white mb-1">{resource.name}</h4>
                        <p className="text-sm text-gray-400 mb-2">{resource.description}</p>
                        <div className="flex items-center gap-2 text-cyan-400 text-sm">
                          <Globe className="w-4 h-4" />
                          <span>{resource.link}</span>
                          <ExternalLink className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-2xl mb-6 text-purple-300">Educational Resources</h3>
            <Card className="bg-gradient-to-br from-slate-900/90 to-purple-900/30 border-violet-500/30 p-6 backdrop-blur-sm mb-6">
              <BookOpen className="w-10 h-10 text-purple-400 mb-4" />
              <h4 className="text-xl text-purple-300 mb-4">Learning Resources</h4>
              <ul className="space-y-3">
                {educationalResources.map((resource, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                    <span>{resource}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="bg-gradient-to-br from-slate-900/90 to-blue-900/30 border-blue-500/30 p-6 backdrop-blur-sm">
              <MessageCircle className="w-10 h-10 text-blue-400 mb-4" />
              <h4 className="text-xl text-blue-300 mb-3">Talk to Someone</h4>
              <p className="text-gray-400 mb-4">
                Don't face addiction alone. Professional counselors, therapists, and peer support groups are available to help you every step of the way.
              </p>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                Find a Counselor
              </Button>
            </Card>
          </div>
        </div>

        {/* Treatment Options */}
        <h3 className="text-2xl mb-6 text-center text-emerald-300">Treatment Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { title: 'Inpatient Rehab', desc: 'Residential treatment with 24/7 care', color: 'from-red-500 to-orange-500' },
            { title: 'Outpatient Programs', desc: 'Flexible treatment while living at home', color: 'from-blue-500 to-cyan-500' },
            { title: 'Therapy & Counseling', desc: 'Individual and group therapy sessions', color: 'from-purple-500 to-pink-500' },
            { title: 'Medication-Assisted', desc: 'Medical support for recovery', color: 'from-green-500 to-emerald-500' }
          ].map((option, index) => (
            <Card key={index} className={`bg-gradient-to-br ${option.color}/10 border-violet-500/30 p-6 backdrop-blur-sm text-center`}>
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${option.color} mx-auto mb-4 flex items-center justify-center text-white text-xl`}>
                {index + 1}
              </div>
              <h4 className="text-white mb-2">{option.title}</h4>
              <p className="text-sm text-gray-400">{option.desc}</p>
            </Card>
          ))}
        </div>

        {/* Apps & Digital Tools */}
        <Card className="bg-gradient-to-br from-slate-900/90 to-purple-900/30 border-violet-500/30 p-8 backdrop-blur-sm">
          <h3 className="text-2xl mb-6 text-center text-violet-300">Digital Wellness Tools</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 mx-auto mb-4 flex items-center justify-center">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white mb-2">Screen Time Trackers</h4>
              <p className="text-sm text-gray-400">Monitor and limit device usage</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 mx-auto mb-4 flex items-center justify-center">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white mb-2">Meditation Apps</h4>
              <p className="text-sm text-gray-400">Mindfulness and stress reduction</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 mx-auto mb-4 flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-white mb-2">Recovery Apps</h4>
              <p className="text-sm text-gray-400">Track progress and connect with support</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Smartphone(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  );
}

function Brain(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  );
}
