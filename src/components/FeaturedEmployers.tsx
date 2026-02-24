interface Employer {
  name: string;
  logo: string;
}

function FeaturedEmployers() {
  const employers: Employer[] = [
    {
      name: 'Sumitomo Corporation Europe Limited',
      logo: 'https://www.careersinaudit.com/_resx/imageresource/5573202f9a28790708b6fabd655176c41ce5c259-2004-1591-120-60-0'
    },
    {
      name: 'HM Revenue & Customs (HMRC)',
      logo: 'https://www.careersinaudit.com/_resx/imageresource/5e08cc1d7f2955adf2738eb1f916ccff92605c70-2004-1467-120-60-0'
    },
    {
      name: 'Ellacotts',
      logo: 'https://www.careersinaudit.com/_resx/imageresource/57078887f6edee8b8dac2a14e2ee2e034f7f3882-2004-1593-120-60-0'
    },
    {
      name: 'Cambridge University Press & Assessment',
      logo: 'https://www.careersinaudit.com/_resx/imageresource/81734a1235a00025f0c79ec6c19c7beb5e2e3ff5-2004-68-120-60-0'
    },
    {
      name: 'Allianz Partners',
      logo: 'https://www.careersinaudit.com/_resx/imageresource/75a2281c94b3d7a8c753a0774777e9273aa072fe-2004-1480-120-60-0'
    }
  ];

  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">
          Meet Our Featured Employers
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Explore the culture, mission, and career paths at the world's most sought-after firms in the Audit and Risk sector.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {employers.slice(0, 4).map((employer, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 hover:shadow-xl transition-shadow cursor-pointer flex flex-col items-center justify-center min-h-[200px]"
            >
              <img
                src={employer.logo}
                alt={employer.name}
                className="max-h-16 mb-4 object-contain"
              />
              <h3 className="text-center font-bold text-gray-900 text-sm">
                {employer.name}
              </h3>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <div className="bg-white rounded-lg p-8 hover:shadow-xl transition-shadow cursor-pointer flex flex-col items-center justify-center min-h-[200px] w-full max-w-md">
            <img
              src={employers[4].logo}
              alt={employers[4].name}
              className="max-h-16 mb-4 object-contain"
            />
            <h3 className="text-center font-bold text-gray-900 text-sm">
              {employers[4].name}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedEmployers;
