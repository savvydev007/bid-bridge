
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/navbar';
import Footer from '@/components/Footer';

const TermsOfServicePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-32 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-[#004aad] mb-4">
              Terms of Service
            </h1>
            <p className="text-lg text-gray-600">
              Please read these terms carefully before using our platform.
            </p>
          </div>

          <Card className="shadow-lg">
            <CardContent className="p-8 md:p-12">
              <div className="prose prose-lg max-w-none text-left">
                <p className="text-sm text-gray-500 mb-8">
                  <strong>Effective Date:</strong> September 13, 2025
                </p>

                <p className="text-gray-700 mb-8">
                  Welcome to BIDBridgeVen™ ("Platform"), a service provided by CTC Global Solutions Corporation 
                  ("we," "us," or "our"). These Terms of Service ("Terms") govern your access to and use of the 
                  BIDBridgeVen™ web-based software-as-a-service solution. By using BIDBridgeVen™, you agree to be 
                  bound by these Terms.
                </p>
                
                <p className="text-gray-700 mb-8 font-medium">
                  If you do not agree to these Terms, do not use the platform.
                </p>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    1. Account Registration & Eligibility
                  </h2>
                  <p className="text-gray-700 mb-4">To use BIDBridgeVen™, you must:</p>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>Be at least 18 years old</li>
                    <li>Provide accurate, complete account information</li>
                    <li>Be authorized to act on behalf of the business you register (if applicable)</li>
                  </ul>
                  <p className="text-gray-700 mt-4">
                    You are responsible for maintaining the security of your account credentials.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    2. Services Provided
                  </h2>
                  <p className="text-gray-700 mb-4">BIDBridgeVen™ allows users to:</p>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>Upload and manage RFPs, RFQs, RFI and other as well as SBIR grant solicitations</li>
                    <li>Auto-generate proposal content and action plans</li>
                    <li>Collaborate with team members</li>
                    <li>Track submission readiness and deadlines</li>
                  </ul>
                  <p className="text-gray-700 mt-4">
                    We reserve the right to enhance, modify, or discontinue features at any time.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    3. Subscription Plans & Billing
                  </h2>
                  <p className="text-gray-700 mb-4">
                    Access to BIDBridgeVen™ requires a paid subscription unless you are using a free trial. 
                    Subscription details (features, pricing, usage limits) are outlined on our pricing page.
                  </p>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li><strong>Billing:</strong> Recurring monthly or annual billing based on your selected plan.</li>
                    <li><strong>Renewal:</strong> Subscriptions automatically renew unless canceled before the renewal date.</li>
                    <li><strong>Cancellation:</strong> You may cancel at any time from your account settings. No refunds are issued for unused time after cancellation unless stated otherwise in our refund policy.</li>
                    <li><strong>Overages:</strong> If your usage exceeds plan limits (e.g., number of bids analyzed), additional charges may apply.</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    4. Acceptable Use
                  </h2>
                  <p className="text-gray-700 mb-4">You agree not to:</p>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>Upload unlawful, harmful, or copyrighted material without permission</li>
                    <li>Share your account with others outside your organization</li>
                    <li>Attempt to reverse-engineer or interfere with the platform</li>
                    <li>Use the platform for fraudulent or unethical business practices</li>
                  </ul>
                  <p className="text-gray-700 mt-4">
                    We reserve the right to suspend or terminate accounts that violate these Terms.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    5. Intellectual Property
                  </h2>
                  <p className="text-gray-700 mb-4">
                    BIDBridgeVen™ and all related content, code, branding, and features are the intellectual 
                    property of CTC Global Solutions Corporation. You retain ownership of the documents and 
                    data you upload.
                  </p>
                  <p className="text-gray-700">
                    You may not copy, resell, or redistribute the platform or any part of it without our written consent.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    6. Data & Privacy
                  </h2>
                  <p className="text-gray-700 mb-4">
                    Your data is processed according to our Privacy Policy. You retain ownership of your 
                    uploaded content and can export it at any time.
                  </p>
                  <p className="text-gray-700">
                    We do not sell your data and take security seriously. However, you are responsible for 
                    protecting your login and ensuring team members follow best practices.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    7. Availability & Maintenance
                  </h2>
                  <p className="text-gray-700">
                    We strive to provide 99.9% uptime. However, occasional downtime may occur for maintenance, 
                    upgrades, or unforeseen issues. We are not liable for losses resulting from outages.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    8. Disclaimers
                  </h2>
                  <p className="text-gray-700">
                    BIDBridgeVen™ is provided "as-is" and "as available." We do not guarantee that using the 
                    platform will result in winning any bids or contracts. You are responsible for reviewing 
                    all generated content and ensuring it meets submission requirements.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    9. Limitation of Liability
                  </h2>
                  <p className="text-gray-700 mb-4">
                    To the fullest extent permitted by law, CTC Global Solutions Corporation shall not be liable for:
                  </p>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>Any indirect, incidental, or consequential damages</li>
                    <li>Any loss of revenue, contracts, or opportunities</li>
                    <li>Any damages exceeding the total amount you paid to us in the past 12 months</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    10. Termination
                  </h2>
                  <p className="text-gray-700">
                    You may stop using BIDBridgeVen™ at any time. We reserve the right to suspend or terminate 
                    your access if you violate these Terms or use the platform in a harmful or unlawful way.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    11. Modifications to These Terms
                  </h2>
                  <p className="text-gray-700">
                    We may update these Terms occasionally. When we do, we'll notify you by email or via the 
                    platform. Continued use of BIDBridgeVen™ after changes take effect means you accept the new terms.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    12. Governing Law
                  </h2>
                  <p className="text-gray-700">
                    These Terms are governed by the laws of the State of Indiana, without regard to conflict of 
                    law principles. Any disputes shall be resolved in state or federal courts located in Indiana.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    13. Contact
                  </h2>
                  <p className="text-gray-700">Questions? Contact us at:</p>
                  <div className="mt-4 p-4 bg-[#f8f9fa] rounded-lg border-l-4 border-[#007bff]">
                    <p className="font-semibold text-[#004aad]">CTC Global Solutions Corporation</p>
                    <p className="text-gray-700">
                      Email:{' '}
                      <a 
                        href="mailto:support@ctcglobalsolutions.com" 
                        className="text-[#007bff] hover:text-[#0056b3] underline"
                      >
                        support@ctcglobalsolutions.com
                      </a>
                    </p>
                  </div>
                </section>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TermsOfServicePage;
