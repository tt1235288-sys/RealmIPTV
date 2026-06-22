'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { CONSTANTS } from '@/lib/seo';
import { 
  PlayCircle, 
  ShieldCheck, 
  MonitorPlay, 
  Zap, 
  Download, 
  CreditCard, 
  CheckCircle2, 
  MonitorSmartphone, 
  Tv2, 
  Globe, 
  Cpu, 
  ArrowRight, 
  Headphones, 
  Award, 
  Lock, 
  ThumbsUp, 
  Users, 
  Server, 
  Film, 
  Trophy, 
  Calendar, 
  Database, 
  Tv, 
  Volume2, 
  Activity, 
  BarChart, 
  Medal, 
  Settings, 
  LifeBuoy,
  Shield
} from 'lucide-react';
import { FadeIn, FadeInStagger, FadeInItem } from './components/AnimatedSection';
import AnimatedCounter from './components/AnimatedCounter';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { blogPosts } from '@/lib/blog';

// ✅ Lazy load components with custom branding loading placeholders
const PricingSection = dynamic(() => import('./components/PricingSection'), {
  loading: () => <div className="min-h-[600px] flex items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-[#CA1421] border-t-transparent" /></div>,
});

const MovieSlider = dynamic(() => import('./components/MovieSlider'), {
  loading: () => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto px-4">
      {[...Array(4)].map((_, i) => <div key={i} className="aspect-[2/3] bg-[#1A1A1D] rounded-xl animate-pulse" />)}
    </div>
  ),
});

const PartnerSlider = dynamic(() => import('./components/PartnerSlider'), {
  loading: () => <div className="h-32 bg-transparent max-w-7xl mx-auto" />,
});

const GlobalServerMap = dynamic(() => import('./components/GlobalServerMap'), {
  loading: () => <div className="h-[400px] bg-[#1A1A1D] rounded-2xl animate-pulse max-w-7xl mx-auto" />,
});

const FAQ = dynamic(() => import('./components/FAQ'), {
  loading: () => <div className="min-h-[400px] flex items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-[#CA1421] border-t-transparent" /></div>,
});

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#1A1A1D] text-[#F1E8DB] overflow-hidden">
      
      {/* Hero Section - Perfectly Centered & Responsive Layer */}
      <section className="relative px-6 py-25 overflow-hidden flex flex-col items-center justify-center text-center min-h-screen w-full">
        <div className="absolute inset-0 z-0">
          <Image
            src="/img/background.webp"
            alt="RealMIPTV 4k IPTV encoder streaming library setup background"
            fill
            priority
            fetchPriority="high"
            className="object-cover object-center brightness-[0.25]"
            sizes="100vw"
            quality={85}
          />
          <div className="absolute inset-0 bg-[#1A1A1D]/60" />
        </div>
        
        <FadeIn className="relative z-10 max-w-5xl mx-auto flex flex-col items-center justify-center my-auto w-full">
          <div className="inline-flex items-center gap-2 bg-[#CA1421] px-4 py-2 rounded-full mb-6">
            <Award className="w-4 h-4 text-[#F1E8DB]" />
            <span className="text-[#F1E8DB] font-bold text-xs uppercase tracking-widest">Top Tier IPTV Service Network</span>
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase text-[#F1E8DB] mb-6 leading-none whitespace-normal break-words">
            RealMIPTV - BEST <br className="hidden md:block" />
            <span className="text-[#CA1421]">IPTV PROVIDER</span>
          </h1>
          <p className="text-base sm:text-lg md:text-2xl text-[#F1E8DB]/80 max-w-3xl mx-auto mb-10 font-medium leading-relaxed px-2">
            Unlock the ultimate entertainment hub at RealMIPTV. Stream over 15,000 live channels and 60,000 on-demand movies using a premium global IPTV provider built for lightning-fast speeds and ultra-crisp 4K streaming performance.
          </p>
          
          {/* Responsive Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md sm:max-w-xl mx-auto px-4">
            <Link href="/pricing" className="w-full sm:w-auto text-center whitespace-nowrap px-6 sm:px-8 py-4 rounded-full bg-[#CA1421] text-[#F1E8DB] font-black text-base sm:text-lg hover:bg-[#DB4439] transition-transform hover:scale-105 uppercase tracking-wider shrink-0">
              Claim Your Access
            </Link>
            <Link href="#channels" className="w-full sm:w-auto text-center whitespace-nowrap px-6 sm:px-8 py-4 rounded-full bg-[#F1E8DB] text-[#CA1421] font-black text-base sm:text-lg hover:bg-[#FCA9FE] transition-transform hover:scale-105 uppercase tracking-wider flex items-center justify-center gap-2 shrink-0">
              <PlayCircle className="w-5 h-5 shrink-0" /> Explore Channels
            </Link>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-xs md:text-sm text-[#F1E8DB] font-bold uppercase tracking-widest bg-[#1A1A1D]/40 backdrop-blur-sm px-8 py-4 rounded-3xl border border-white/5">
            <span className="flex items-center gap-2"><Zap className="w-5 h-5 text-[#CA1421]" /> Ultra 4K Quality</span>
            <span className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-[#CA1421]" /> Secure Connections</span>
            <span className="flex items-center gap-2"><Activity className="w-5 h-5 text-[#CA1421]" /> Zero Buffer Tech</span>
          </div>
        </FadeIn>
      </section>

      {/* Partner Slider Section Wrapper */}
      <div className="min-h-[128px]">
        {isMounted ? <PartnerSlider /> : <div className="h-32 bg-transparent" />}
      </div>

      {/* 3-Step Setup Section - Solid Red Background */}
      <section className="py-24 bg-[#CA1421] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn>
            <div className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto mb-20">
               <span className="text-[#1A1A1D] bg-[#F1E8DB] px-4 py-1 rounded-full font-black uppercase tracking-widest text-xs mb-4">Instant Deployment Guide</span>
               <h2 className="text-4xl md:text-6xl font-black text-[#F1E8DB] tracking-tighter uppercase leading-none">
                 START STREAMING IN <br/><span className="text-[#1A1A1D]">3 SIMPLE STEPS</span>
               </h2>
               <p className="text-[#F1E8DB] text-lg mt-6 font-bold">Launching your personalized network feed is simple. Configure your apparatus with our IPTV service tools and deploy streaming modules instantly.</p>
            </div>
          </FadeIn>
          <FadeInStagger className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <FadeInItem className="relative flex flex-col items-center text-center z-10 group bg-[#1A1A1D] p-8 rounded-3xl border border-white/5 hover:border-[#F1E8DB] transition-all hover:-translate-y-2">
              <div className="w-20 h-20 rounded-full bg-[#CA1421] flex items-center justify-center mb-6 relative">
                <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-[#F1E8DB] text-[#1A1A1D] font-black flex items-center justify-center text-sm shadow-lg">1</div>
                <CreditCard className="w-10 h-10 text-[#F1E8DB]" />
              </div>
              <h3 className="text-2xl font-black text-[#F1E8DB] mb-4 tracking-tighter uppercase">Select License Tier</h3>
              <p className="text-[#FCA9FE] text-base font-bold leading-relaxed">Pick the perfect hardware allocation layout for your streaming load. Every tier features priority routing.</p>
            </FadeInItem>

            <FadeInItem className="relative flex flex-col items-center text-center z-10 group bg-[#1A1A1D] p-8 rounded-3xl border border-white/5 hover:border-[#F1E8DB] transition-all hover:-translate-y-2">
              <div className="w-20 h-20 rounded-full bg-[#CA1421] flex items-center justify-center mb-6 relative">
                <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-[#F1E8DB] text-[#1A1A1D] font-black flex items-center justify-center text-sm shadow-lg">2</div>
                <Download className="w-10 h-10 text-[#F1E8DB]" />
              </div>
              <h3 className="text-2xl font-black text-[#F1E8DB] mb-4 tracking-tighter uppercase">Configure Hardware</h3>
              <p className="text-[#FCA9FE] text-base font-bold leading-relaxed">Integrate easily with external components like an IPTV encoder box or smart terminal displays.</p>
            </FadeInItem>

            <FadeInItem className="relative flex flex-col items-center text-center z-10 group bg-[#1A1A1D] p-8 rounded-3xl border border-white/5 hover:border-[#F1E8DB] transition-all hover:-translate-y-2">
              <div className="w-20 h-20 rounded-full bg-[#CA1421] flex items-center justify-center mb-6 relative">
                <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-[#F1E8DB] text-[#1A1A1D] font-black flex items-center justify-center text-sm shadow-lg">3</div>
                <Tv2 className="w-10 h-10 text-[#F1E8DB]" />
              </div>
              <h3 className="text-2xl font-black text-[#F1E8DB] mb-4 tracking-tighter uppercase">Initialize Premium Feed</h3>
              <p className="text-[#FCA9FE] text-base font-bold leading-relaxed">Fire up your interface stream network instantly and experience zero-latency media playback.</p>
            </FadeInItem>
          </FadeInStagger>
        </div>
      </section>


{/* Full-Bleed Wide Section with Centered Couch Asset */}
<section className="w-full bg-[#1A1A1D] py-16 md:py-24 flex flex-col items-center justify-center overflow-hidden">
  <div className="w-full max-w-7xl px-4 text-center mb-8">
    <span className="mb-4 inline-flex rounded-full bg-[#CA1421] px-4 py-2 text-xs font-black uppercase tracking-widest text-[#F1E8DB]">
      MAXIMUM ENTERTAINMENT COMFORT
    </span>
    <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#F1E8DB] leading-none">
      THE ULTIMATE LIVING ROOM <span className="text-[#FCA9FE]">MATRIX SETUP</span>
    </h2>
  </div>

  {/* 100% Full Width Wrapper Box */}
  <div className="w-full bg-black/20 py-8 flex justify-center items-center transition-all duration-300 hover:drop-shadow-[0_0_50px_rgba(252,169,254,0.15)]">
    <div className="w-full max-w-[1100px] px-6 h-auto aspect-[5/2] flex justify-center items-center">
      <Image
        src="/img/sofa.webp" // Keeping your exact reference name verbatim
        alt="RealMIPTV home entertainment centered premium couch stream layout"
        width={1200}
        height={480}
        priority
        className="h-full w-full object-contain"
        sizes="100vw"
      />
    </div>
  </div>

  <div className="w-full max-w-3xl px-4 text-center mt-10">
    <p className="text-base md:text-lg leading-relaxed text-[#FCA9FE] font-bold">
      Stream your favorite uncompressed live channels while sinking into complete comfort. RealMIPTV bridges high-output infrastructure streams directly to your living room smart terminals.
    </p>
    <div className="w-full flex justify-center mt-8">
      <Link href="/pricing" className="bg-[#F1E8DB] px-10 py-4 text-sm font-black uppercase tracking-widest text-[#CA1421] hover:bg-[#CA1421] hover:text-[#F1E8DB] transition duration-300 rounded-full">
        Unlock Your Live Token Now
      </Link>
    </div>
  </div>
</section>




      {/* Media Grid Section - Solid DB4439 Background */}
      <section id="channels" className="pt-24 bg-[#CA1421] max-w-[100vw] overflow-hidden relative min-h-[400px]">
        <FadeIn className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-between items-start mb-12 gap-6 relative z-10 w-full">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-[#F1E8DB] mb-4 uppercase tracking-tighter leading-none">
              PREMIUM ULTRA HD MATRIX LIBRARY
            </h2>
            <p className="text-[#FF7081] font-bold text-lg">Unlock thousands of continuous streams, original films, and live championship networks through an all-inclusive system configuration.</p>
          </div>
        </FadeIn>
        {isMounted ? (
          <MovieSlider />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto px-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-[2/3] bg-[#1A1A1D] rounded-xl" />
            ))}
          </div>
        )}
      </section>



      {/* Pricing Section */}
      <div className="min-h-[600px] bg-[#1A1A1D]">
        {isMounted ? <PricingSection /> : <div className="h-[600px] bg-transparent" />}
      </div>

      {/* Trust Badges */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F1E8DB] rounded-3xl p-8 md:p-12">
          <FadeInStagger className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <FadeInItem className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#1A1A1D] flex items-center justify-center shrink-0">
                <Lock className="w-8 h-8 text-[#F1E8DB]" />
              </div>
              <div>
                <div className="font-black text-[#1A1A1D] text-xl uppercase tracking-tight">Encrypted Transactions</div>
                <p className="text-[#CA1421] font-bold text-sm">Strict tokens guard your checkout security protocols</p>
              </div>
            </FadeInItem>
            <FadeInItem className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#1A1A1D] flex items-center justify-center shrink-0">
                <ThumbsUp className="w-8 h-8 text-[#F1E8DB]" />
              </div>
              <div>
                <div className="font-black text-[#1A1A1D] text-xl uppercase tracking-tight">Full Assurance Period</div>
                <p className="text-[#CA1421] font-bold text-sm">Risk-free system checkout validation matrix options</p>
              </div>
            </FadeInItem>
            <FadeInItem className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#1A1A1D] flex items-center justify-center shrink-0">
                <LifeBuoy className="w-8 h-8 text-[#F1E8DB]" />
              </div>
              <div>
                <div className="font-black text-[#1A1A1D] text-xl uppercase tracking-tight">Continuous Assistance</div>
                <p className="text-[#CA1421] font-bold text-sm">Direct monitoring dispatch lines open for any hardware needs</p>
              </div>
            </FadeInItem>
            <FadeInItem className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#1A1A1D] flex items-center justify-center shrink-0">
                <Medal className="w-8 h-8 text-[#F1E8DB]" />
              </div>
              <div>
                <div className="font-black text-[#1A1A1D] text-xl uppercase tracking-tight">Elite Grade Network</div>
                <p className="text-[#CA1421] font-bold text-sm">Chosen by elite streaming operators worldwide</p>
              </div>
            </FadeInItem>
          </FadeInStagger>
        </div>
      </section>


      {/* Animated Statistics Trust Section */}
      <section className="py-24 bg-[#CA1421] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn className="text-center mb-12">
            <h3 className="text-4xl md:text-5xl font-black text-[#F1E8DB] mb-4 uppercase tracking-tighter">RealMIPTV BY THE NUMBERS</h3>
            <p className="text-[#FCA9FE] text-base font-bold mt-4">Verified transmission data highlights demonstrating our network superiority.</p>
          </FadeIn>
          <FadeInStagger className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            <FadeInItem className="flex flex-col items-center">
              <span className="text-5xl md:text-7xl font-black text-[#F1E8DB] mb-2"><AnimatedCounter value={20} suffix="K+" /></span>
              <span className="text-sm text-[#1A1A1D] font-black uppercase tracking-widest mt-2">Active Profiles</span>
            </FadeInItem>
            <FadeInItem className="flex flex-col items-center">
              <span className="text-5xl md:text-7xl font-black text-[#F1E8DB] mb-2"><AnimatedCounter value={15} suffix="K+" /></span>
              <span className="text-sm text-[#1A1A1D] font-black uppercase tracking-widest mt-2">Live Nodes</span>
            </FadeInItem>
            <FadeInItem className="flex flex-col items-center">
              <span className="text-5xl md:text-7xl font-black text-[#F1E8DB] mb-2"><AnimatedCounter value={60} suffix="K+" /></span>
              <span className="text-sm text-[#1A1A1D] font-black uppercase tracking-widest mt-2">Media Files</span>
            </FadeInItem>
            <FadeInItem className="flex flex-col items-center">
              <span className="text-5xl md:text-7xl font-black text-[#F1E8DB] mb-2"><AnimatedCounter value={99.9} decimals={1} suffix="%" /></span>
              <span className="text-sm text-[#1A1A1D] font-black uppercase tracking-widest mt-2">Pipeline Uptime</span>
            </FadeInItem>
          </FadeInStagger>
        </div>
      </section>



      {/* Global Server Map */}
      <div className="min-h-[400px] bg-[#1A1A1D]">
        {isMounted ? <GlobalServerMap /> : <div className="h-[400px] bg-transparent" />}
      </div>

      {/* Benefits Section - Solid CA1421 */}
      <section className="py-24 bg-[#CA1421] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-[#F1E8DB] mb-6 uppercase tracking-tighter leading-none">WHY RealMIPTV IS THE ULTIMATE IPTV SERVICE</h2>
            <p className="text-[#FCA9FE] font-bold text-lg max-w-3xl mx-auto">See why smart entertainment architects leave legacy network setups behind to employ our robust transmission modules instead.</p>
          </FadeIn>
          <FadeInStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {[
              { icon: Database, title: "Massive Content Architecture", desc: "RealMIPTV supports over 15,000 premium stream nodes alongside 60,000 high-definition media entertainment volumes updated daily." },
              { icon: Activity, title: "Anti-Freeze Processing Tech", desc: "Our localized network engine automatically flags performance hitches to distribute seamless stream continuity during peak usage hours." },
              { icon: Server, title: "Global Content Infrastructure", desc: "Multiple redundancy servers span over 100 countries to handle your network requirements without localized data throttling bottlenecks." },
              { icon: Trophy, title: "Unrestricted Sports Channels", desc: "Access high-profile arena events, local athletic broadcasts, and worldwide combat leagues effortlessly in one continuous package." },
              { icon: Calendar, title: "Synchronized Schedule Guides", desc: "Track daily broadcast grids accurately using an integrated automated program tracker detailing current time slots." },
              { icon: Users, title: "Simultaneous Core Pipelines", desc: "Connect diverse hardware endpoints concurrently across household arrays so every user preserves distinct station selection tabs." }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-[#1A1A1D] rounded-3xl p-8 border border-white/5 hover:border-[#F1E8DB] transition-all group">
                  <div className="w-14 h-14 rounded-xl bg-[#CA1421] flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-[#F1E8DB]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#F1E8DB] mb-3 uppercase tracking-wide">{item.title}</h3>
                  <p className="text-[#FCA9FE] font-medium">{item.desc}</p>
                </div>
              );
            })}
          </FadeInStagger>
        </div>
      </section>

      {/* Channel Categories - Dark */}
      <section className="py-24 bg-[#1A1A1D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-[#F1E8DB] mb-6 uppercase tracking-tighter leading-none">STATION CATEGORIES</h2>
            <p className="text-[#FCA9FE] font-bold text-lg max-w-3xl mx-auto">Our structured array covers premium hardware terminals and every streaming sector seamlessly.</p>
          </FadeIn>
          <FadeInStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { cat: "Live Sports", channels: "ESPN Matrix, Sky Premium, Arena Feeds, DAZN Hub, Local League Networks", icon: Trophy },
              { cat: "Global News", channels: "CNN, BBC International, Sky Global, CNBC Pipeline, Bloomberg Data Terminal", icon: Globe },
              { cat: "Prime Entertainment", channels: "HBO Hub, Showtime Stream, Starz Library, AMC Networks, FX Original Lines", icon: Tv },
              { cat: "Family & Kids", channels: "Nickelodeon Core, Disney Stream, Cartoon Net, BabyFirst Feeds", icon: Shield },
              { cat: "Worldwide Modules", channels: "Multi-language nodes, Euro Networks, Arabic Streams, LatAm Broadcast Blocks", icon: Globe },
              { cat: "Music Channels", channels: "MTV Core, VH1 Mixes, Stingray Streaming Arrays, Club Music Feeds", icon: Volume2 },
              { cat: "Cinema Vaults", channels: "Paramount Lines, TCM Classics, Syfy Hub, Blockbuster Movie Feeds", icon: Film },
              { cat: "Premium Arena Events", channels: "All major MMA showdowns, Boxing PPV nodes, WWE events, and Championship tracking", icon: Trophy }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-[#F1E8DB] rounded-xl p-4 border border-3 border-[#CA1421] hover:border-[#F1E8DB] transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-5 h-5 text-[#CA1421]" />
                    <h3 className="font-bold text-[#CA1421] text-sm sm:text-base uppercase tracking-wider">{item.cat}</h3>
                  </div>
                  <p className="text-[#1A1A1D] font-medium text-xs">{item.channels}</p>
                </div>
              );
            })}
          </FadeInStagger>
        </div>
      </section>


      {/* Premium Feature Layout Blocks */}
      <section className="bg-[#1A1A1D] py-20">
        <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
          
          {/* Block 1 */}
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative order-1 overflow-hidden rounded-3xl bg-[#CA1421] p-3 rotate-2 transition-transform hover:rotate-0 duration-500">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-video lg:aspect-[5/4]">
                <Image
                  src="/img/image-1.webp"
                  alt="RealMIPTV 4k IPTV encoder streaming quality line configuration hub"
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute left-4 top-4 rounded-full bg-[#1A1A1D] px-4 py-2 text-xs font-black uppercase tracking-widest text-[#F1E8DB]">
                  Premium Quality Pipeline
                </div>
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#1A1A1D] p-4 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-[320px]">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#CA1421] text-[#F1E8DB] shrink-0">
                      <PlayCircle className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-lg font-black uppercase text-[#F1E8DB]">4K Ultra HD Feeds</p>
                      <p className="text-xs font-bold text-[#FCA9FE]">
                        Process high-resolution movies and broadcast shows through active IPTV encoder hdmi systems.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <FadeIn className="order-2">
              <span className="mb-4 inline-flex rounded-full bg-[#CA1421] px-4 py-2 text-xs font-black uppercase tracking-widest text-[#F1E8DB]">
                CRITICAL BROADCAST TRANSMISSION
              </span>
              <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-[#F1E8DB] leading-none mb-4">
                EXPERIENCE ADVANCED <span className="text-[#CA1421]">4K ENCODER FEEDS</span>
              </h3>
              <p className="mt-6 text-base leading-relaxed text-[#FCA9FE] font-bold">
                Employing premium infrastructure means you gain instant integration access across robust digital channels. RealMIPTV streamlines home theater layouts to handle professional IPTV provider feeds smoothly on local client frameworks.
              </p>
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {['Optimized IPTV encoder box tracking', 'Zero buffering playback infrastructure', 'Dynamic movie data storage feeds', 'Compatible with smart terminals & adapters'].map((item) => (
                  <div key={item} className="rounded-2xl bg-[#DB4439] px-4 py-3 text-sm font-bold uppercase text-[#F1E8DB]">✓ {item}</div>
                ))}
              </div>
              
              <div className="w-full flex sm:inline-flex mt-8 px-1">
                <Link href="/pricing" className="w-full sm:w-auto text-center whitespace-nowrap bg-[#F1E8DB] px-8 py-4 text-sm font-black uppercase tracking-widest text-[#CA1421] hover:bg-[#CA1421] hover:text-[#F1E8DB] transition duration-300 rounded-full shrink-0">
                  Get Your Live Token
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Block 2 */}
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <FadeIn className="order-2 lg:order-1">
              <span className="mb-4 inline-flex rounded-full bg-[#DB4439] px-4 py-2 text-xs font-black uppercase tracking-widest text-[#1A1A1D]">
                LIVE CODES & PPV FEEDS
              </span>
              <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-[#F1E8DB] leading-none mb-4">
                DOMINATE THE MOST ELITE <span className="text-[#DB4439]">STADIUM MATCHES</span>
              </h3>
              <p className="mt-6 text-base leading-relaxed text-[#FCA9FE] font-bold">
                Athletic stream subscribers gain access to premier international football leagues, ring events, tennis circuits, and combat showdowns. RealMIPTV routes all live sports events securely through clean, low-latency transmission pipes.
              </p>
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {['Global league networks active', 'Ring sports & PPV special events', 'Low-latency broadcast modules', 'Steady high-bitrate frame streams'].map((item) => (
                  <div key={item} className="rounded-2xl bg-[#CA1421] px-4 py-3 text-sm font-bold uppercase text-[#F1E8DB]">✓ {item}</div>
                ))}
              </div>
              
              <div className="w-full flex sm:inline-flex mt-8 px-1">
                <Link href="/pricing" className="w-full sm:w-auto text-center whitespace-nowrap bg-[#DB4439] px-8 py-4 text-sm font-black uppercase tracking-widest text-[#1A1A1D] hover:bg-[#F1E8DB] hover:text-[#1A1A1D] transition duration-300 rounded-full shrink-0">
                  Unlock Sports Pipelines
                </Link>
              </div>
            </FadeIn>
            <div className="relative order-1 overflow-hidden rounded-3xl bg-[#DB4439] p-3 lg:order-2 -rotate-2 transition-transform hover:rotate-0 duration-500">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-video lg:aspect-[5/4]">
                <Image
                  src="/img/bg-1.webp"
                  alt="RealMIPTV 4k iptv encoder athletic data tracking display"
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute left-4 top-4 rounded-full bg-[#1A1A1D] px-4 py-2 text-xs font-black uppercase tracking-widest text-[#F1E8DB]">
                  Active Network Stream
                </div>
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#1A1A1D] p-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#DB4439] text-[#1A1A1D]">
                      <Trophy className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-lg font-black uppercase text-[#F1E8DB]">VIP Sports Matrix</p>
                      <p className="text-xs font-bold uppercase tracking-widest text-[#FCA9FE]">High-Output Stadium Feeds</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Comparison Table */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#CA1421]/10 px-4 py-2 rounded-full border border-[#CA1421]/20 mb-6">
              <BarChart className="w-4 h-4 text-[#FCA9FE]" />
              <span className="text-[#FCA9FE] font-bold text-sm uppercase tracking-wider">Comparison Matrix</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#F1E8DB] mb-6 uppercase tracking-tight">RealMIPTV VS TRADITIONAL CABLE CORDS</h2>
            <p className="text-[#F1E8DB]/60 text-lg max-w-3xl mx-auto">See why thousands are cutting the cord and switching to RealMIPTV, the smarter, more affordable IPTV solution.</p>
          </FadeIn>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <div className="bg-gradient-to-br from-[#1A1A1D]/80 to-black/80 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden">
              <div className="grid grid-cols-3 gap-0">
                <div className="p-6 border-b border-r border-white/10 bg-white/5"><h3 className="text-xl font-bold text-white">Feature</h3></div>
                <div className="p-6 border-b border-r border-white/10 bg-gradient-to-r from-[#CA1421]/10 to-transparent"><h3 className="text-xl font-bold text-[#FCA9FE]">RealMIPTV</h3></div>
                <div className="p-6 border-b border-white/10"><h3 className="text-xl font-bold text-white/40">Traditional Cable</h3></div>
                
                {[
                  { feature: "Monthly Cost", us: "Flexible custom plans", cable: "$80-$150 per month", highlight: true },
                  { feature: "Contract Required", us: "No contract", cable: "12-24 month commitment" },
                  { feature: "Live Channels", us: "15,000+", cable: "100-300", highlight: true },
                  { feature: "VOD Library", us: "60,000+ movies & series", cable: "Limited or pay-per-view" },
                  { feature: "4K Streaming", us: "Yes", cable: "Rarely", usIcon: true },
                  { feature: "Multi-device Support", us: "Unlimited devices", cable: "Extra fees per TV", usIcon: true },
                  { feature: "Sports PPV Included", us: "All included", cable: "Extra $50-$100 per event", usIcon: true },
                  { feature: "Global Channels", us: "100+ countries", cable: "Local only", highlight: true }
                ].map((row, idx) => (
                  <div key={idx} className="grid grid-cols-3 gap-0 contents">
                    <div className={`p-6 border-r border-white/5 ${idx % 2 === 0 ? 'bg-white/5' : ''}`}><span className="text-white/80 font-medium">{row.feature}</span></div>
                    <div className={`p-6 border-r border-white/5 ${idx % 2 === 0 ? 'bg-white/5' : ''}`}>
                      {row.usIcon ? (
                        <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-[#FCA9FE]" /><span className="text-[#FCA9FE]">{row.us}</span></div>
                      ) : (
                        <span className={`${row.highlight ? 'text-[#FCA9FE] font-bold' : 'text-white/80'}`}>{row.us}</span>
                      )}
                    </div>
                    <div className={`p-6 ${idx % 2 === 0 ? 'bg-white/5' : ''}`}><span className="text-white/40">{row.cable}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-6">
            {[
              { feature: "Monthly Cost", us: "Flexible custom plans", cable: "$80-$150/month" },
              { feature: "Contract Required", us: "No contract", cable: "12-24 month commitment" },
              { feature: "Live Channels", us: "15,000+", cable: "100-300" },
              { feature: "VOD Library", us: "60,000+ movies & series", cable: "Limited" },
              { feature: "4K Streaming", us: "Yes", cable: "Rarely" },
              { feature: "Multi-device", us: "Unlimited", cable: "Extra fees" },
              { feature: "Sports PPV", us: "All included", cable: "Extra $50-100" },
              { feature: "Global Channels", us: "100+ countries", cable: "Local only" }
            ].map((row, idx) => (
              <div key={idx} className="bg-gradient-to-br from-white/[0.01] to-white/[0.03] backdrop-blur-sm rounded-2xl border border-white/5 p-6">
                <div className="text-center mb-4"><span className="text-white/60 text-sm uppercase tracking-wider">{row.feature}</span></div>
                <div className="flex justify-between items-center">
                  <div className="text-left"><div className="text-[#CA1421] font-bold text-lg">{row.us}</div><div className="text-[#CA1421]/60 text-xs">RealMIPTV Matrix</div></div>
                  <div className="text-right"><div className="text-white/40 line-through text-lg">{row.cable}</div><div className="text-white/20 text-xs">Cable</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Explicit Custom Colors, F1E8DB Background, Player Icons */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#F1E8DB] mb-6 uppercase tracking-tight">TRUSTED BY OVER <span className="text-[#CA1421]">20,000+ STREAM SYSTEM</span> ARCHITECTS</h2>
          <p className="text-[#FCA9FE] text-lg font-bold max-w-2xl mx-auto">Connect with a global collective of screen operators who overhauled their media display frameworks using RealMIPTV portals.</p>
        </FadeIn>
        <FadeInStagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Marcus V.", text: "I've run through several broadcast networks, but RealMIPTV operates with absolute clarity. The 4K hardware links process without a single frame delay.", role: "Media Systems Engineer" },
            { name: "Sophia L.", text: "Completely discarded my old service contract boxes. This platform delivers all critical feeds my network requires plus thousands of global nodes.", role: "Home Theater Architect" },
            { name: "Damian K.", text: "The international coverage parameters are incredibly wide. RealMIPTV provides the most robust transmission layout I have executed to date.", role: "Sovereign Network Client" }
          ].map((testimonial, idx) => (
            <div key={idx} className="bg-[#F1E8DB] rounded-3xl p-8 border-4 border-[#CA1421] shadow-2xl transition-transform hover:-translate-y-2 duration-300">
              <div className="flex gap-2 mb-6 items-center">
                <div className="w-12 h-12 rounded-full bg-[#CA1421] flex items-center justify-center shrink-0">
                  <MonitorPlay className="w-6 h-6 text-[#F1E8DB]" />
                </div>
                <div className="h-1 w-full bg-[#1A1A1D]/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#CA1421] w-[85%]" />
                </div>
              </div>
              <p className="text-[#1A1A1D] font-bold text-lg leading-relaxed mb-8 italic">"{testimonial.text}"</p>
              <div className="border-t border-[#1A1A1D]/20 pt-4">
                <div className="font-black text-[#1A1A1D] text-xl uppercase tracking-tight">{testimonial.name}</div>
                <div className="text-[#CA1421] text-sm font-black uppercase tracking-wider mt-1">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </FadeInStagger>
      </section>

      {/* Device Support */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full relative">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-black text-[#F1E8DB] mb-6 uppercase tracking-tight">OPERATIONAL ACROSS ALL HARDWARE TERMINALS</h2>
          <p className="text-[#F1E8DB]/60 text-lg max-w-3xl mx-auto mb-16">RealMIPTV adapts fluidly to your target hardware. Deploy our sleek software files and initiate crystal clear processing feeds instantly.</p>
        </FadeIn>
        <FadeInStagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 relative z-10">
          {[
            { tag: "Smart TV Terminal", icon: Tv2 },
            { tag: "Android Processing Units", icon: Cpu },
            { tag: "iOS & Apple TV Displays", icon: MonitorSmartphone },
            { tag: "Firestick Adapters", icon: Zap },
            { tag: "PC / Desktop Monitors", icon: MonitorPlay },
            { tag: "MAG Dedicated Boxes", icon: ShieldCheck },
          ].map((device) => {
            const Icon = device.icon;
            return (
              <div key={device.tag} className="bg-white/[0.02] backdrop-blur-sm border border-white/5 rounded-3xl p-6 flex flex-col items-center justify-center gap-4 hover:border-[#FCA9FE]/40 hover:bg-white/[0.04] hover:-translate-y-2 transition-all cursor-pointer group">
                <Icon className="w-12 h-12 text-white/20 group-hover:text-[#FCA9FE] group-hover:scale-110 transition-all" />
                <span className="text-sm font-bold text-[#F1E8DB]/80 group-hover:text-[#F1E8DB] text-center">{device.tag}</span>
              </div>
            );
          })}
        </FadeInStagger>
      </section>

      {/* FAQ Wrapper */}
      <div className="min-h-[400px] bg-[#1A1A1D]">
        {isMounted ? <FAQ /> : <div className="h-[400px] bg-transparent" />}
      </div>

      {/* Blog Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
        <FadeIn className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 relative z-10">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-[#F1E8DB] mb-4 uppercase tracking-tight">LATEST <span className="text-[#CA1421]">NETWORK LOGS & TUTORIALS</span></h2>
            <p className="text-[#FCA9FE] text-lg font-bold">Stay aligned with modern IPTV service revisions, node updates, and hardware processing modifications.</p>
          </div>
          
          <div className="flex shrink-0">
            <Link href="/blog" className="whitespace-nowrap px-6 py-3 rounded-full border border border-white/10 text-[#F1E8DB] font-bold hover:bg-white/5 transition-colors flex items-center gap-2 group shrink-0">
              <span>View All Dossiers</span><ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#FCA9FE]" />
            </Link>
          </div>
        </FadeIn>
        
        <FadeInStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {blogPosts.slice(0, 3).map((post) => (
            <div key={post.id} className="group cursor-pointer">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative aspect-video rounded-3xl overflow-hidden mb-6 bg-white/[0.01] border border-white/5 shadow-lg group-hover:border-[#DB4439]/40 transition-colors duration-300">
                  <Image 
                    src={post.image} 
                    alt={`${post.title} - RealMIPTV Technical Article`} 
                    width={800}
                    height={450}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-[#1A1A1D]/40" />
                  <div className="absolute bottom-6 left-6">
                    <span className="px-3 py-1 bg-[#CA1421] text-[#F1E8DB] text-[10px] font-black uppercase tracking-widest rounded-lg inline-block">{post.author}</span>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[#F1E8DB] mb-3 group-hover:text-[#CA1421] transition-colors tracking-tight line-clamp-2 uppercase">{post.title}</h3>
                <p className="text-[#F1E8DB]/60 text-sm md:text-base mb-4 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[#FCA9FE] uppercase tracking-widest group-hover:gap-3 transition-all">
                  Read File<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          ))}
        </FadeInStagger>
      </section>
        
      {/* Final CTA Section */}
      <section className="relative overflow-hidden py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#1A1A1D]">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#CA1421]/20 bg-black shadow-[0_0_80px_rgba(202,20,33,0.08)] lg:rounded-[3rem]">
            <Image
              src="/img/bg-2.webp"
              alt="RealMIPTV high speed secure IPTV service network allocation framework"
              width={1400}
              height={600}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-30 brightness-[0.4]"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#CA1421]/15 blur-[110px]" />

            <FadeIn className="relative z-10 px-6 py-14 text-center sm:px-10 sm:py-16 md:px-14 md:py-20 lg:px-20 lg:py-24">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#CA1421]/30 bg-[#CA1421]/10 px-4 py-2 backdrop-blur-md">
                <svg className="h-4 w-4 text-[#FCA9FE]" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2L13 7L18 8L14 12L15 18L10 15L5 18L6 12L2 8L7 7L10 2Z" /></svg>
                <span className="text-xs font-black uppercase tracking-[0.22em] text-[#FCA9FE]">Elite Processing Tiers</span>
              </div>
              <h2 className="mx-auto max-w-5xl text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase text-[#F1E8DB] leading-none mb-6">
                UPGRADE YOUR <br/><span className="text-[#CA1421]">ENTERTAINMENT SYSTEM</span>
              </h2>
              <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#F1E8DB]/70 md:text-lg">
                Initialize direct stream links, premium sports modules, and media vault data grids in full 4K output through the RealMIPTV terminal configuration. Fast profile deployment across any terminal node infrastructure.
              </p>
              <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {[
                  ['15K+', 'Live Stations'],
                  ['4K Ultra', 'Encoder Feeds'],
                  ['99.9%', 'Pipeline Flow'],
                  ['24/7', 'Operator Access'],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/5 bg-black/60 p-4 backdrop-blur-md">
                    <div className="text-2xl font-black text-[#CA1421] sm:text-3xl">{value}</div>
                    <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-[#F1E8DB]/50">{label}</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mx-auto px-4">
                <Link href="/pricing" className="w-full sm:w-auto text-center whitespace-nowrap rounded-full bg-[#CA1421] px-10 py-4 text-sm font-black uppercase tracking-widest text-[#F1E8DB] shadow-[0_0_30px_rgba(202,20,33,0.35)] hover:bg-[#DB4439] transition-all hover:scale-105 shrink-0">
                  View Licensing Allocations
                </Link>
                <Link href="/setup" className="w-full sm:w-auto text-center whitespace-nowrap inline-flex items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-bold text-[#F1E8DB] backdrop-blur-md hover:bg-white/10 transition-all shrink-0">
                  <Settings className="h-5 w-5 text-[#FCA9FE] shrink-0" /> Hardware Setup Rules
                </Link>
              </div>
              
              <p className="mt-8 text-sm font-medium text-[#F1E8DB]/50">Protected Datastreams • Verified Token Checkout • Instant Stream Authorization</p>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}