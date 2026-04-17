"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Clock, Heart, Wheat } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="large"
        background="circleGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Custom Cakes",
          id: "products",
        },
        {
          name: "Menu",
          id: "features",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Maharashtra Bakery"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Pune's Most Loved Bakery — Baked with Passion"
      description="Fresh-baked every morning, crafted with care, delivered with love. From our oven to your table in minutes."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-desserts-tray-with-milk-tea_23-2148696267.jpg?_wi=1",
          imageAlt: "fresh artisanal bread bakery interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/crop-person-kneading-dough_23-2147749558.jpg?_wi=1",
          imageAlt: "baker hands kneading dough",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/bakery-atmospheric-photo_1321-4640.jpg",
          imageAlt: "fresh artisanal bread bakery interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pastry-trays_23-2149233684.jpg",
          imageAlt: "baker hands kneading dough",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-croissants-plate-with-milk_23-2148696270.jpg",
          imageAlt: "fresh artisanal bread bakery interior",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/chef-white-clothes-prepares-chocolate-cake-lady-is-preparing-dessert-woman-bakes-cake_1157-42202.jpg",
          imageAlt: "baker hands kneading dough",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/breakfast-composition_23-2147788583.jpg",
          imageAlt: "fresh artisanal bread bakery interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-holding-self-made-cake-kitchen_1157-44246.jpg",
          imageAlt: "baker hands kneading dough",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-thanksgiving-meal_23-2148629567.jpg",
          imageAlt: "fresh artisanal bread bakery interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/female-confectioner-with-strawberry-cake-pastry-shop_23-2150360193.jpg",
          imageAlt: "baker hands kneading dough",
        },
      ]}
      tag="Since 1985"
      tagAnimation="slide-up"
      buttons={[
        {
          text: "Order a Custom Cake",
          href: "#contact",
        },
        {
          text: "Explore Our Menu",
          href: "#products",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/view-delicious-baked-bread-pastry-shop_23-2150379538.jpg",
          alt: "View of delicious baked bread in the pastry shop",
        },
        {
          src: "http://img.b2bpic.net/free-photo/view-delicious-baked-bread-pastry-shop_23-2150379532.jpg",
          alt: "View of delicious baked bread in the pastry shop",
        },
        {
          src: "http://img.b2bpic.net/free-photo/view-delicious-baked-bread-pastry-shop_23-2150379551.jpg",
          alt: "View of delicious baked bread in the pastry shop",
        },
        {
          src: "http://img.b2bpic.net/free-photo/view-delicious-baked-bread-pastry-shop_23-2150379533.jpg",
          alt: "View of delicious baked bread in the pastry shop",
        },
        {
          src: "http://img.b2bpic.net/free-photo/dough-qogal-meal-pastry-process-making-dough-sweet-bun-inside-silver-oven-tray_140725-14947.jpg",
          alt: "dough qogal meal pastry in process of making dough sweet bun inside silver oven-tray",
        },
      ]}
      avatarText="Join 5,000+ happy daily customers"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/organic-food-label-collection_23-2148052670.jpg",
          alt: "Organic food label collection",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/set-organic-food-logo_1017-19667.jpg",
          alt: "Set of organic food logo",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/flat-organic-fruit-label-set_23-2148126474.jpg",
          alt: "Flat organic fruit label set",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/pack-premium-ecological-retro-stickers_23-2147632369.jpg",
          alt: "Pack of premium ecological retro stickers",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/loafs-oranges-breakfast_23-2147667294.jpg",
          alt: "Loafs and oranges for breakfast",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Our Bakery Legacy"
      metrics={[
        {
          icon: Wheat,
          label: "Artisanal Recipes",
          value: "35+ Years",
        },
        {
          icon: Clock,
          label: "Fresh Daily",
          value: "12 Hours",
        },
        {
          icon: Heart,
          label: "Local Families",
          value: "10,000+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Custom Celebration Cake",
          price: "₹800+",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-girl-s-hand-holding-birthday-cake_23-2147950829.jpg",
        },
        {
          id: "p2",
          name: "Fresh Ladi Pav",
          price: "₹40",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-baked-bread-hot-fresh-brown-wooden-desk_140725-25894.jpg",
        },
        {
          id: "p3",
          name: "Crispy Khari Toast",
          price: "₹60",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-from-afar-bread-with-herbs-bread-with-herbs-lemon-plate-table_140725-111327.jpg",
        },
        {
          id: "p4",
          name: "Buttery Croissant",
          price: "₹50",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-sweet-pastry-dark-surface-pie-bake-cake-hotcake-oven-dessert-biscuit-dough_179666-17703.jpg",
        },
        {
          id: "p5",
          name: "Vanilla Sponge Cake",
          price: "₹350",
          imageSrc: "http://img.b2bpic.net/free-photo/birthday-cake-with-cream-cheese_661915-353.jpg",
        },
        {
          id: "p6",
          name: "Assorted Cupcakes",
          price: "₹200",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-rainbow-cupcake-still-life_23-2150423863.jpg",
        },
      ]}
      title="Our Bakery Specials"
      description="From daily essentials to bespoke celebration cakes."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Freshness Guaranteed",
          description: "Baked fresh every morning, never stored.",
          buttonIcon: "Zap",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-organic-food-labels_23-2148117727.jpg",
          imageAlt: "wheat grain bakery icon",
        },
        {
          title: "Custom Designs",
          description: "Tailor-made cakes for your special moments.",
          buttonIcon: "Palette",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-desserts-tray-with-milk-tea_23-2148696267.jpg?_wi=2",
          imageAlt: "wheat grain bakery icon",
        },
        {
          title: "Local Ingredients",
          description: "Sourced locally to support our farmers.",
          buttonIcon: "MapPin",
          imageSrc: "http://img.b2bpic.net/free-photo/crop-person-kneading-dough_23-2147749558.jpg?_wi=2",
          imageAlt: "wheat grain bakery icon",
        },
        {
          title: "Quick WhatsApp Ordering",
          description: "Order via chat and pick up hassle-free.",
          buttonIcon: "MessageCircle",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-table-full-food_23-2149209211.jpg",
          imageAlt: "wheat grain bakery icon",
        },
      ]}
      title="Why Pune Trusts Us"
      description="Quality assurance meets artisanal craftsmanship in every bite."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          price: "₹40 - ₹100",
          name: "Daily Snacks",
          buttons: [
            {
              text: "Visit Us",
              href: "#contact",
            },
          ],
          features: [
            "Ladi Pav",
            "Khari Toast",
            "Cookies",
          ],
        },
        {
          id: "standard",
          price: "₹300 - ₹600",
          name: "Celebration Cakes",
          buttons: [
            {
              text: "WhatsApp Us",
              href: "#contact",
            },
          ],
          features: [
            "Sponge Cakes",
            "Cupcakes",
            "Party Packs",
          ],
        },
        {
          id: "premium",
          price: "₹1000+",
          name: "Custom Orders",
          buttons: [
            {
              text: "Consult Now",
              href: "#contact",
            },
          ],
          features: [
            "Multi-tier Cakes",
            "Theme Designs",
            "Delivery Support",
          ],
        },
      ]}
      title="Bakery Tiers"
      description="Affordable daily delights and premium celebration options."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Rahatani",
        "Kalewadi",
        "Thergaon",
        "Wakad",
        "Hinjewadi",
        "Pimple Saudagar",
        "Baner",
      ]}
      title="Our Pune Footprint"
      description="Proudly serving the neighborhoods you call home."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Anjali Deshmukh",
          handle: "@anjali_pune",
          testimonial: "The best custom cakes in town! My anniversary cake was beautiful.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/holidays-celebration-dreamy-birthday-girl-making-wish-looking-up-hopeful-holding-bday-cake-smiling-standing-blue-background_1258-300546.jpg",
        },
        {
          id: "t2",
          name: "Rahul Sharma",
          handle: "@rahul_tech",
          testimonial: "Fresh pav and khari for breakfast every day. Convenient and tasty.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-business-man-with-coffee_23-2149271183.jpg",
        },
        {
          id: "t3",
          name: "Sneha Patil",
          handle: "@sneha_family",
          testimonial: "My kids love their cupcakes. Truly a part of our weekend tradition.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-happy-women-with-cake_23-2149148564.jpg",
        },
        {
          id: "t4",
          name: "Vikram Singh",
          handle: "@vikram_wed",
          testimonial: "Ordered for my sister's wedding—the design was flawless and delicious.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-couple-celebrating-new-years-eve_329181-13340.jpg",
        },
        {
          id: "t5",
          name: "Priya Kulkarni",
          handle: "@priya_cakes",
          testimonial: "Reliable, clean, and always fresh. Definitely my go-to bakery.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-emotions-portrait-young-red-haired-guy-green-sweater-having-fun-birthday-party-with-family_176420-8188.jpg",
        },
      ]}
      showRating={true}
      title="Hear From Our Community"
      description="Stories from neighbors who have made us a part of their daily lives."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Do you deliver cakes?",
          content: "Yes, we offer local delivery for custom cakes within the Wakad and Hinjewadi areas.",
        },
        {
          id: "f2",
          title: "How far in advance should I order?",
          content: "We recommend ordering at least 48 hours in advance for custom celebration cakes.",
        },
        {
          id: "f3",
          title: "Are your ingredients fresh?",
          content: "Absolutely! We bake everything fresh daily in-house using quality ingredients.",
        },
      ]}
      sideTitle="Questions? We're Here."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Let's Chat"
      title="Order Your Custom Cake via WhatsApp"
      description="Send us your design ideas and occasion details for a quick quote and confirmation."
      buttonText="Open WhatsApp"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Maharashtra Bakery"
      columns={[
        {
          title: "Our Bakery",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Menu",
              href: "#products",
            },
          ],
        },
        {
          title: "Orders",
          items: [
            {
              label: "WhatsApp Order",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Maharashtra Bakery & Cake Shop. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
