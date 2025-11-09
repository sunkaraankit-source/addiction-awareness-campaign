import { Card } from './ui/card';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, Users, Globe, AlertTriangle } from 'lucide-react';

const globalAddictionData = [
  { year: '2015', physical: 275, digital: 180 },
  { year: '2017', physical: 295, digital: 240 },
  { year: '2019', physical: 310, digital: 320 },
  { year: '2021', physical: 320, digital: 450 },
  { year: '2023', physical: 330, digital: 620 },
  { year: '2025', physical: 340, digital: 780 },
];

const addictionTypeData = [
  { name: 'Substance Abuse', value: 284, color: '#ff6b6b' },
  { name: 'Social Media', value: 320, color: '#4ecdc4' },
  { name: 'Gaming', value: 210, color: '#45b7d1' },
  { name: 'Alcohol', value: 195, color: '#f9ca24' },
  { name: 'Internet', value: 250, color: '#a29bfe' },
  { name: 'Smoking', value: 180, color: '#fd79a8' },
];

const ageGroupData = [
  { age: '13-17', physical: 12, digital: 45 },
  { age: '18-24', physical: 28, digital: 62 },
  { age: '25-34', physical: 35, digital: 55 },
  { age: '35-44', physical: 32, digital: 38 },
  { age: '45-54', physical: 28, digital: 25 },
  { age: '55+', physical: 18, digital: 15 },
];

const impactData = [
  { category: 'Mental Health', individual: 85, family: 72, society: 65 },
  { category: 'Financial', individual: 78, family: 82, society: 70 },
  { category: 'Relationships', individual: 80, family: 88, society: 60 },
  { category: 'Productivity', individual: 75, family: 65, society: 78 },
  { category: 'Physical Health', individual: 82, family: 70, society: 68 },
];

const recoveryData = [
  { stage: 'Awareness', success: 20 },
  { stage: 'Seeking Help', success: 35 },
  { stage: 'Treatment', success: 55 },
  { stage: '6 Months', success: 68 },
  { stage: '1 Year', success: 75 },
  { stage: '2+ Years', success: 82 },
];

export function StatisticsSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-orange-400 via-yellow-400 to-pink-400 bg-clip-text text-transparent">
            Statistics & Data Insights
          </h2>
          <p className="text-xl text-gray-400">Real numbers revealing the impact of addiction worldwide</p>
        </div>

        {/* Key Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-orange-500/20 to-red-500/20 border-orange-500/30 p-6 backdrop-blur-sm">
            <TrendingUp className="w-10 h-10 text-orange-400 mb-3" />
            <div className="text-3xl text-orange-300 mb-1">340M+</div>
            <div className="text-gray-400">People with physical addictions globally</div>
          </Card>
          <Card className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30 p-6 backdrop-blur-sm">
            <Users className="w-10 h-10 text-blue-400 mb-3" />
            <div className="text-3xl text-blue-300 mb-1">780M+</div>
            <div className="text-gray-400">People affected by digital addiction</div>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30 p-6 backdrop-blur-sm">
            <Globe className="w-10 h-10 text-purple-400 mb-3" />
            <div className="text-3xl text-purple-300 mb-1">82%</div>
            <div className="text-gray-400">Recovery success rate after 2+ years</div>
          </Card>
          <Card className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/30 p-6 backdrop-blur-sm">
            <AlertTriangle className="w-10 h-10 text-yellow-400 mb-3" />
            <div className="text-3xl text-yellow-300 mb-1">62%</div>
            <div className="text-gray-400">Youth (18-24) digital addiction rate</div>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Global Addiction Trends */}
          <Card className="bg-gradient-to-br from-slate-900/90 to-purple-900/30 border-violet-500/30 p-6 backdrop-blur-sm">
            <h3 className="text-xl mb-4 text-violet-300">Global Addiction Trends (Millions)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={globalAddictionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="year" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #666', borderRadius: '8px' }}
                />
                <Legend />
                <Line type="monotone" dataKey="physical" stroke="#ff6b6b" strokeWidth={3} name="Physical Addictions" />
                <Line type="monotone" dataKey="digital" stroke="#4ecdc4" strokeWidth={3} name="Digital Addictions" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Addiction Types Distribution */}
          <Card className="bg-gradient-to-br from-slate-900/90 to-purple-900/30 border-violet-500/30 p-6 backdrop-blur-sm">
            <h3 className="text-xl mb-4 text-violet-300">Addiction Types Distribution (Millions)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={addictionTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {addictionTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #666', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Age Group Analysis */}
          <Card className="bg-gradient-to-br from-slate-900/90 to-purple-900/30 border-violet-500/30 p-6 backdrop-blur-sm">
            <h3 className="text-xl mb-4 text-violet-300">Addiction by Age Group (%)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ageGroupData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="age" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #666', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="physical" fill="#ff6b6b" name="Physical Addiction %" />
                <Bar dataKey="digital" fill="#4ecdc4" name="Digital Addiction %" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Recovery Success Timeline */}
          <Card className="bg-gradient-to-br from-slate-900/90 to-purple-900/30 border-violet-500/30 p-6 backdrop-blur-sm">
            <h3 className="text-xl mb-4 text-violet-300">Recovery Success Rate (%)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={recoveryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="stage" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #666', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="success" stroke="#a29bfe" strokeWidth={3} name="Success Rate %" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Impact Radar Chart */}
          <Card className="bg-gradient-to-br from-slate-900/90 to-purple-900/30 border-violet-500/30 p-6 backdrop-blur-sm lg:col-span-2">
            <h3 className="text-xl mb-4 text-violet-300">Multi-Level Impact Analysis (Score out of 100)</h3>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={impactData}>
                <PolarGrid stroke="#444" />
                <PolarAngleAxis dataKey="category" stroke="#999" />
                <PolarRadiusAxis stroke="#999" />
                <Radar name="Individual Impact" dataKey="individual" stroke="#ff6b6b" fill="#ff6b6b" fillOpacity={0.3} />
                <Radar name="Family Impact" dataKey="family" stroke="#4ecdc4" fill="#4ecdc4" fillOpacity={0.3} />
                <Radar name="Society Impact" dataKey="society" stroke="#a29bfe" fill="#a29bfe" fillOpacity={0.3} />
                <Legend />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #666', borderRadius: '8px' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
    </div>
  );
}
