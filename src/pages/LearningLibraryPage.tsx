
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlayCircle, BookOpen } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/Footer';

const LearningLibraryPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-24">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <BookOpen className="h-12 w-12 text-[#004aad] mr-3" />
              <h1 className="text-4xl font-bold text-[#004aad]">Learning Library</h1>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your comprehensive knowledge bank of BIDBridgeVen tutorials, training videos, and educational resources to help you master government procurement.
            </p>
          </div>

          {/* Featured Videos Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#004aad] mb-6">Getting Started Videos</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {/* First Video */}
              <Card className="bg-white shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg text-[#004aad] flex items-center gap-2">
                    <PlayCircle className="h-5 w-5" />
                    Streamlining Your Proposal Process with BidBridgeVen
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video mb-4">
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/1IPZjBvWBqk"
                      title="Streamlining Your Proposal Process with BidBridgeVen"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="rounded-lg"
                    ></iframe>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Learn how to streamline your proposal process using BIDBridgeVen's powerful features and tools.
                  </p>
                </CardContent>
              </Card>

              {/* Second Video */}
              <Card className="bg-white shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg text-[#004aad] flex items-center gap-2">
                    <PlayCircle className="h-5 w-5" />
                    Mastering Team Sync and Project Sync for Success 🚀
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video mb-4">
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/Xf2s6O15Ys0"
                      title="Mastering Team Sync and Project Sync for Success"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="rounded-lg"
                    ></iframe>
                  </div>
                  <p className="text-gray-600 text-sm">
                    In this video, you'll learn how to use the Team Sync and Project Sync tools inside your new dashboard.
                  </p>
                </CardContent>
              </Card>

              {/* Third Video */}
              <Card className="bg-white shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg text-[#004aad] flex items-center gap-2">
                    <PlayCircle className="h-5 w-5" />
                    Your AI Dashboard: Insights and Benefits for Project Management
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video mb-4">
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/VIkO0LqpKa4"
                      title="Your AI Dashboard: Insights and Benefits for Project Management"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="rounded-lg"
                    ></iframe>
                  </div>
                  <p className="text-gray-600 text-sm">
                    In this video, you'll explore the benefits of your AI dashboard and how it connects directly to your Bid Outcome Tracker, which automatically pulls data from your Project Sync.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Additional Resources Placeholder */}
          <Card className="bg-blue-50 border-[#004aad]">
            <CardContent className="text-center py-12">
              <BookOpen className="h-20 w-20 text-[#004aad] mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-[#004aad] mb-4">
                Knowledge Base Expanding
              </h3>
              <p className="text-gray-700 max-w-2xl mx-auto">
                We're continuously adding new educational content to help you succeed with government procurement. 
                Check back regularly for new videos, tutorials, and expert tips on using BIDBridgeVen effectively.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LearningLibraryPage;
