interface JobCategory {
  title: string;
  icon: string;
}

function JobCategories() {
  const categories: JobCategory[] = [
    {
      title: 'Audit Jobs',
      icon: 'https://www.careersinaudit.com/_resx/storage/822c7082-i2004/icons/circle-audit.webp'
    },
    {
      title: 'Risk Jobs',
      icon: 'https://www.careersinaudit.com/_resx/storage/822c7082-i2004/icons/circle-risk.webp'
    },
    {
      title: 'Compliance Jobs',
      icon: 'https://www.careersinaudit.com/_resx/storage/822c7082-i2004/icons/circle-compliance.webp'
    },
    {
      title: 'Data Jobs',
      icon: 'https://www.careersinaudit.com/_resx/storage/822c7082-i2004/icons/circle-data.webp'
    },
    {
      title: 'ESG Jobs',
      icon: 'https://www.careersinaudit.com/_resx/storage/822c7082-i2004/icons/circle-esg.webp'
    },
    {
      title: 'Cyber Jobs',
      icon: 'https://www.careersinaudit.com/_resx/storage/822c7082-i2004/icons/circle-cyber.webp'
    }
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
          Explore your options.
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="flex flex-col items-center group cursor-pointer">
              <div className="mb-4 transform transition-transform group-hover:scale-110">
                <img
                  src={category.icon}
                  alt={category.title}
                  className="w-32 h-32 object-contain"
                />
              </div>
              <button className="px-6 py-2 bg-[#00589c] text-white font-semibold rounded-full hover:bg-[#004377] transition-colors">
                {category.title}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default JobCategories;
