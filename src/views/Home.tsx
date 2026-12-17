import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturedOpportunities from '../components/FeaturedOpportunities';
import JobCategories from '../components/JobCategories';
import FeaturedEmployers from '../components/FeaturedEmployers';
import CareersSection from '../components/CareersSection';
import InsightsSection from '../components/InsightsSection';
import Footer from '../components/Footer';

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FeaturedOpportunities />
      <JobCategories />
      <FeaturedEmployers />
      <CareersSection />
      <InsightsSection />
      <Footer />
    </div>
  );
}

export default Home;
