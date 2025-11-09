import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Heart } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    { icon: Facebook, name: 'Facebook', url: 'https://facebook.com/breakfreecampaign' },
    { icon: Twitter, name: 'Twitter', url: 'https://twitter.com/breakfreecampaign' },
    { icon: Instagram, name: 'Instagram', url: 'https://instagram.com/breakfreecampaign' },
    { icon: Linkedin, name: 'LinkedIn', url: 'https://linkedin.com/company/breakfreecampaign' },
    { icon: Youtube, name: 'YouTube', url: 'https://youtube.com/@breakfreecampaign' }
  ];

  const quickLinks = [
    { title: 'About Us', url: '#about' },
    { title: 'Our Mission', url: '#mission' },
    { title: 'Get Involved', url: '#involved' },
    { title: 'Donate', url: '#donate' },
    { title: 'Events', url: '#events' },
    { title: 'Blog', url: '#blog' }
  ];

  const resources = [
    { title: 'Help Center', url: '#help' },
    { title: 'Treatment Finder', url: '#treatment' },
    { title: 'Support Groups', url: '#groups' },
    { title: 'Educational Materials', url: '#education' },
    { title: 'Research & Data', url: '#research' },
    { title: 'Success Stories', url: '#stories' }
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 border-t border-violet-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Campaign Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 flex items-center justify-center">
                <span className="text-white text-xl">🛡️</span>
              </div>
              <h3 className="text-xl bg-gradient-to-r from-orange-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
                Break Free Campaign
              </h3>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Dedicated to raising awareness about addiction and promoting healthier living through ethical awareness and responsible behavior.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-violet-400" />
                <span>Global Headquarters, Worldwide</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-violet-400" />
                <span>info@breakfreecampaign.org</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-violet-400" />
                <span>1-800-BREAK-FREE</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg mb-4 text-violet-300">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.url} 
                    className="text-gray-400 hover:text-violet-400 transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-violet-400"></span>
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg mb-4 text-violet-300">Resources</h4>
            <ul className="space-y-2">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a 
                    href={resource.url} 
                    className="text-gray-400 hover:text-violet-400 transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-violet-400"></span>
                    {resource.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="text-lg mb-4 text-violet-300">Stay Connected</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to our newsletter for updates, resources, and stories of hope.
            </p>
            <div className="flex gap-2 mb-6">
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-1 px-3 py-2 bg-slate-900 border border-violet-500/30 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg text-white text-sm hover:from-violet-600 hover:to-purple-600 transition-all">
                Join
              </button>
            </div>
            <h5 className="text-sm mb-3 text-gray-400">Follow Us</h5>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/30 flex items-center justify-center hover:from-violet-500 hover:to-purple-500 transition-all group"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5 text-violet-400 group-hover:text-white transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Emergency Banner */}
        <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/50 rounded-lg p-4 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Phone className="w-6 h-6 text-red-400" />
              <div>
                <h5 className="text-red-300">Crisis Support Available 24/7</h5>
                <p className="text-sm text-gray-400">If you or someone you know needs immediate help</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 text-sm">
              <div className="text-center">
                <div className="text-red-400">SAMHSA Helpline</div>
                <div className="text-white text-lg">1-800-662-4357</div>
              </div>
              <div className="text-center">
                <div className="text-red-400">Crisis Text Line</div>
                <div className="text-white text-lg">Text HOME to 741741</div>
              </div>
              <div className="text-center">
                <div className="text-red-400">Suicide Prevention</div>
                <div className="text-white text-lg">988</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-violet-500/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              <p className="flex items-center gap-2 justify-center md:justify-start">
                Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> by the Break Free Campaign Team
              </p>
              <p className="mt-1">© 2025 Break Free Campaign. All rights reserved.</p>
            </div>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#privacy" className="hover:text-violet-400 transition-colors">Privacy Policy</a>
              <a href="#terms" className="hover:text-violet-400 transition-colors">Terms of Use</a>
              <a href="#accessibility" className="hover:text-violet-400 transition-colors">Accessibility</a>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 pt-6 border-t border-violet-500/20">
          <p className="text-xs text-gray-500 text-center">
            <strong>Disclaimer:</strong> This website provides general information about addiction and recovery. 
            It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice 
            of qualified health providers with questions you may have regarding addiction or mental health conditions. 
            In case of emergency, call 911 or your local emergency services immediately.
          </p>
        </div>
      </div>
    </footer>
  );
}
