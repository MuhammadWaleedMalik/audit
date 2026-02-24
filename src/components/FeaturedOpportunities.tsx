interface Job {
  title: string;
  company: string;
  logo: string;
  salary: string;
  location: string;
  workType: string;
}

function FeaturedOpportunities() {
  const jobs: Job[] = [
    {
      title: 'Senior Auditor (Financial Audit)',
      company: 'National Audit Office',
      logo: 'https://www.careersinaudit.com/_resx/imageresource/ced14224d06265ce3894d9982980b69868540147-2004-1484-120-60-0',
      salary: '£53,000',
      location: 'Newcastle',
      workType: 'Remote Working'
    },
    {
      title: 'Audit Manager',
      company: 'Government Internal Audit Agency',
      logo: 'https://www.careersinaudit.com/_resx/imageresource/5d4df5c769c2c675db50e850e2bb1d80a54aec0c-2004-73-120-60-0',
      salary: '£52,411 to £72,017',
      location: 'Birmingham, Bristol, Bootle, Croydon, Leeds, Manchester, Newcastle, Reading and Swansea',
      workType: 'Remote Working'
    },
    {
      title: 'Privacy Lead -Data Separation Project',
      company: 'MAYS',
      logo: 'https://www.careersinaudit.com/_resx/imageresource/2f65f216a1a9c5456c531fcce9467a16d4af5b66-2004-77-120-60-0',
      salary: '£600 to £700 Per Day',
      location: 'Various locations across UK -Hybrid working',
      workType: 'Remote Working'
    },
    {
      title: 'Compliance Officer',
      company: 'Cambridge University Press & Assessment',
      logo: 'https://www.careersinaudit.com/_resx/imageresource/81734a1235a00025f0c79ec6c19c7beb5e2e3ff5-2004-68-120-60-0',
      salary: '£26,000 to £32,600',
      location: 'Cambridge',
      workType: 'Remote Working'
    }
  ];

  return (
    <section className="bg-[#2d3e50] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Featured Opportunities</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {jobs.map((job, index) => (
            <div key={index} className="bg-white rounded-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-4">
                <img
                  src={job.logo}
                  alt={job.company}
                  className="h-16 object-contain"
                />
              </div>

              <h3 className="text-lg font-bold text-gray-900 text-center mb-3 min-h-[56px]">
                {job.title}
              </h3>

              <div className="text-center space-y-2">
                <p className="text-sm font-semibold text-gray-700">{job.salary}</p>
                <p className="text-sm text-gray-600">{job.location}</p>
                <p className="text-sm text-gray-500">{job.workType}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedOpportunities;
