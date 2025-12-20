
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16 border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">CustomerHub</h3>
            <p className="text-gray-400 leading-relaxed max-w-md">
              The industry standard for customer engagement. Our mission is to provide businesses with the clarity they need to foster long-term relationships and drive exponential growth.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest">Resources</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Developer API</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Center</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">System Status</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest">Contact</h3>
            <ul className="space-y-4">
              <li className="flex flex-col">
                <span className="text-xs text-gray-500">Email</span>
                <span className="text-gray-300">support@customerhub.io</span>
              </li>
              <li className="flex flex-col">
                <span className="text-xs text-gray-500">HQ</span>
                <span className="text-gray-300">San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; 2025 CustomerHub. All intellectual property reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
