import React from 'react';
import { Layout } from '../components/layout/Layout';
import { SectionHeader } from '../components/sections/SectionHeader';
import { Button } from '../components/ui/Button';
import { SEOHead } from '../components/seo/SEOHead';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const Home: React.FC = () => {
  const featuredBrands = [
    {
      name: 'CHIBUKU',
      description: 'The original and most loved sorghum beer, brewed for the people.',
      imageUrl: '/images/unb-reference/brand-chibuku.jpg',
      slug: 'chibuku',
    },
    {
      name: 'IJUBA',
      description: 'A premium maize beer with a rich heritage and exceptional taste.',
      imageUrl: '/images/unb-reference/brand-ijuba.jpg',
      slug: 'ijuba',
    },
    {
      name: 'LEOPARD',
      description: 'A crisp, refreshing lager that delivers bold taste and quality.',
      imageUrl: '/images/unb-reference/brand-leopard.jpg',
      slug: 'leopard',
    },
    {
      name: 'UKHOZI MAGEU',
      description: 'A traditional cultured maize drink, nourishing and refreshing.',
      imageUrl: '/images/unb-reference/brand-ukhozi-mageu.jpg',
      slug: 'ukhozi-mageu',
    },
  ];

  const latestNews = [
    {
      title: 'Supporting Local Communities',
      summary: 'Creating opportunities and supporting the communities we serve.',
      slug: 'supporting-local-communities',
    },
    {
      title: 'Celebrating African Brewing Heritage',
      summary: "Honouring the traditions behind South Africa's favourite sorghum beers.",
      slug: 'celebrating-african-brewing-heritage',
    },
  ];

  return (
    <Layout>
      <SEOHead
        title="United National Breweries | Traditional African Beer & Beverages"
        description="South Africa's premier manufacturer of traditional sorghum beer and non-alcoholic beverages since 1989. Discover our heritage brands including Chibuku, Ijuba, and Leopard."
        canonicalUrl="https://unb.co.za/"
      />

      {/* ============================================================
          1. HERO SECTION — matches reference exactly
          ============================================================ */}
      <div className="relative w-full min-h-[480px] lg:min-h-[520px] flex items-center overflow-hidden">
        {/* Background image */}
        <img
          src="/images/unb-reference/home-hero.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
        {/* Dark overlay — left heavy, fades right */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />

        {/* Hero text content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full">
          <div style={{ maxWidth: '520px' }}>
            {/* Main heading */}
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight text-white">
              Celebrating African Brewing Heritage
            </h1>

            {/* Bold subtitle */}
            <p className="text-lg sm:text-xl font-bold text-white leading-snug mt-3">
              Connecting Communities Through Quality Traditional Beverages
            </p>

            {/* Amber accent underline — matches reference */}
            <div className="h-0.5 w-16 bg-unb-amber mt-4 mb-4" />

            {/* Paragraph text */}
            <p className="text-sm text-white/90 leading-relaxed">
              Sed malesuada et eros ut vehicula. Maecenas vel interdum leo. Quisque euismod odio libero, in porttitor magna euismod vel. Praesent placerat vulputate maximus. Sed ut sapien faucibus, congue libero eu, tristique mauris. Duis eget porttitor eros.
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 mt-6">
              <Link
                to="/about"
                className="inline-flex items-center justify-center font-bold tracking-wider text-xs px-6 py-2.5 bg-unb-amber hover:bg-amber-600 text-white transition-colors uppercase"
              >
                MORE ABOUT US
              </Link>
              <Link
                to="/brands"
                className="inline-flex items-center justify-center font-bold tracking-wider text-xs px-6 py-2.5 border-2 border-white text-white hover:bg-white/10 transition-colors uppercase"
              >
                EXPLORE OUR BRANDS
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================
          2. ABOUT UNB SECTION — matches reference exactly
          ============================================================ */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left: Text */}
            <div>
              {/* ABOUT UNB tag */}
              <span className="text-xs font-bold tracking-widest text-unb-amber uppercase">
                ABOUT UNB
              </span>
              {/* Title */}
              <h2 className="text-3xl font-black text-unb-navy mt-1 tracking-tight">
                Rooted in Tradition
              </h2>
              {/* Amber underline */}
              <div className="h-0.5 w-12 bg-unb-amber mt-2 mb-5" />
              {/* Paragraphs */}
              <p className="text-sm text-gray-700 leading-relaxed">
                For generations, United National Breweries has been at the heart of African communities, preserving authentic brewing traditions while embracing innovation.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed mt-4">
                We are committed to producing quality beverages that celebrate our heritage, create opportunities, and bring people together.
              </p>
              {/* Button */}
              <div className="mt-8">
                <Button href="/about" variant="navy">
                  MORE ABOUT US
                </Button>
              </div>
            </div>

            {/* Right: Image */}
            <div>
              <img
                src="/images/unb-reference/home-about.jpg"
                alt="African community sharing traditional beverages"
                className="w-full object-cover rounded-sm"
                style={{ aspectRatio: '4/3' }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================
          3. OUR BRANDS SECTION — matches reference exactly
          ============================================================ */}
      <section className="py-16 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <span className="text-xs font-bold tracking-widest text-unb-amber uppercase">
            OUR BRANDS
          </span>
          <h2 className="text-3xl font-black text-unb-navy mt-1 tracking-tight">
            Some of Our Iconic African Beers
          </h2>
          <div className="h-0.5 w-12 bg-unb-amber mt-2 mb-10" />

          {/* Four brand cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBrands.map((brand) => (
              <div
                key={brand.slug}
                className="bg-white border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col group"
              >
                {/* Brand image */}
                <div className="relative overflow-hidden" style={{ height: '200px' }}>
                  <img
                    src={brand.imageUrl}
                    alt={brand.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                {/* Brand card content */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-base font-black text-unb-navy tracking-tight">
                    {brand.name}
                  </h3>
                  <p className="text-sm text-gray-700 mt-2 leading-relaxed flex-grow">
                    {brand.description}
                  </p>
                  <div className="mt-4">
                    <Link
                      to={`/brands/${brand.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-unb-navy hover:text-unb-amber tracking-wider uppercase transition-colors"
                    >
                      DISCOVER MORE <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Explore All Brands button */}
          <div className="mt-10">
            <Button href="/brands" variant="navy">
              EXPLORE ALL BRANDS
            </Button>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. SUSTAINABILITY SECTION — matches reference split layout
          ============================================================ */}
      <section className="bg-white">
        <div className="flex flex-col lg:flex-row w-full min-h-[380px]">

          {/* Left: Sorghum field image */}
          <div className="w-full lg:w-1/2 min-h-[280px] lg:min-h-0 relative">
            <img
              src="/images/unb-reference/home-sustainability.jpg"
              alt="Sorghum fields at sunset"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Right: Navy blue panel */}
          <div className="w-full lg:w-1/2 bg-unb-navy text-white flex flex-col justify-center px-8 py-14 sm:px-12 lg:px-16">
            <span className="text-xs font-bold tracking-widest text-unb-amber uppercase mb-2">
              SUSTAINABILITY
            </span>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight">
              Brewing a Better Tomorrow
            </h2>
            <div className="h-0.5 w-12 bg-white/60 mt-3 mb-5" />
            <p className="text-sm text-blue-100 leading-relaxed mb-8 max-w-md">
              We are committed to sustainable practices that protect our environment, support local communities, and build a better future for generations to come.
            </p>
            <div>
              <Button href="/sustainability" variant="primary">
                SEE OUR IMPACT
              </Button>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================
          5. CAREERS + NEWS SECTION — matches reference exactly
          ============================================================ */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">

            {/* LEFT: Careers */}
            <div className="lg:pr-12 lg:border-r lg:border-gray-200 pb-10 lg:pb-0">
              {/* Header */}
              <span className="text-xs font-bold tracking-widest text-unb-amber uppercase">
                CAREERS
              </span>
              <h2 className="text-3xl font-black text-unb-navy mt-1 tracking-tight">
                Grow With Us
              </h2>
              <div className="h-0.5 w-12 bg-unb-amber mt-2 mb-6" />

              {/* Two columns: text left (wider), image right (narrower portrait) */}
              <div className="grid gap-6 items-start" style={{ gridTemplateColumns: '1fr 180px' }}>
                {/* Text */}
                <div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    From brewing and production to distribution and leadership, our people are at the heart of everything we do. Discover opportunities to grow, learn, and make an impact.
                  </p>
                </div>
                {/* Portrait image — tall, cropped like reference */}
                <div className="overflow-hidden">
                  <img
                    src="/images/unb-reference/home-careers.jpg"
                    alt="UNB Brewery Team Member"
                    className="w-full object-cover object-top"
                    style={{ aspectRatio: '3/4', height: '220px' }}
                  />
                </div>
              </div>

              {/* Button */}
              <div className="mt-6">
                <Button href="/careers" variant="navy">
                  VIEW OPPORTUNITIES
                </Button>
              </div>
            </div>

            {/* RIGHT: News */}
            <div className="lg:pl-12 pt-10 lg:pt-0">
              {/* Header */}
              <span className="text-xs font-bold tracking-widest text-unb-amber uppercase">
                NEWS &amp; MEDIA
              </span>
              <h2 className="text-3xl font-black text-unb-navy mt-1 tracking-tight">
                Latest News
              </h2>
              <div className="h-0.5 w-12 bg-unb-amber mt-2 mb-6" />

              {/* News items */}
              <div className="space-y-6">
                {latestNews.map((news) => (
                  <div key={news.slug} className="pl-4 border-l-4 border-[#8B6914] py-1">
                    <h4 className="text-sm font-black text-unb-amber">
                      {news.title}
                    </h4>
                    <p className="text-sm text-gray-700 mt-1 leading-relaxed">
                      {news.summary}{' '}
                      <Link
                        to={`/news/${news.slug}`}
                        className="text-xs font-bold text-unb-navy hover:text-unb-amber uppercase tracking-wide"
                      >
                        READ MORE →
                      </Link>
                    </p>
                  </div>
                ))}
              </div>

              {/* Button */}
              <div className="mt-8">
                <Button href="/news" variant="navy">
                  VIEW ALL NEWS
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
};
