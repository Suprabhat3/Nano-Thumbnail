// pages/terms.tsx
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const TermsOfServicePage: React.FC = () => {
  const lastUpdated = "January 15, 2025";
  const effectiveDate = "January 15, 2025";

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
                  Terms of{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-500">
                    Service
                  </span>
                </h1>
                <p className="text-lg text-gray-300 mb-2">
                  Last updated: {lastUpdated}
                </p>
                <p className="text-sm text-gray-400">
                  Effective date: {effectiveDate}
                </p>
              </div>

              {/* Content */}
              <div className="bg-black bg-opacity-70 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl border border-gray-700">
                <div className="prose prose-lg prose-invert max-w-none">
                  
                  {/* Introduction */}
                  <div className="mb-8">
                    <p className="text-gray-300 leading-relaxed">
                                  Welcome to Nano Image! These Terms of Service ("Terms") govern your use of our AI-powered 
                                  image creation platform and services. By accessing or using our service, you agree to be 
                      bound by these Terms. If you disagree with any part of these terms, please do not use our service.
                    </p>
                  </div>

                  {/* Definitions */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-pink-400 rounded-full mr-3"></span>
                      Definitions
                    </h2>
                    <div className="space-y-3 text-gray-300">
                      <p><strong className="text-white">"Service"</strong> refers to the Nano Image platform, website, and AI-powered Image creation tools.</p>
                        <p><strong className="text-white">"Service"</strong> refers to the Nano Image platform, website, and AI-powered image creation tools.</p>
                      <p><strong className="text-white">"User," "You," or "Your"</strong> refers to the individual or entity using our Service.</p>
                      <p><strong className="text-white">"Content"</strong> refers to text, images, graphics, videos, or other materials uploaded, created, or shared through our Service.</p>
                      <p><strong className="text-white">"Generated Content"</strong> refers to Image and other materials created using our AI tools.</p>
                    </div>
                  </div>

                  {/* Acceptance of Terms */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-red-400 rounded-full mr-3"></span>
                      Acceptance of Terms
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        By creating an account, accessing, or using our Service, you acknowledge that you have read, 
                        understood, and agree to be bound by these Terms and our Privacy Policy. These Terms apply to 
                        all visitors, users, and others who access or use the Service.
                      </p>
                      <p className="leading-relaxed">
                        If you are using our Service on behalf of an organization, you represent and warrant that you 
                        have the authority to bind that organization to these Terms.
                      </p>
                    </div>
                  </div>

                  {/* Account Registration */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-purple-400 rounded-full mr-3"></span>
                      Account Registration and Security
                    </h2>
                    <div className="text-gray-300 space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Account Creation</h3>
                        <p className="leading-relaxed">
                          To use certain features of our Service, you must create an account. You agree to provide 
                          accurate, current, and complete information and to update such information as necessary.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Account Security</h3>
                        <p className="leading-relaxed">You are responsible for:</p>
                        <ul className="list-disc list-inside mt-2 ml-4 space-y-1">
                          <li>Maintaining the confidentiality of your account credentials</li>
                          <li>All activities that occur under your account</li>
                          <li>Notifying us immediately of any unauthorized use</li>
                          <li>Ensuring your account information remains accurate and current</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Age Requirement</h3>
                        <p className="leading-relaxed">
                          You must be at least 13 years old to use our Service. Users under 18 must have parental 
                          or guardian consent.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Service Description */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-blue-400 rounded-full mr-3"></span>
                      Service Description and Availability
                    </h2>
                    <div className="text-gray-300 space-y-4">
                      <p className="leading-relaxed">
                        Nano Image provides AI-powered tools for creating images and related graphics. Our Service includes:
                      </p>
                      <ul className="list-disc list-inside ml-4 space-y-2">
                        <li>AI-powered image generation from uploaded images and text prompts</li>
                        <li>Template library with customizable designs</li>
                        <li>Multiple aspect ratio support for various platforms</li>
                        <li>Image editing and enhancement tools</li>
                        <li>Account management and content organization features</li>
                      </ul>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Service Availability</h3>
                        <p className="leading-relaxed">
                          While we strive for 99.9% uptime, we do not guarantee uninterrupted service. We may 
                          temporarily suspend or limit access for maintenance, updates, or unforeseen circumstances.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* User Responsibilities */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-green-400 rounded-full mr-3"></span>
                      User Responsibilities and Acceptable Use
                    </h2>
                    <div className="text-gray-300 space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Acceptable Use</h3>
                        <p className="leading-relaxed">You agree to use our Service only for lawful purposes and in accordance with these Terms. You agree NOT to:</p>
                        <ul className="list-disc list-inside mt-2 ml-4 space-y-1">
                          <li>Upload or create content that infringes on intellectual property rights</li>
                          <li>Generate content that is illegal, harmful, threatening, or offensive</li>
                          <li>Use the Service to create misleading, fraudulent, or deceptive content</li>
                          <li>Attempt to reverse engineer, hack, or compromise our systems</li>
                          <li>Violate any applicable laws or regulations</li>
                          <li>Create content that violates platform policies (YouTube, Instagram, etc.)</li>
                          <li>Use automated tools to abuse or overload our Service</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Content Standards</h3>
                        <p className="leading-relaxed">
                          You are solely responsible for all content you upload, create, or share through our Service. 
                          You warrant that you own or have the necessary rights to use all uploaded content.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Intellectual Property */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-yellow-400 rounded-full mr-3"></span>
                      Intellectual Property Rights
                    </h2>
                    <div className="text-gray-300 space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Your Content</h3>
                        <p className="leading-relaxed">
                          You retain ownership of all content you upload to our Service. However, by uploading content, 
                          you grant us a limited, non-exclusive license to process, analyze, and use your content solely 
                          to provide our AI Image generation services.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Generated Content</h3>
                        <p className="leading-relaxed">
                          You own the images and graphics generated using our AI tools, subject to any third-party 
                          rights in the source materials. However, you acknowledge that similar content may be generated 
                          for other users using similar inputs.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Our Intellectual Property</h3>
                        <p className="leading-relaxed">
                          The Service, including all AI models, algorithms, software, templates, and related intellectual 
                          property, remains our exclusive property. You may not copy, modify, or distribute any part of 
                          our Service without explicit written permission.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Payment Terms */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-indigo-400 rounded-full mr-3"></span>
                      Payment Terms and Billing
                    </h2>
                    <div className="text-gray-300 space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Subscription Plans</h3>
                        <p className="leading-relaxed">
                          We offer various subscription plans with different features and usage limits. Subscription 
                          fees are billed in advance on a monthly or annual basis, depending on your chosen plan.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Payment Processing</h3>
                        <ul className="list-disc list-inside ml-4 space-y-1">
                          <li>All fees are non-refundable except as required by law</li>
                          <li>You authorize us to charge your payment method for all fees</li>
                          <li>Prices may change with 30 days' notice</li>
                          <li>Failed payments may result in service suspension</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Cancellation</h3>
                        <p className="leading-relaxed">
                          You may cancel your subscription at any time. Cancellation takes effect at the end of your 
                          current billing period. You will retain access to paid features until the end of the billing period.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Privacy and Data */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-pink-400 rounded-full mr-3"></span>
                      Privacy and Data Handling
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        Your privacy is important to us. Our collection and use of personal information is governed by 
                        our Privacy Policy, which is incorporated into these Terms by reference. Key points include:
                      </p>
                      <ul className="list-disc list-inside ml-4 space-y-2">
                        <li>Uploaded images are processed temporarily and deleted within 24 hours unless saved</li>
                        <li>We use industry-standard security measures to protect your data</li>
                        <li>We do not sell or share your personal information with third parties for marketing purposes</li>
                        <li>You have rights regarding your personal data as outlined in our Privacy Policy</li>
                      </ul>
                    </div>
                  </div>

                  {/* Disclaimers */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-red-400 rounded-full mr-3"></span>
                      Disclaimers and Limitations
                    </h2>
                    <div className="text-gray-300 space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">AI Limitations</h3>
                        <p className="leading-relaxed">
                          Our AI technology, while advanced, may not always produce perfect results. Generated content 
                          quality can vary based on input materials and other factors. We do not guarantee specific 
                          outcomes or performance metrics.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Service "As Is"</h3>
                        <p className="leading-relaxed">
                          THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER 
                          EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, 
                          FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Limitation of Liability</h3>
                        <p className="leading-relaxed">
                          IN NO EVENT SHALL NANO IMAGE BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, 
                          CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION, LOSS OF PROFITS, DATA, 
                          USE, OR GOODWILL, ARISING OUT OF OR RELATING TO THESE TERMS OR THE SERVICE.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Termination */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-purple-400 rounded-full mr-3"></span>
                      Account Termination
                    </h2>
                    <div className="text-gray-300 space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Termination by You</h3>
                        <p className="leading-relaxed">
                          You may terminate your account at any time by contacting our support team or using the 
                          account deletion feature in your settings.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Termination by Us</h3>
                        <p className="leading-relaxed">
                          We may suspend or terminate your account immediately if you:
                        </p>
                        <ul className="list-disc list-inside mt-2 ml-4 space-y-1">
                          <li>Violate these Terms or our policies</li>
                          <li>Engage in fraudulent or illegal activities</li>
                          <li>Fail to pay subscription fees</li>
                          <li>Abuse or misuse our Service</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Effect of Termination</h3>
                        <p className="leading-relaxed">
                          Upon termination, your right to use the Service stops immediately. We may delete your 
                          account data, though some information may be retained as required by law or for legitimate 
                          business purposes.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Dispute Resolution */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-blue-400 rounded-full mr-3"></span>
                      Dispute Resolution
                    </h2>
                    <div className="text-gray-300 space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Governing Law</h3>
                        <p className="leading-relaxed">
                          These Terms are governed by the laws of the State of California, without regard to conflict 
                          of law principles.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Informal Resolution</h3>
                        <p className="leading-relaxed">
                          Before pursuing formal legal action, we encourage you to contact us directly to resolve any 
                          disputes informally. Most concerns can be resolved quickly through direct communication.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Changes to Terms */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-green-400 rounded-full mr-3"></span>
                      Changes to These Terms
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        We reserve the right to modify these Terms at any time. We will provide notice of material 
                        changes through email, in-app notifications, or by posting on our website. Your continued use 
                        of the Service after such modifications constitutes acceptance of the updated Terms.
                      </p>
                      <p className="leading-relaxed">
                        If you disagree with any changes, you may terminate your account and stop using the Service.
                      </p>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-yellow-400 rounded-full mr-3"></span>
                      Contact Information
                    </h2>
                    <div className="text-gray-300 space-y-3">
                      <p className="leading-relaxed">
                        If you have questions about these Terms, please contact us:
                      </p>
                      <div className="bg-gray-800 bg-opacity-50 rounded-lg p-4 border border-gray-600">
                        <p><strong className="text-white">Email:</strong> suprabhat.work@gmail.com</p>
                        <p><strong className="text-white">Response Time:</strong> We aim to respond within 48-72 hours</p>
                      </div>
                    </div>
                  </div>

                  {/* Severability */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      <span className="w-3 h-3 bg-indigo-400 rounded-full mr-3"></span>
                      Miscellaneous
                    </h2>
                    <div className="text-gray-300 space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Severability</h3>
                        <p className="leading-relaxed">
                          If any provision of these Terms is found to be unenforceable, the remaining provisions will 
                          remain in full force and effect.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Entire Agreement</h3>
                        <p className="leading-relaxed">
                          These Terms, together with our Privacy Policy, constitute the entire agreement between you 
                          and Nano Image regarding the Service.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">Assignment</h3>
                        <p className="leading-relaxed">
                          We may assign these Terms to any affiliate or successor. You may not assign your rights or 
                          obligations without our written consent.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Effective Date */}
                  <div className="border-t border-gray-600 pt-6">
                    <p className="text-sm text-gray-400 text-center">
                      These Terms of Service are effective as of {effectiveDate} and govern all use of the Nano Image service.
                    </p>
                    <p className="text-xs text-gray-500 text-center mt-2">
                      By using our Service, you acknowledge that you have read, understood, and agree to be bound by these Terms.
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

export default TermsOfServicePage;