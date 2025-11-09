import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { User, Users, Globe2, Brain, Heart, DollarSign, TrendingDown } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function ImpactSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-950 to-pink-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Multi-Level Impact
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Understanding how addiction affects individuals, families, and society at large
          </p>
        </motion.div>

        <Tabs defaultValue="individual" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12 bg-slate-900/50 border border-violet-500/30">
            <TabsTrigger value="individual" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-rose-500">
              Individual
            </TabsTrigger>
            <TabsTrigger value="family" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-indigo-500">
              Family
            </TabsTrigger>
            <TabsTrigger value="society" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500">
              Society
            </TabsTrigger>
          </TabsList>

          {/* Individual Impact */}
          <TabsContent value="individual">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <Card className="overflow-hidden border-pink-500/30 bg-slate-900/50 backdrop-blur-sm mb-6">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1604881991720-f91add269bed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW50YWwlMjBoZWFsdGglMjBzdXBwb3J0fGVufDF8fHx8MTc2MjY5Njk5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Mental health support"
                    className="w-full h-64 object-cover"
                  />
                </Card>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 bg-gradient-to-br from-pink-500/10 to-rose-500/10 p-4 rounded-lg border border-pink-500/30">
                    <Brain className="w-8 h-8 text-pink-400 flex-shrink-0" />
                    <div>
                      <h4 className="text-lg text-pink-300 mb-2">Mental Health</h4>
                      <p className="text-gray-400 text-sm">85% of individuals with addiction suffer from co-occurring mental health disorders including depression, anxiety, and PTSD.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-4 rounded-lg border border-purple-500/30">
                    <Heart className="w-8 h-8 text-purple-400 flex-shrink-0" />
                    <div>
                      <h4 className="text-lg text-purple-300 mb-2">Physical Health</h4>
                      <p className="text-gray-400 text-sm">82% experience significant physical health deterioration including organ damage, chronic diseases, and reduced life expectancy.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/50 border-violet-500/30 p-6 backdrop-blur-sm">
                  <h3 className="text-2xl mb-4 text-pink-300">Key Individual Impacts</h3>
                  <ul className="space-y-3">
                    {[
                      { title: 'Cognitive Decline', stat: '75%', desc: 'Experience memory and concentration issues' },
                      { title: 'Emotional Instability', stat: '80%', desc: 'Struggle with mood regulation and emotional control' },
                      { title: 'Self-Esteem Issues', stat: '78%', desc: 'Report feelings of worthlessness and shame' },
                      { title: 'Career Decline', stat: '65%', desc: 'Face job loss or significant career setbacks' },
                      { title: 'Financial Ruin', stat: '70%', desc: 'Experience severe financial problems' },
                      { title: 'Legal Problems', stat: '45%', desc: 'Encounter legal issues related to addiction' }
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 pb-3 border-b border-gray-700 last:border-0">
                        <span className="text-pink-400 text-2xl flex-shrink-0">{item.stat}</span>
                        <div>
                          <div className="text-white">{item.title}</div>
                          <div className="text-sm text-gray-400">{item.desc}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Family Impact */}
          <TabsContent value="family">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <Card className="overflow-hidden border-purple-500/30 bg-slate-900/50 backdrop-blur-sm mb-6">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1588979355313-6711a095465f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjB0b2dldGhlcnxlbnwxfHx8fDE3NjI2Njk4NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Family together"
                    className="w-full h-64 object-cover"
                  />
                </Card>

                <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30 p-6 backdrop-blur-sm">
                  <h4 className="text-xl text-purple-300 mb-4">Family Statistics</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Relationship Breakdown</span>
                      <span className="text-2xl text-purple-400">88%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Children Affected</span>
                      <span className="text-2xl text-purple-400">92M+</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Financial Strain</span>
                      <span className="text-2xl text-purple-400">82%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Domestic Issues</span>
                      <span className="text-2xl text-purple-400">67%</span>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/50 border-violet-500/30 p-6 backdrop-blur-sm">
                  <h3 className="text-2xl mb-4 text-purple-300">Family-Wide Effects</h3>
                  <div className="space-y-4">
                    {[
                      {
                        icon: Heart,
                        title: 'Emotional Trauma',
                        desc: 'Family members experience anxiety, depression, and PTSD from living with addiction'
                      },
                      {
                        icon: DollarSign,
                        title: 'Financial Burden',
                        desc: 'Families lose an average of $50,000+ annually due to addiction-related costs'
                      },
                      {
                        icon: Users,
                        title: 'Relationship Breakdown',
                        desc: '88% of families experience severe relationship strain or complete breakdown'
                      },
                      {
                        icon: TrendingDown,
                        title: 'Children at Risk',
                        desc: 'Children of addicted parents are 8x more likely to develop addiction themselves'
                      }
                    ].map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <div key={i} className="flex items-start gap-4 p-4 bg-purple-500/5 rounded-lg border border-purple-500/20">
                          <Icon className="w-6 h-6 text-purple-400 flex-shrink-0" />
                          <div>
                            <h4 className="text-white mb-1">{item.title}</h4>
                            <p className="text-sm text-gray-400">{item.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Society Impact */}
          <TabsContent value="society">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <Card className="overflow-hidden border-blue-500/30 bg-slate-900/50 backdrop-blur-sm mb-6">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1625246433906-6cfa33544b31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzYyNzA1MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Community gathering"
                    className="w-full h-64 object-cover"
                  />
                </Card>

                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/30 p-4 text-center backdrop-blur-sm">
                    <div className="text-3xl text-blue-400 mb-1">$740B</div>
                    <div className="text-sm text-gray-400">Annual economic cost</div>
                  </Card>
                  <Card className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/30 p-4 text-center backdrop-blur-sm">
                    <div className="text-3xl text-indigo-400 mb-1">11.8M</div>
                    <div className="text-sm text-gray-400">Deaths per year</div>
                  </Card>
                  <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30 p-4 text-center backdrop-blur-sm">
                    <div className="text-3xl text-purple-400 mb-1">65%</div>
                    <div className="text-sm text-gray-400">Crime correlation</div>
                  </Card>
                  <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30 p-4 text-center backdrop-blur-sm">
                    <div className="text-3xl text-cyan-400 mb-1">78%</div>
                    <div className="text-sm text-gray-400">Productivity loss</div>
                  </Card>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/50 border-violet-500/30 p-6 backdrop-blur-sm">
                  <h3 className="text-2xl mb-4 text-blue-300">Societal Consequences</h3>
                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="text-white mb-2">Economic Impact</h4>
                      <p className="text-sm text-gray-400">Addiction costs society $740 billion annually in healthcare, crime, and lost workplace productivity. This exceeds the GDP of many nations.</p>
                    </div>
                    <div className="border-l-4 border-purple-500 pl-4">
                      <h4 className="text-white mb-2">Healthcare System Strain</h4>
                      <p className="text-sm text-gray-400">Emergency rooms report 30% of visits are addiction-related, overwhelming healthcare infrastructure and resources.</p>
                    </div>
                    <div className="border-l-4 border-pink-500 pl-4">
                      <h4 className="text-white mb-2">Crime and Safety</h4>
                      <p className="text-sm text-gray-400">65% of crimes are linked to substance abuse, affecting community safety and increasing incarceration rates.</p>
                    </div>
                    <div className="border-l-4 border-indigo-500 pl-4">
                      <h4 className="text-white mb-2">Workforce Impact</h4>
                      <p className="text-sm text-gray-400">Businesses lose $78 billion yearly due to absenteeism, reduced productivity, and workplace accidents.</p>
                    </div>
                    <div className="border-l-4 border-cyan-500 pl-4">
                      <h4 className="text-white mb-2">Social Fabric</h4>
                      <p className="text-sm text-gray-400">Communities face increased homelessness, child welfare cases, and social service demands due to addiction.</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
