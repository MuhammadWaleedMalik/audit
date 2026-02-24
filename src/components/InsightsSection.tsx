import { ArrowRight } from 'lucide-react';

interface Insight {
  title: string;
  description: string;
  image: string;
}

function InsightsSection() {
  const insights: Insight[] = [
    {
      title: "From Cows to Compliance: Ian Sadler's Squiggly Career in Outsourcing",
      description: "If you had asked a young Ian Sadler what he wanted to be when he grew up, Head of Global Outsourcing would not have made the list. Yet was the first answer, until the reality of chilly fields at 3am, a perpetual aroma of manure and a less than pleasant boss made him rethink life choices. Cue a ...",
      image: 'https://www.careersinaudit.com/_resx/imageresource/f9e89bf6e63b040af9ddaf05503620230060803e-2004-1541-1520-5000-0'
    },
    {
      title: 'Survey Results: Stay or Go?',
      description: "For the past 16 years, CareersinAudit.com and the Careers In Group specialist job boards have commissioned bespoke annual research investigating different issues affecting professionals working in the Audit & Governance industries. The latest survey, conducted in partnership with Barclay Simpson, ...",
      image: 'https://www.careersinaudit.com/_resx/imageresource/012e43de4a9590ec442f3849698e2425b68d90ef-2004-1469-1520-5000-0'
    },
    {
      title: 'Survey Results: GenAI - Friend or Foe?',
      description: "Since 2008, CareersinAudit.com and the Careers In Group specialist job boards have commissioned bespoke research looking at different aspects of the Audit & Governance industry and issues affecting professionals working in these areas. Our latest 2025 survey, conducted in partnership with Barclay ...",
      image: 'https://www.careersinaudit.com/_resx/imageresource/93274c85dc82f6ab9c28493a59e8133d5218b6f3-2004-1471-1520-5000-0'
    }
  ];

  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
          Our Insights
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={insight.image}
                  alt={insight.title}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[56px]">
                  {insight.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-4">
                  {insight.description}
                </p>
                <button className="inline-flex items-center gap-2 px-6 py-2 bg-[#2d3e50] text-white font-semibold rounded-full hover:bg-[#1e2d3f] transition-colors">
                  View
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InsightsSection;
