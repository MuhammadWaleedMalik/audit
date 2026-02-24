import Header from '../components/Header';
import Footer from '../components/Footer';
import FeaturedEmployers from '../components/FeaturedEmployers';

export default function EmployerHub() {
    return (
        <div className="min-h-screen bg-white">
            <Header />
            <main className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold text-[#1e3a5f] mb-8">Employer Hub</h1>
                    <FeaturedEmployers />
                </div>
            </main>
            <Footer />
        </div>
    );
}
