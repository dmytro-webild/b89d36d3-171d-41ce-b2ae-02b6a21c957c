"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award, Star, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeMediumTitles"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Experience",
          id: "about",
        },
        {
          name: "Menu",
          id: "signature-dishes",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Visit",
          id: "location",
        },
      ]}
      brandName="Reykjavík Kitchen"
      button={{
        text: "Book Table",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="Reykjavík Kitchen"
      description="Icelandic Cuisine, Elevated to an Unforgettable Experience. A 4.8★ dining destination loved by over 2,200 guests — where refined flavours meet warmth, atmosphere, and exceptional service."
      buttons={[
        {
          text: "Book a Table",
          href: "#contact",
        },
        {
          text: "View Menu",
          href: "#signature-dishes",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/decorated-wedding-reception-venue-with-view-sea-through-windows_637285-1001.jpg"
      imageAlt="Reykjavík Kitchen Luxury Atmosphere"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "4.8★",
          title: "Rating",
          description: "Global average rating",
          icon: Star,
        },
        {
          id: "m2",
          value: "2,200+",
          title: "Guest Reviews",
          description: "Satisfied diners served",
          icon: Users,
        },
        {
          id: "m3",
          value: "Top-Rated",
          title: "Dining Choice",
          description: "Reykjavík culinary staple",
          icon: Award,
        },
      ]}
      title="Loved by Guests"
      description="Consistent 4.8★ excellence across all major platforms."
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="A Dining Experience That Feels Both Refined and Personal"
      buttons={[
        {
          text: "Reserve Now",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="signature-dishes" data-section="signature-dishes">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "d1",
          name: "Lamb Ribeye",
          price: "Premium",
          variant: "Meat",
          imageSrc: "http://img.b2bpic.net/free-photo/eating-dinner-beef-lamb-tomato-sauce-with-cutlery_114579-1931.jpg",
        },
        {
          id: "d2",
          name: "Coffee Cured Salmon",
          price: "Refined",
          variant: "Seafood",
          imageSrc: "http://img.b2bpic.net/free-photo/cheesecake-with-pistachio-sauce-mint-chocolate-cream-red-plate_114579-3081.jpg",
        },
        {
          id: "d3",
          name: "Black Pasta",
          price: "Signature",
          variant: "Pasta",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-tagliatelle-bolognese-black-background_181624-57879.jpg",
        },
        {
          id: "d4",
          name: "Skyr Crème Brûlée",
          price: "Local Twist",
          variant: "Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-radish-meal-with-meat-inside-white-plate-table-food-meal-dinner-restaurant_140725-28248.jpg",
        },
        {
          id: "d5",
          name: "Arctic Char",
          price: "Fresh",
          variant: "Seafood",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-bread-near-fruit-toast_23-2147798978.jpg",
        },
        {
          id: "d6",
          name: "Reindeer Tartare",
          price: "Local",
          variant: "Meat",
          imageSrc: "http://img.b2bpic.net/free-photo/salad-served-with-crispy-cracker-green-vegetables_114579-1717.jpg",
        },
      ]}
      title="Signature Dishes"
      description="A curated menu blending tradition, creativity, and bold flavour."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          role: "Traveler",
          company: "TripAdvisor",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-enjoying-food-restaurant_23-2149269175.jpg",
        },
        {
          id: "t2",
          name: "Michael D.",
          role: "Foodie",
          company: "Google",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-her-boyfriend-holding-hands-while-toasting-with-champagne-while-having-dinner-dining-table_637285-3596.jpg",
        },
        {
          id: "t3",
          name: "Elena R.",
          role: "Visitor",
          company: "Yelp",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/tuna-salad-with-eggs-glass-wine_140725-6859.jpg",
        },
        {
          id: "t4",
          name: "David K.",
          role: "Local",
          company: "Google",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-happy-friends-table_23-2149213365.jpg",
        },
        {
          id: "t5",
          name: "Jessica L.",
          role: "Guest",
          company: "TripAdvisor",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-young-woman-hands-holds-two-burgers-blurred-background_169016-43235.jpg",
        },
      ]}
      title="What Our Guests Say"
      description="Authentic feedback from international visitors."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Premium Ingredients",
          description: "Locally sourced and carefully selected.",
          imageSrc: "http://img.b2bpic.net/free-photo/salad-with-red-caviar-salmon-avocado_140725-6797.jpg",
          imageAlt: "Ingredients",
        },
        {
          title: "Cozy Atmosphere",
          description: "Intimate setting for any occasion.",
          imageSrc: "http://img.b2bpic.net/free-photo/royal-dining-room-with-wooden-furniture-chandeliers_114579-2222.jpg",
          imageAlt: "Atmosphere",
        },
        {
          title: "Seamless Booking",
          description: "Easy reservation process for peace of mind.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-breakfast-sandwiches-with-salmon-avocado-with-copy-space_23-2148797019.jpg",
          imageAlt: "Booking",
        },
      ]}
      title="Why Choose Reykjavík Kitchen"
      description="A refined atmosphere designed for memorable moments."
    />
  </div>

  <div id="location" data-section="location">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "canvas-reveal",
      }}
      text="Visit Us at Rauðarárstígur 8, 105 Reykjavík. Open Tuesday–Sunday, 17:00–22:00. Reserve your table for an unforgettable evening."
      buttons={[
        {
          text: "Get Directions",
          href: "https://maps.google.com",
        },
        {
          text: "Call Now",
          href: "tel:+3545620020",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Book a Table",
              href: "#contact",
            },
            {
              label: "Explore Menu",
              href: "#signature-dishes",
            },
          ],
        },
        {
          items: [
            {
              label: "Location",
              href: "#location",
            },
            {
              label: "About Us",
              href: "#about",
            },
          ],
        },
      ]}
      logoText="Reykjavík Kitchen"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
