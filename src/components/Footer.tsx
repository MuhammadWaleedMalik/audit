import { Linkedin } from 'lucide-react';

function Footer() {
  return (
    <footer className="w-full">
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Get relevant career advice for your next big move.</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Elevate Your Audit Career</h3>
              <p className="text-gray-700 mb-6">
                Beyond job listings, CIG provides the tools, insights, and expert advice you need to secure your next promotion or transition into a specialist role.
              </p>
              <button className="bg-[#0066cc] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#0052a3] transition-colors">
                Explore Career Hub
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border border-gray-300 rounded-lg p-6 text-center">
                <h4 className="font-semibold text-gray-900 mb-2">Job Interview Tips</h4>
                <p className="text-sm text-gray-600">Master Every Interview Like a Pro.</p>
              </div>
              <div className="border border-gray-300 rounded-lg p-6 text-center">
                <h4 className="font-semibold text-gray-900 mb-2">Industry Surveys</h4>
                <p className="text-sm text-gray-600">Discover the Trends Shaping Your Future.</p>
              </div>
              <div className="border border-gray-300 rounded-lg p-6 text-center">
                <h4 className="font-semibold text-gray-900 mb-2">Real Life Career Stories</h4>
                <p className="text-sm text-gray-600">Inspiring Journeys from Real Professionals.</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-200 py-12 px-8 rounded-lg text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Recruit with Confidence.</h3>
            <p className="text-gray-700 mb-6">Claim Your 10 Job Postings and Reach Quality Candidates Today.</p>
            <button className="bg-[#5eb3d6] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#4a9fb8] transition-colors">
              Get in touch
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#1a2d42] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
            <div>
              <img
                src="https://www.careersinaudit.com/_resx/storage/822c7082-i2004/logo-footer.webp"
                alt="CIG Logo"
                className="h-20 mb-4"
              />
              <p className="text-gray-300 text-sm">The global hub for audit, risk and compliance jobs.</p>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-sm uppercase">Job Seekers</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 text-sm hover:text-white transition-colors">Search All Jobs</a></li>
                <li><a href="#" className="text-gray-300 text-sm hover:text-white transition-colors">Register</a></li>
                <li><a href="#" className="text-gray-300 text-sm hover:text-white transition-colors">CV Advice</a></li>
                <li><a href="#" className="text-gray-300 text-sm hover:text-white transition-colors">Alerts</a></li>
                <li><a href="#" className="text-gray-300 text-sm hover:text-white transition-colors">Search by Employer</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-sm uppercase">Employers</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 text-sm hover:text-white transition-colors">Post a Job</a></li>
                <li><a href="#" className="text-gray-300 text-sm hover:text-white transition-colors">Employer Hub</a></li>
                <li><a href="#" className="text-gray-300 text-sm hover:text-white transition-colors">Employer Login</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-sm uppercase">About CIG</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 text-sm hover:text-white transition-colors">Our Story</a></li>
                <li><a href="#" className="text-gray-300 text-sm hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-gray-300 text-sm hover:text-white transition-colors">Terms & Privacy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-sm uppercase">Connect</h4>
              <p className="text-gray-300 text-sm mb-4">Follow us for the latest industry updates.</p>
              <a href="#" className="inline-flex items-center justify-center w-10 h-10 bg-gray-600 rounded-full hover:bg-gray-500 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="border-t border-gray-600 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-xs">
              <p>© 2025-2026 Careers In Group. JobBoard.com software by Hubbard</p>
              <div className="flex gap-4 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Sitemap</a>
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Preferences</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
