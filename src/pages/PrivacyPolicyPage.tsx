import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/navbar';
import Footer from '@/components/Footer';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-32 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-[#004aad] mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-600">
              Your privacy is important to us. Learn how we protect your information.
            </p>
          </div>

          <Card className="shadow-lg">
            <CardContent className="p-8 md:p-12">
              <div className="prose prose-lg max-w-none text-left">
                <p className="text-sm text-gray-500 mb-8">
                  <strong>Effective Date:</strong> September 13, 2024
                </p>

                <p className="text-gray-700 mb-8">
                  CTC Global Solutions Corporation ("we," "us," or "our") is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, and safeguard your information when you use 
                  BIDBridgeVen™ ("the Platform"), our software-as-a-service (SaaS) tool designed to simplify the 
                  government bidding and procurement process for small businesses.
                </p>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    1. Information We Collect
                  </h2>
                  <p className="text-gray-700 mb-4">
                    We may collect the following categories of personal and business information:
                  </p>
                  
                  <h3 className="text-xl font-semibold text-[#004aad] mb-3">
                    a. Information You Provide
                  </h3>
                  <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                    <li>Business profile details (e.g., business name, address, EIN, DUNS/CAGE, certifications)</li>
                    <li>Contact information (e.g., name, email, phone number)</li>
                    <li>Login credentials</li>
                    <li>Uploaded documents, including RFPs, proposals, and internal documents</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-[#004aad] mb-3">
                    b. Automatically Collected Information
                  </h3>
                  <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                    <li>Browser and device type</li>
                    <li>IP address</li>
                    <li>Usage data (e.g., pages visited, time spent, features used)</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    2. How We Use Your Information
                  </h2>
                  <p className="text-gray-700 mb-4">We use your information to:</p>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>Operate and improve the BIDBridgeVen™ platform</li>
                    <li>Analyze bid documents and generate project-specific outputs</li>
                    <li>Provide customer support and respond to inquiries</li>
                    <li>Communicate updates, alerts, and service changes</li>
                    <li>Ensure security and prevent fraud</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    3. Data Sharing and Disclosure
                  </h2>
                  <p className="text-gray-700 mb-4">
                    We do not sell or rent your personal data. We may share data only:
                  </p>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li>With trusted service providers (e.g., cloud storage, payment processors) who help us operate the platform</li>
                    <li>When required by law, legal process, or regulatory authorities</li>
                    <li>To protect the rights, safety, or property of BIDBridgeVen™ or our users</li>
                    <li>With your explicit consent</li>
                  </ul>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    4. Data Retention
                  </h2>
                  <p className="text-gray-700">
                    We retain your data only as long as necessary to fulfill the purposes outlined in this policy. 
                    Upon account cancellation, your data will be retained for 30 days to allow for reactivation or 
                    export, after which it may be deleted permanently.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    5. Security
                  </h2>
                  <p className="text-gray-700 mb-4">
                    We take security seriously. BIDBridgeVen™ uses:
                  </p>
                  <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                    <li>SSL encryption</li>
                    <li>Secure cloud storage</li>
                    <li>Access controls and role-based permissions</li>
                    <li>Regular audits and vulnerability checks</li>
                  </ul>
                  <p className="text-gray-700">
                    However, no system can guarantee 100% security. Users are encouraged to protect their own 
                    credentials and report any suspicious activity.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    6. Your Rights
                  </h2>
                  <p className="text-gray-700 mb-4">
                    Depending on your location, you may have the right to:
                  </p>
                  <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
                    <li>Access, update, or delete your data</li>
                    <li>Object to or restrict certain processing</li>
                    <li>Export your data</li>
                    <li>Withdraw consent</li>
                  </ul>
                  <p className="text-gray-700">
                    Please contact us at{' '}
                    <a 
                      href="mailto:support@ctcglobalsolutions.com" 
                      className="text-[#007bff] hover:text-[#0056b3] underline"
                    >
                      support@ctcglobalsolutions.com
                    </a>{' '}
                    to make such requests.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    7. Cookies and Tracking
                  </h2>
                  <p className="text-gray-700">
                    We may use cookies and similar technologies to improve functionality and analyze usage. 
                    You can manage cookie preferences through your browser settings.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    8. Changes to This Policy
                  </h2>
                  <p className="text-gray-700">
                    We may update this Privacy Policy from time to time. We'll notify you of material changes by 
                    email or through the platform. Continued use of BIDBridgeVen™ after updates means you accept 
                    the revised policy.
                  </p>
                </section>

                <section className="mb-8">
                  <h2 className="text-2xl font-bold text-[#004aad] mb-4 border-b-2 border-[#ffd700] pb-2">
                    9. Contact Us
                  </h2>
                  <p className="text-gray-700">
                    For any questions or concerns about this Privacy Policy, please contact:
                  </p>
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

export default PrivacyPolicyPage;
