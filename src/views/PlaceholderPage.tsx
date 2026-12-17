import Header from '../components/Header';
import Footer from '../components/Footer';

export default function PlaceholderPage({ title }: { title: string }) {
    return (
        <div className="min-h-screen bg-white">
            <Header />
            <main className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl font-bold text-[#1e3a5f] mb-6">{title}</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        This page is currently under development. Please check back soon for updates on our {title.toLowerCase()} section.
                    </p>
                    <div className="mt-10">
                        <div className="inline-block p-8 bg-blue-50 rounded-2xl border border-blue-100">
                            <div className="animate-pulse flex space-x-4">
                                <div className="rounded-full bg-blue-200 h-10 w-10"></div>
                                <div className="flex-1 space-y-6 py-1">
                                    <div className="h-2 bg-blue-200 rounded"></div>
                                    <div className="space-y-3">
                                        <div className="grid grid-cols-3 gap-4">
                                            <div className="h-2 bg-blue-200 rounded col-span-2"></div>
                                            <div className="h-2 bg-blue-200 rounded col-span-1"></div>
                                        </div>
                                        <div className="h-2 bg-blue-200 rounded"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
