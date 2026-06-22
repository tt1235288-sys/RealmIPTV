import { CONSTANTS, generateSEOMetadata } from '@/lib/seo';
import Link from 'next/link';
import { ShieldCheck, FileText, AlertCircle, CheckCircle, CreditCard, UserCheck, Ban, RefreshCw, Mail, Scale, ArrowRight } from 'lucide-react';

export const metadata = generateSEOMetadata('Terms of Service');

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#000000]">
      
      {/* Hero Section Container */}
      <section className="relative pt-32 pb-16 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(202,20,33,0.15),_transparent_50%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#CA142108_1px,transparent_1px),linear-gradient(to_bottom,#CA142108_1px,transparent_1px)] bg-[size:40px_40px] opacity-25" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 flex flex-col items-center justify-center">
          <div className="inline-flex items-center gap-2 bg-[#CA1421] px-4 py-2 rounded-full mb-6 shadow-md">
            <Scale className="w-4 h-4 text-[#F1E8DB]" />
            <span className="text-[#F1E8DB] font-black text-xs uppercase tracking-widest">Legal Agreement</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-[#F1E8DB] uppercase tracking-tighter leading-none mb-6">
            Terms of <span className="text-[#CA1421]">Service</span>
          </h1>
          <p className="text-lg md:text-xl text-[#F1E8DB]/70 font-bold max-w-2xl mx-auto">
            Please read these terms carefully before using {CONSTANTS.FOCUS_KEYWORD} services.
          </p>
          <p className="text-xs text-[#F1E8DB]/40 mt-4 font-bold uppercase tracking-wider">
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </section>


      {/* Content Section Container */}
      <div className="max-w-3xl mx-auto px-4 py-16 w-full">
        
        {/* Acceptance Box Container - Modified to border-4 */}
        <div className="bg-[#F1E8DB] border-4 border-[#CA1421] rounded-3xl p-6 mb-12 shadow-xl">
          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-xl bg-[#CA1421]/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#CA1421]" />
              </div>
            </div>
            <div>
              <p className="text-[#1A1A1D] font-bold text-sm md:text-base leading-relaxed">
                <span className="text-[#CA1421] font-black uppercase tracking-wide block mb-0.5">Acceptance of Terms:</span> By accessing or subscribing to {CONSTANTS.BRAND_NAME}, 
                you agree to be bound by these Terms of Service and our Privacy Policy framework.
              </p>
            </div>
          </div>
        </div>

        {/* Core Layout with Custom Prose Accents */}
        <div className="prose prose-invert max-w-none
          [&>h2]:text-2xl [&>h2]:md:text-3xl [&>h2]:font-black [&>h2]:text-[#F1E8DB] [&>h2]:mt-10 [&>h2]:mb-4 [&>h2]:uppercase [&>h2]:tracking-tight
          [&>p]:text-[#F1E8DB]/80 [&>p]:text-sm [&>p]:md:text-base [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6
        ">
          
          <h2>1. Description of Service</h2>
          <p>
            {CONSTANTS.BRAND_NAME} ("{CONSTANTS.FOCUS_KEYWORD}", "we", "us", or "our") provides a digital streaming service 
            that allows subscribers to access live television channels, video-on-demand content, and related features 
            (the "Service"). The Service is intended for personal, non-commercial use only.
          </p>

          <h2>2. Eligibility</h2>
          <p>
            By using our Service, you represent and warrant that:
          </p>
          <ul className="space-y-3 mb-8 list-none p-0 not-prose">
            {[
              "You are at least 18 years of age and hold active legal execution capacity",
              "You have the absolute corporate capacity to enter into a binding agreement",
              "You will provide accurate and complete data variables when building profiles",
              "You will not share your private subscription credentials with foreign systems",
              "You will comply with all regional, state, and target routing country law systems"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[#F1E8DB]/80 font-bold text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-[#CA1421] flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-[#F1E8DB] border-4 border-[#CA1421] rounded-3xl p-6 my-8 not-prose shadow-xl">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-xl bg-[#CA1421]/10 flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-[#CA1421]" />
                </div>
              </div>
              <div>
                <p className="text-[#1A1A1D] text-sm font-bold leading-relaxed">
                  <span className="text-[#CA1421] font-black uppercase tracking-wide block mb-0.5">Account Responsibility:</span> You are solely responsible for maintaining 
                  the confidentiality of your account credentials and for all activities that occur under your active dashboard route.
                </p>
              </div>
            </div>
          </div>

          <h2>3. Subscription Plans and Payments</h2>
          <p>
            {CONSTANTS.BRAND_NAME} offers various subscription plans as described on our Pricing page. By subscribing, you agree to:
          </p>
          <ul className="space-y-3 mb-8 list-none p-0 not-prose">
            {[
              "Pay all fees associated with your chosen subscription plan models",
              "Provide accurate and complete payment information coordinates",
              "Authorize us to process transaction invoices for the selected runtime duration",
              "Be responsible for any regional tax metrics applicable to your account node"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[#F1E8DB]/80 font-bold text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-[#CA1421] flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-[#F1E8DB] border-4 border-green-600 rounded-3xl p-6 my-8 not-prose shadow-xl">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-xl bg-green-600/10 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <div>
                <p className="text-[#1A1A1D] text-sm font-bold leading-relaxed">
                  <span className="text-green-600 font-black uppercase tracking-wide block mb-0.5">Payment Security:</span> All payments are processed through secure, 
                  PCI-compliant payment gateways. We do not store your full payment card details on our local clusters.
                </p>
              </div>
            </div>
          </div>

          <h2>4. Acceptable Use Policy</h2>
          <p>
            You agree NOT to use the Service for any prohibited purpose, including but not limited to:
          </p>
          <ul className="space-y-3 mb-8 list-none p-0 not-prose">
            {[
              "Redistributing, reselling, or cloning subscription line configurations",
              "Sharing your active line terminal credentials with secondary users",
              "Using the server streams directory to execute any illegal actions",
              "Attempting to capture stream coordinates, reverse engineer, or stress servers",
              "Recording, rebroadcasting, or duplicating uncompressed digital feeds",
              "Deploying automated tracking web scraping spiders onto catalog indices"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[#F1E8DB]/80 font-bold text-sm md:text-base">
                <Ban className="w-5 h-5 text-[#CA1421] flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-[#F1E8DB] border-4 border-[#CA1421] rounded-3xl p-6 my-8 not-prose shadow-xl">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-xl bg-[#CA1421]/10 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-[#CA1421]" />
                </div>
              </div>
              <div>
                <p className="text-[#1A1A1D] text-sm font-bold leading-relaxed">
                  <span className="text-[#CA1421] font-black uppercase tracking-wide block mb-0.5">Violation Consequences:</span> Infringement on these parameters triggers immediate account blacklisting logs termination without liability refunds, and we protect our pipeline vectors by pursuing legal actions.
                </p>
              </div>
            </div>
          </div>

          <h2>5. Refund Policy</h2>
          <p>
            We offer a 7-day money-back guarantee on all subscription plans. If you are not completely satisfied with our Service, 
            you may request a full refund within 7 days of your purchase date. To request a refund, please contact our support team.
          </p>

          <h2>6. Service Availability and Modifications</h2>
          <p>
            We strive to provide uninterrupted Service, but we do not guarantee that the Service will be available at all times. 
            We reserve the right to:
          </p>
          <ul className="space-y-3 mb-8 list-none p-0 not-prose">
            {[
              "Modify, suspend, or discontinue any aspect of the media directory",
              "Change subscription fees with reasonable system update notices",
              "Perform scheduled core routing cluster optimizations affecting active runtimes"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[#F1E8DB]/80 font-bold text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-[#CA1421] flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2>7. Intellectual Property</h2>
          <p>
            The Service, including its code, design, logos, and content (excluding third-party content), is owned by {CONSTANTS.BRAND_NAME} 
            and protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, or create derivative works 
            of our intellectual property without our express written consent.
          </p>

          <h2>8. Disclaimer of Warranties</h2>
          <p>
            THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. 
            WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR COMPLETELY SECURE.
          </p>

          <h2>9. Limitation of Liability</h2>
          <p>
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, {CONSTANTS.BRAND_NAME} SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, 
            CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE SERVICE.
          </p>

          <h2>10. Termination</h2>
          <p>
            We may terminate or suspend your account immediately, without prior notice, for conduct that violates these Terms 
            or is otherwise harmful to {CONSTANTS.BRAND_NAME}, other users, or third parties. Upon termination, your right to 
            use the Service will cease immediately.
          </p>

          <div className="bg-[#F1E8DB] border-4 border-[#CA1421] rounded-3xl p-6 my-8 not-prose shadow-xl">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-xl bg-[#CA1421]/10 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-[#CA1421]" />
                </div>
              </div>
              <div>
                <p className="text-[#1A1A1D] text-sm font-bold leading-relaxed">
                  <span className="text-[#CA1421] font-black uppercase tracking-wide block mb-0.5">Survival:</span> Sections regarding intellectual property, warranty disclaimers, 
                  liability limitations, and governing law shall survive any termination of these Terms.
                </p>
              </div>
            </div>
          </div>

          <h2>11. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws applicable to {CONSTANTS.DOMAIN}, 
            without regard to its conflict of law provisions.
          </p>

          <h2>12. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. We will notify users of material changes by posting the new 
            Terms on this page and updating the "Last Updated" date. Your continued use of the Service after such changes 
            constitutes your acceptance of the new Terms.
          </p>

          <h2>13. Contact Information</h2>
          <p>
            If you have any questions about these Terms, please contact us:
          </p>
          <ul className="space-y-3 mb-8 list-none p-0 not-prose">
            <li className="flex items-center gap-3 text-[#F1E8DB]/80 font-bold text-sm md:text-base">
              <Mail className="w-5 h-5 text-[#CA1421]" />
              <span>Email: <a href={`mailto:legal@${CONSTANTS.DOMAIN}`} className="text-[#CA1421] font-black hover:text-[#F1E8DB] transition-colors">legal@{CONSTANTS.DOMAIN}</a></span>
            </li>
          </ul>
        </div>

        {/* Return Pathway Alignment Segment */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-[#CA1421] hover:text-[#F1E8DB] transition-colors font-black text-xs uppercase tracking-widest">
            ← Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}