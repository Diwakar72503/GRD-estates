'use client';

import { motion } from 'motion/react';
import { Search, MapPin, Bed, Bath, Square, ChevronRight, Menu, Phone } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const FEATURED_PROPERTIES = [
  {
    id: 1,
    title: 'The Crimson Penthouse',
    location: '1000 Skyline Ave, Metropolis',
    price: '$4,500,000',
    beds: 4,
    baths: 4.5,
    sqft: 4200,
    image: 'https://picsum.photos/seed/house1/800/600',
  },
  {
    id: 2,
    title: 'Modern Architecture Villa',
    location: '42 Sunset Blvd, Vinewood',
    price: '$8,250,000',
    beds: 6,
    baths: 7,
    sqft: 8500,
    image: 'https://picsum.photos/seed/house2/800/600',
  },
  {
    id: 3,
    title: 'Minimalist Downtown Loft',
    location: '88 Tech District, Silicon Hub',
    price: '$2,100,000',
    beds: 2,
    baths: 2,
    sqft: 2100,
    image: 'https://picsum.photos/seed/house3/800/600',
  },
  {
    id: 4,
    title: 'Lakeside Retreat',
    location: '101 Pine Haven, Crystal Lake',
    price: '$3,850,000',
    beds: 5,
    baths: 4,
    sqft: 5200,
    image: 'https://picsum.photos/seed/house4/800/600',
  }
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background ambient gradient */}
      <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-br from-red-900/20 via-zinc-950 to-zinc-950 pointer-events-none -z-10" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-red-500 to-red-800 flex items-center justify-center">
                <span className="font-display font-bold text-lg leading-none">G</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight">GRD Estates</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Properties</a>
              <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Developments</a>
              <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">About</a>
              <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Contact</a>
              <button className="px-5 py-2.5 bg-zinc-100 hover:bg-white text-zinc-900 text-sm font-medium rounded-full transition-colors">
                List Your Property
              </button>
            </div>

            <button 
              className="md:hidden p-2 text-zinc-400 hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/30 border border-red-900/50 text-red-400 text-xs font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              New Luxury Listings Available
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter leading-[1.1] mb-6">
              Discover your next <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">
                masterpiece.
              </span>
            </h1>
            <p className="text-zinc-400 text-lg mb-10 max-w-xl leading-relaxed">
              Elevate your standards. We curate the most exclusive luxury real estate properties 
              for discerning buyers worldwide, blending sophisticated design with prime locations.
            </p>

            <div className="bg-zinc-900/50 border border-zinc-800 p-2 text-zinc-50 rounded-2xl flex flex-col sm:flex-row gap-2 max-w-2xl backdrop-blur-sm">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-zinc-950 rounded-xl border border-zinc-800/50">
                <Search className="w-5 h-5 text-zinc-500" />
                <input 
                  type="text" 
                  placeholder="City, neighborhood, or zip" 
                  className="bg-transparent border-none outline-none w-full text-sm placeholder:text-zinc-600 focus:ring-0"
                />
              </div>
              <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white font-medium rounded-xl transition-all whitespace-nowrap shadow-[0_0_20px_rgba(220,38,38,0.2)]">
                Search Properties
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[600px] rounded-3xl overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10 opacity-60" />
            <Image 
              src="https://picsum.photos/seed/hero/2000/1200"
              alt="Luxury home exterior"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-8 left-8 right-8 z-20">
              <div className="bg-zinc-950/80 backdrop-blur-md border border-zinc-800 rounded-2xl p-6 flex justify-between items-center">
                <div>
                  <p className="text-zinc-400 text-sm mb-1">Featured Listing</p>
                  <p className="font-display font-medium text-xl">The Obsidian House</p>
                </div>
                <div className="text-right">
                  <p className="text-red-400 font-medium text-xl">$12,500,000</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4">Exclusive Collection</h2>
              <p className="text-zinc-400 max-w-xl">Curated residential masterpieces handpicked for architectural significance and premium location.</p>
            </div>
            <button className="hidden sm:flex items-center gap-2 text-red-500 hover:text-red-400 font-medium text-sm transition-colors group">
              View all listings 
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PROPERTIES.map((property, i) => (
              <motion.div 
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group cursor-pointer rounded-2xl bg-zinc-900/40 border border-zinc-800/50 overflow-hidden hover:border-red-900/50 transition-colors"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-zinc-950/80 backdrop-blur text-xs font-semibold px-3 py-1 rounded-full border border-zinc-800">
                    For Sale
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xl font-display tracking-tight text-red-500 font-semibold mb-2">
                    {property.price}
                  </div>
                  <h3 className="font-medium text-zinc-100 mb-1 line-clamp-1">{property.title}</h3>
                  <div className="flex items-center gap-1.5 text-zinc-500 text-sm mb-4">
                    <MapPin className="w-3.5 h-3.5" />
                    <span className="truncate">{property.location}</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-400 text-sm border-t border-zinc-800 pt-4">
                    <div className="flex items-center gap-1.5">
                      <Bed className="w-4 h-4 text-zinc-500" />
                      <span>{property.beds}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bath className="w-4 h-4 text-zinc-500" />
                      <span>{property.baths}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Square className="w-4 h-4 text-zinc-500" />
                      <span>{property.sqft} sqft</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 to-red-950/20 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6"
              >
                Redefining the <br />
                luxury experience.
              </motion.h2>
              <div className="space-y-8">
                {[
                  {
                    title: 'White-Glove Service',
                    desc: 'A dedicated advisory team available 24/7 to manage every detail of your real estate journey.'
                  },
                  {
                    title: 'Global Network',
                    desc: 'Unprecedented access to off-market properties and international buyers across 50+ countries.'
                  },
                  {
                    title: 'Data-Driven Insights',
                    desc: 'Proprietary market analysis ensuring your investments continuously outperform the market.'
                  }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-red-950/50 border border-red-900/50 flex items-center justify-center shrink-0">
                      <div className="w-4 h-4 bg-red-500 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium mb-2">{item.title}</h3>
                      <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative h-[700px] rounded-3xl overflow-hidden border border-zinc-800">
              <Image 
                src="https://picsum.photos/seed/interior/1200/800"
                alt="Modern interior design"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-zinc-950/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-red-900/10" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-6">
            Ready to find your sanctuary?
          </h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-2xl mx-auto">
            Connect with our elite advisors today to discuss your real estate portfolio, 
            schedule private viewings, or list your property with GRD Estates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-zinc-950 hover:bg-zinc-200 font-medium rounded-full transition-colors flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              Schedule a Consultation
            </button>
            <button className="px-8 py-4 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-white font-medium rounded-full transition-colors">
              Browse Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-red-500 to-red-800 flex items-center justify-center">
                  <span className="font-display font-bold text-lg leading-none">G</span>
                </div>
                <span className="font-display font-bold text-xl tracking-tight">GRD Estates</span>
              </div>
              <p className="text-zinc-500 text-sm max-w-xs mb-6">
                Curating the globe&apos;s finest real estate for those who demand excellence in every detail.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-zinc-300">Properties</h4>
              <ul className="space-y-3 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-red-400 transition-colors">Penthouses</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Villas</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Estates</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Developments</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-zinc-300">Company</h4>
              <ul className="space-y-3 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-red-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Our Agents</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-red-400 transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-zinc-300">Contact</h4>
              <ul className="space-y-3 text-sm text-zinc-500">
                <li>1000 Skyline Ave, Floor 88</li>
                <li>Metropolis, NY 10001</li>
                <li>+1 (800) 555-0199</li>
                <li>info@grd.com</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-900 text-sm text-zinc-600">
            <p>© {new Date().getFullYear()} GRD Estates. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-300 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
