import { CONSTANTS, generateSEOMetadata } from '@/lib/seo';
import Link from 'next/link';
import { ShieldCheck, Mail, AlertCircle, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

export const metadata = generateSEOMetadata('DMCA Policy');

export default function DMCAPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#000000]">
      
      {/* Hero Section Container */}
      <section className="relative pt-32 pb-16 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(202,20,33,0.15),_transparent_50%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#CA142108_1px,transparent_1px),linear-gradient(to_bottom,#CA142108_1px,transparent_1px)] bg-[size:40px_40px] opacity-25" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 flex flex-col items-center justify-center">
          <div className="inline-flex items-center gap-2 bg-[#CA1421] px-4 py-2 rounded-full mb-6 shadow-md">
            <ShieldCheck className="w-4 h-4 text-[#F1E8DB]" />
            <span className="text-[#F1E8DB] font-black text-xs uppercase tracking-widest">Copyright Protection</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-[#F1E8DB] uppercase tracking-tighter leading-none mb-6">
            DMCA <span className="text-[#CA1421]">Policy</span>
          </h1>
          <p className="text-lg md:text-xl text-[#F1E8DB]/70 font-bold max-w-2xl mx-auto">
            {CONSTANTS.BRAND_NAME} respects intellectual property rights and complies with the Digital Millennium Copyright Act.
          </p>
        </div>
      </section>

      {/* RECOMMENDED HIGH-CTR CALL-TO-ACTION BANNER */}
      <section className="w-full bg-gradient-to-r from-[#CA1421] via-[#DB4439] to-[#CA1421] py-10 px-4 sm:px-6 border-y-4 border-[#F1E8DB]/20 shadow-[0_0_50px_rgba(202,20,33,0.4)] relative z-20 overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
        <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center relative z-10 gap-5">
          <div className="relative inline-block">
            <div className="bg-[#F1E8DB] text-[#CA1421] font-black text-xs px-5 py-2 rounded-full uppercase tracking-widest shadow-md animate-bounce">
              RECOMMENDED
            </div>
            <div className="absolute inset-0 rounded-full bg-[#F1E8DB]/30 animate-ping opacity-75 pointer-events-none" />
          </div>
          <h4 className="text-[#F1E8DB] text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none drop-shadow-md max-w-2xl">
            BOOST YOUR EXPERIENCE — BUY PREMIUM IPTV FROM US!
          </h4>
          <p className="text-[#F1E8DB]/90 text-sm sm:text-base md:text-lg font-bold max-w-xl leading-relaxed">
            We are the best in all places. Get stable, buffering-free 4K network loops loaded layout instantly.
          </p>
          <div className="w-full sm:w-auto mt-2">
            <Link
              href="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#F1E8DB] text-[#1A1A1D] hover:bg-[#1A1A1D] hover:text-[#F1E8DB] hover:scale-105 hover:shadow-[0_0_30px_rgba(241,232,219,0.5)] transition-all duration-300 px-10 py-4 rounded-full font-black text-sm uppercase tracking-widest shadow-2xl relative group/btn animate-pulse"
            >
              <span>Buy IPTV Now</span>
              <ArrowRight className="w-5 h-5 text-[#CA1421] group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Content Section Container */}
      <div className="max-w-3xl mx-auto px-4 py-16 w-full">
        
        {/* Info Box Container - Modified to border-4 */}
        <div className="bg-[#F1E8DB] border-4 border-[#CA1421] rounded-3xl p-6 mb-12 shadow-xl">
          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-xl bg-[#CA1421]/10 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-[#CA1421]" />
              </div>
            </div>
            <div>
              <p className="text-[#1A1A1D] font-bold text-sm md:text-base leading-relaxed">
                <span className="text-[#CA1421] font-black uppercase tracking-wide block mb-0.5">Important Notice:</span> {CONSTANTS.BRAND_NAME} does not host, store, upload, or distribute any video content. 
                Our service provides a directory of streams that are publicly available on the internet.
              </p>
            </div>
          </div>
        </div>

        {/* Core Layout with Custom Prose Accents */}
        <div className="prose prose-invert max-w-none
          [&>h2]:text-2xl [&>h2]:md:text-3xl [&>h2]:font-black [&>h2]:text-[#F1E8DB] [&>h2]:mt-10 [&>h2]:mb-4 [&>h2]:uppercase [&>h2]:tracking-tight
          [&>p]:text-[#F1E8DB]/80 [&>p]:text-sm [&>p]:md:text-base [&>p]:font-medium [&>p]:leading-relaxed [&>p]:mb-6
        ">
          <h2>1. Our Commitment to Copyright Law</h2>
          <p>
            {CONSTANTS.BRAND_NAME} ("{CONSTANTS.FOCUS_KEYWORD}", "we", "us", or "our") is committed to complying with 
            the Digital Millennium Copyright Act (DMCA) and respecting the intellectual property rights of others. 
            We expect our users and service to do the same.
          </p>

          <h2>2. What We Do Not Host</h2>
          <p>
            It is important to clarify that <span className="text-[#CA1421] font-black">{CONSTANTS.BRAND_NAME}</span> does not host, 
            store, upload, or distribute any video content, audio content, or media files on our own servers. 
            Our service acts as a search engine and directory that indexes and organizes links to streams that are 
            publicly available across the internet. We do not control, own, or modify any of the content accessed 
            through our platform.
          </p>

          <h2>3. DMCA Takedown Notice</h2>
          <p>
            If you are a copyright owner or an authorized agent and believe that any content accessible through 
            our service infringes upon your copyrights, you may submit a DMCA takedown notice. Upon receipt of a 
            valid notice, we will respond promptly to remove or disable access to the allegedly infringing content.
          </p>

          <h2>4. How to Submit a DMCA Notice</h2>
          <p>
            To file a DMCA notice with {CONSTANTS.BRAND_NAME}, please send an email to:
          </p>
          
          {/* Email Container - Modified to border-4 */}
          <div className="bg-[#F1E8DB] border-4 border-[#CA1421] rounded-3xl p-6 my-8 text-center not-prose shadow-xl">
            <Mail className="w-8 h-8 text-[#CA1421] mx-auto mb-3" />
            <a href={`mailto:dmca@${CONSTANTS.DOMAIN}`} className="text-[#1A1A1D] font-black text-xl md:text-2xl hover:text-[#CA1421] transition-colors uppercase tracking-tight">
              dmca@{CONSTANTS.DOMAIN}
            </a>
          </div>

          <p>
            Your DMCA notice MUST include the following information:
          </p>

          <ul className="space-y-3 mb-8 list-none p-0 not-prose">
            {[
              "A physical or electronic signature of the copyright owner or authorized agent",
              "Identification of the copyrighted work claimed to have been infringed",
              "Identification of the material that is claimed to be infringing with sufficient detail (including URLs)",
              "Your contact information: name, address, telephone number, and email address",
              "A statement that you have a good faith belief that use of the material is not authorized",
              "A statement that the information in the notice is accurate, under penalty of perjury"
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
                  <AlertCircle className="w-5 h-5 text-[#CA1421]" />
                </div>
              </div>
              <div>
                <p className="text-[#1A1A1D] text-sm font-bold leading-relaxed">
                  <span className="text-[#CA1421] font-black uppercase tracking-wide block mb-0.5">Warning:</span> Please be aware that under the DMCA, any person who 
                  knowingly materially misrepresents that material is infringing may be liable for damages, including 
                  costs and attorney fees.
                </p>
              </div>
            </div>
          </div>

          <h2>5. Counter-Notice Procedure</h2>
          <p>
            If you believe that your content was removed due to a mistake or misidentification, you may file a 
            counter-notice. Your counter-notice must include:
          </p>
          <ul className="space-y-3 mb-8 list-none p-0 not-prose">
            {[
              "Your physical or electronic signature",
              "Identification of the material that was removed and its location before removal",
              "A statement under penalty of perjury that you have a good faith belief the material was removed by mistake",
              "Your name, address, and telephone number",
              "Your consent to the jurisdiction of the Federal District Court in your location"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[#F1E8DB]/80 font-bold text-sm md:text-base">
                <CheckCircle className="w-5 h-5 text-[#CA1421] flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2>6. Repeat Infringers</h2>
          <p>
            {CONSTANTS.BRAND_NAME} reserves the right to terminate, in appropriate circumstances, the accounts of 
            users who are repeat infringers of intellectual property rights.
          </p>

          <h2>7. Contact Information</h2>
          <p>
            For any questions regarding this DMCA Policy, please contact us at:
          </p>
          <ul className="space-y-3 mb-8 list-none p-0 not-prose">
            <li className="flex items-center gap-3 text-[#F1E8DB]/80 font-bold text-sm md:text-base">
              <Mail className="w-5 h-5 text-[#CA1421]" />
              <span>Email: <a href={`mailto:dmca@${CONSTANTS.DOMAIN}`} className="text-[#CA1421] font-black hover:text-[#F1E8DB] transition-colors">dmca@{CONSTANTS.DOMAIN}</a></span>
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