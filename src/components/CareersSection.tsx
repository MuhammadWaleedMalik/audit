function CareersSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Careers That Match Your Ambition
            </h2>
            <p className="text-lg text-gray-700 mb-2">
              Discover your ideal role with <span className="font-bold">Careers In Group</span>. Browse the latest{' '}
              <span className="font-bold">Audit, Risk, Compliance, Data, ESG and Cyber Security</span>{' '}
              opportunities, all in one place.
            </p>
          </div>

          <div className="flex flex-col gap-4 min-w-[280px]">
            <button className="px-8 py-3 bg-[#2d3e50] text-white font-semibold rounded-full hover:bg-[#1e2d3f] transition-colors">
              Register Now
            </button>
            <button className="px-8 py-3 bg-[#2d3e50] text-white font-semibold rounded-full hover:bg-[#1e2d3f] transition-colors">
              Submit Your CV
            </button>
            <button className="px-8 py-3 bg-[#2d3e50] text-white font-semibold rounded-full hover:bg-[#1e2d3f] transition-colors">
              Set up a Job Alert
            </button>
            <button className="px-8 py-3 bg-[#2d3e50] text-white font-semibold rounded-full hover:bg-[#1e2d3f] transition-colors">
              Post a Job
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CareersSection;
