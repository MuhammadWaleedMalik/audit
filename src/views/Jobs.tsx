import Header from '../components/Header';
import Footer from '../components/Footer';
import FeaturedOpportunities from '../components/FeaturedOpportunities';

export default function Jobs() {
    return (
        <div className="min-h-screen bg-white">
            <Header />
            <main className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold text-[#1e3a5f] mb-8">Explore Jobs</h1>
                    <FeaturedOpportunities />
                </div>
            </main>
            <Footer />
        </div>
    );
}
