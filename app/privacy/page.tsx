// pages/privacy.tsx
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const PrivacyPolicyPage: React.FC = () => {
  const lastUpdated = "January 15, 2025";

  return (
    <div className="min-h-screen w-full relative bg-black font-sans">
      {/* Crimson Shadow Background with Top Glow */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 80, 120, 0.25), transparent 70%), #000000",
        }}
      />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="sticky top-0 z-50">
          <Navbar />
        </div>
        
        <main className="flex-grow">
          <section className="relative min-h-screen py-20">
            {/* Gradient Blob Background */}
            <div className="absolute inset-0 z-0">
              <div className="absolute w-full h-full bg-gradient-radial from-transparent via-purple-800/20 to-transparent"></div>
            </div>

            <div className="relative z-10 px-4 max-w-4xl mx-auto">
              {/* Header */}
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight tracking-tight">
                  Privacy{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-500">
                    Policy
                  </span>
                </h1>
                <p className="text-lg text-gray-300">
                  Last updated: {lastUpdated}
                </p>
              </div>

              {/* Content */}
              <div className="bg-black bg-opacity-70 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl border border-gray-700">
                <div className="prose prose-lg prose-invert max-w-none">
                  
                  {/* Introduction */}
                  <div className="mb-8">
                    <p className="text-gray-300 leading-relaxed">
                      At Nano Image, we take your privacy seriously. This Privacy Policy explains how we collect, 
                      use, disclose, and safeguard your information when you use our AI-powered image creation service. 
                      Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, 
                      please do not access the site.
                    </p>
                  </div>

                  {/* Information We Collect */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-pink-400 rounded-full mr-3"></span>
                      Information We Collect
                    </h2>
                    <div className="space-y-4 text-gray-300">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Personal Information</h3>
                        <p className="leading-relaxed">
                          We may collect personal information that you voluntarily provide to us when you:
                        </p>
                        <ul className="list-disc list-inside mt-2 ml-4 space-y-1">
                          <li>Create an account or register for our services</li>
                          <li>Contact us with questions or feedback</li>
                          <li>Subscribe to our newsletter</li>
                          <li>Use our image creation tools</li>
                        </ul>
                        <p className="mt-2">
                          This information may include your name, email address, and any other information you choose to provide.
                        </p>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Images and Content</h3>
                        <p className="leading-relaxed">
                          When you upload images to create images, we temporarily process these images using our AI systems. 
                          We do not store your uploaded images permanently unless you explicitly save them to your account.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Usage Information</h3>
                        <p className="leading-relaxed">
                          We automatically collect certain information about your device and usage patterns, including:
                        </p>
                        <ul className="list-disc list-inside mt-2 ml-4 space-y-1">
                          <li>IP address and browser type</li>
                          <li>Operating system and device information</li>
                          <li>Pages visited and features used</li>
                          <li>Time and date of visits</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* How We Use Information */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-red-400 rounded-full mr-3"></span>
                      How We Use Your Information
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">We use the information we collect to:</p>
                      <ul className="list-disc list-inside ml-4 space-y-2">
                        <li>Provide, operate, and maintain our image creation services</li>
                        <li>Process your images and generate images using our AI technology</li>
                        <li>Improve and personalize your user experience</li>
                        <li>Communicate with you about updates, support, and promotional offers</li>
                        <li>Analyze usage patterns to enhance our services</li>
                        <li>Prevent fraud and ensure security of our platform</li>
                        <li>Comply with legal obligations and protect our rights</li>
                      </ul>
                    </div>
                  </div>

                  {/* Information Sharing */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-purple-400 rounded-full mr-3"></span>
                      Information Sharing and Disclosure
                    </h2>
                    <div className="text-gray-300 space-y-4">
                      <p className="leading-relaxed">
                        We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, 
                        except in the following circumstances:
                      </p>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Service Providers</h3>
                        <p className="leading-relaxed">
                          We may share information with trusted third-party service providers who assist us in operating our 
                          platform, conducting business, or serving users, provided they agree to keep this information confidential.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Legal Requirements</h3>
                        <p className="leading-relaxed">
                          We may disclose information when required by law or to protect our rights, property, or safety, 
                          or the rights, property, or safety of others.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Business Transfers</h3>
                        <p className="leading-relaxed">
                          In the event of a merger, acquisition, or sale of assets, your information may be transferred 
                          as part of that transaction.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Data Security */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-blue-400 rounded-full mr-3"></span>
                      Data Security
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        We implement appropriate security measures to protect your information against unauthorized access, 
                        alteration, disclosure, or destruction. These measures include:
                      </p>
                      <ul className="list-disc list-inside ml-4 space-y-2">
                        <li>Encryption of data in transit and at rest</li>
                        <li>Regular security assessments and updates</li>
                        <li>Access controls and authentication measures</li>
                        <li>Secure data processing and storage practices</li>
                      </ul>
                      <p className="leading-relaxed">
                        However, no method of transmission over the internet or electronic storage is 100% secure. 
                        While we strive to use commercially acceptable means to protect your information, we cannot 
                        guarantee absolute security.
                      </p>
                    </div>
                  </div>

                  {/* Data Retention */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-green-400 rounded-full mr-3"></span>
                      Data Retention
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        We retain your information only for as long as necessary to provide our services and fulfill 
                        the purposes outlined in this privacy policy. Specifically:
                      </p>
                      <ul className="list-disc list-inside ml-4 space-y-2">
                        <li>Uploaded images are processed temporarily and deleted within 24 hours unless saved to your account</li>
                        <li>Account information is retained while your account is active</li>
                        <li>Usage data may be retained for analytical purposes in anonymized form</li>
                        <li>Legal or regulatory requirements may require longer retention periods</li>
                      </ul>
                    </div>
                  </div>

                  {/* Your Rights */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-yellow-400 rounded-full mr-3"></span>
                      Your Privacy Rights
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">You have the right to:</p>
                      <ul className="list-disc list-inside ml-4 space-y-2">
                        <li>Access and receive a copy of your personal information</li>
                        <li>Rectify inaccurate or incomplete information</li>
                        <li>Request deletion of your personal information</li>
                        <li>Object to or restrict certain processing activities</li>
                        <li>Data portability for information you provided</li>
                        <li>Withdraw consent for data processing based on consent</li>
                      </ul>
                      <p className="leading-relaxed">
                        To exercise these rights, please contact us using the information provided below.
                      </p>
                    </div>
                  </div>

                  {/* Cookies */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-indigo-400 rounded-full mr-3"></span>
                      Cookies and Tracking
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        We use cookies and similar technologies to enhance your experience, analyze usage, and provide 
                        personalized content. You can manage cookie preferences through your browser settings, though 
                        disabling cookies may affect some functionality.
                      </p>
                    </div>
                  </div>

                  {/* Third Party Services */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-pink-400 rounded-full mr-3"></span>
                      Third-Party Services
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        Our service may contain links to third-party websites or integrate with third-party services. 
                        We are not responsible for the privacy practices of these external services. We encourage you 
                        to review their privacy policies before providing any information.
                      </p>
                    </div>
                  </div>

                  {/* Children's Privacy */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-red-400 rounded-full mr-3"></span>
                      Children's Privacy
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        Our service is not intended for children under 13 years of age. We do not knowingly collect 
                        personal information from children under 13. If you are a parent or guardian and believe your 
                        child has provided us with personal information, please contact us immediately.
                      </p>
                    </div>
                  </div>

                  {/* International Transfers */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-purple-400 rounded-full mr-3"></span>
                      International Data Transfers
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        Your information may be transferred to and processed in countries other than your own. 
                        We ensure appropriate safeguards are in place to protect your information in accordance 
                        with this privacy policy and applicable laws.
                      </p>
                    </div>
                  </div>

                  {/* Changes to Policy */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-blue-400 rounded-full mr-3"></span>
                      Changes to This Privacy Policy
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        We may update this privacy policy from time to time. We will notify you of any changes by 
                        posting the new privacy policy on this page and updating the "Last Updated" date. 
                        Significant changes will be communicated through email or prominent notices on our platform.
                      </p>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-green-400 rounded-full mr-3"></span>
                      Contact Us
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        If you have questions about this Privacy Policy or our data practices, please contact us:
                      </p>
                      <div className="bg-gray-800 bg-opacity-50 rounded-lg p-4 border border-gray-600">
                        <p><strong className="text-white">Email:</strong> suprabhat.work@gmail.com</p>
                        <p><strong className="text-white">Response Time:</strong> We aim to respond within 48 hours</p>
                      </div>
                    </div>
                  </div>

                  {/* Effective Date */}
                  <div className="border-t border-gray-600 pt-6">
                    <p className="text-sm text-gray-400 text-center">
                      This Privacy Policy is effective as of {lastUpdated} and applies to all information collected 
                      by Nano Image.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;