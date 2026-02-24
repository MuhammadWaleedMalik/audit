import { Search } from 'lucide-react';

function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 min-h-[500px] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{
          backgroundImage: 'url(https://www.careersinaudit.com/_resx/imageresource/1e6d197f6ba5a2d5f885621192b979a7af0efb6b-2004-1577-0-0-0)',
          backgroundBlendMode: 'overlay'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="text-right mb-8">
          <h1 className="text-2xl font-semibold text-white mb-2">Find Your Path</h1>
          <h2 className="text-3xl font-bold text-white">Build Your Future</h2>
        </div>

        <div className="text-center mb-12">
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
            The world's leading jobs in Audit, Risk, and Compliance.
          </h3>
          <p className="text-xl text-white">
            Connect with top-tier firms and discover roles that redefine financial integrity and governance.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <p className="text-white text-lg mb-4">Search jobs by keyword, sector or location</p>
          <div className="flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder="Keywords"
              className="flex-1 px-4 py-3 rounded-md border-none focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <select
              className="flex-1 px-4 py-3 rounded-md border-none focus:outline-none focus:ring-2 focus:ring-blue-400"
              defaultValue="China"
            >
              <option>China</option>
              <option>United Kingdom</option>
              <option>United States</option>
              <option>Europe</option>
            </select>
            <input
              type="text"
              placeholder="Location"
              className="flex-1 px-4 py-3 rounded-md border-none focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button className="px-8 py-3 bg-[#4a9fd8] text-white font-semibold rounded-md hover:bg-[#3a8dc8] transition-colors flex items-center justify-center gap-2">
              <Search size={20} />
              Search
            </button>
          </div>
          <div className="mt-3">
            <button className="text-white text-sm hover:underline">
              Advanced Job Search &gt;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
