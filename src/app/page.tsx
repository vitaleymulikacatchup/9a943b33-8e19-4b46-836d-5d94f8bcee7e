"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import MetricCardThree from '@/components/sections/metric/MetricCardThree';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Gamepad2, Target, Zap, Users, TrendingUp, Sparkles, Trophy, Video, Smartphone, ShoppingBag, CreditCard, BarChart3, Crown, DollarSign, MessageCircle, Handshake, HelpCircle, Mail, Github, Linkedin, Twitter, Globe, Instagram } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="large"
      background="circleGradient"
      cardStyle="glass-depth"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Games", id: "feature" },
            { name: "Products", id: "product" },
            { name: "Team", id: "team" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="GameForge"
          button={{
            text: "Play Now",
            href: "https://gameforge.com/play"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Level Up Your Gaming"
          description="Experience next-generation gaming with cutting-edge technology, immersive gameplay, and a vibrant community of players worldwide."
          tag="GameForge"
          tagIcon={Gamepad2}
          buttons={[
            {
              text: "Start Gaming",
              href: "https://gameforge.com/signup"
            },
            {
              text: "Watch Trailer",
              href: "feature"
            }
          ]}
          imageSrc="https://pixabay.com/get/g08ed15b79095141ab080d667f1d2be6189ee6ac973c6afe91ab5202d3571ae58325457b52848ec58a07d508516772f68240a6eac0cb30ba672946757e4939a4c_1280.jpg"
          imageAlt="Modern gaming setup with multiple monitors and RGB lighting"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Built for Gamers, By Gamers"
          description="We understand what gamers need because we are gamers. Our platform combines years of gaming experience with cutting-edge technology to deliver the ultimate gaming ecosystem."
          tag="Our Mission"
          tagIcon={Target}
          bulletPoints={[
            {
              title: "Performance First",
              description: "Optimized for zero lag and maximum frame rates across all gaming scenarios",
              icon: Zap
            },
            {
              title: "Community Driven",
              description: "Built with feedback from millions of gamers worldwide to ensure the perfect experience",
              icon: Users
            },
            {
              title: "Always Evolving",
              description: "Continuous updates and new features to stay ahead of the gaming curve",
              icon: TrendingUp
            }
          ]}
          imageSrc="https://pixabay.com/get/g08ed15b79095141ab080d667f1d2be6189ee6ac973c6afe91ab5202d3571ae58325457b52848ec58a07d508516772f68240a6eac0cb30ba672946757e4939a4c_1280.jpg"
          imageAlt="Gaming community and development team"
          imagePosition="right"
          textboxLayout="default"
          buttons={[
            {
              text: "Learn More",
              href: "team"
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardTwo
          title="Gaming Features"
          description="Discover the tools and capabilities that make our gaming platform revolutionary"
          tag="Features"
          tagIcon={Sparkles}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          features={[
            {
              title: "Competitive Gaming",
              description: "Join ranked matches and tournaments with advanced matchmaking and anti-cheat systems",
              icon: Trophy,
              button: {
                text: "Compete Now",
                href: "https://gameforge.com/compete"
              }
            },
            {
              title: "Live Streaming",
              description: "Stream your gameplay directly to thousands of viewers with integrated streaming tools",
              icon: Video,
              button: {
                text: "Start Stream",
                href: "https://gameforge.com/stream"
              }
            },
            {
              title: "Social Gaming",
              description: "Connect with friends, join guilds, and build your gaming community",
              icon: Users,
              button: {
                text: "Join Community",
                href: "https://gameforge.com/social"
              }
            },
            {
              title: "Cross-Platform",
              description: "Play seamlessly across PC, console, and mobile with cloud save synchronization",
              icon: Smartphone,
              button: {
                text: "Learn More",
                href: "product"
              }
            }
          ]}
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardThree
          title="Gaming Gear"
          description="Professional gaming equipment designed for peak performance"
          tag="Shop"
          tagIcon={ShoppingBag}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="scale-rotate"
          products={[
            {
              id: "controller",
              name: "GameForge Pro Controller",
              price: "$89.99",
              imageSrc: "https://pixabay.com/get/g011859422f85bf91a450db41e4efac3491c38b311d5fc7df86aaff20dddaab03be73e6da7429131834020780fde2b6c589da31a44af723b45f7683a4d695b7a6_1280.jpg",
              imageAlt: "Wireless gaming controller with customizable buttons",
              initialQuantity: 1
            },
            {
              id: "headset",
              name: "GameForge Audio Elite",
              price: "$149.99",
              imageSrc: "https://pixabay.com/get/geb83afeca6fd87e6542a7ff3354612070345cd89c9f1303621d46dc3b07ec43b46a7da30da706a03491f0c5e52dee0d2be383ab0aeec8ab5fe28f7bc0c440117_1280.jpg",
              imageAlt: "Professional gaming headset with surround sound",
              initialQuantity: 1
            },
            {
              id: "keyboard",
              name: "GameForge Mechanical Pro",
              price: "$199.99",
              imageSrc: "https://pixabay.com/get/ga3fcc73bc9935a76475de7937c2ededb2f418dad98cfebfb5307b9807e2872c44995efe365a609dae2e8432332b651f8c41823aa409216c7763ba5573e5e1c81_1280.jpg",
              imageAlt: "Mechanical gaming keyboard with RGB lighting",
              initialQuantity: 1
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardThree
          title="Choose Your Plan"
          description="Select the perfect gaming subscription for your needs"
          tag="Pricing"
          tagIcon={CreditCard}
          textboxLayout="default"
          animationType="blur-reveal"
          plans={[
            {
              id: "basic",
              price: "Free",
              name: "Casual Gamer",
              buttons: [
                {
                  text: "Get Started",
                  href: "https://gameforge.com/signup"
                },
                {
                  text: "Learn More",
                  href: "faq"
                }
              ],
              features: [
                "Access to 50+ games",
                "Basic matchmaking",
                "Community features",
                "Mobile gaming support"
              ]
            },
            {
              id: "pro",
              badge: "Most Popular",
              badgeIcon: Sparkles,
              price: "$9.99/mo",
              name: "Pro Gamer",
              buttons: [
                {
                  text: "Subscribe",
                  href: "https://gameforge.com/pro"
                },
                {
                  text: "Free Trial",
                  href: "https://gameforge.com/trial"
                }
              ],
              features: [
                "Access to 200+ premium games",
                "Ranked competitive play",
                "Advanced streaming tools",
                "Priority customer support",
                "Cloud saves across devices"
              ]
            },
            {
              id: "elite",
              price: "$19.99/mo",
              name: "Elite Gamer",
              buttons: [
                {
                  text: "Go Elite",
                  href: "https://gameforge.com/elite"
                },
                {
                  text: "Contact Sales",
                  href: "contact"
                }
              ],
              features: [
                "Unlimited game library",
                "Professional tournament entry",
                "1-on-1 coaching sessions",
                "Hardware discounts",
                "Beta access to new games"
              ]
            }
          ]}
        />
      </div>

      <div id="metric" data-section="metric">
        <MetricCardThree
          title="Gaming Performance"
          description="Track your achievements and see how you stack up against the competition"
          tag="Stats"
          tagIcon={BarChart3}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="opacity"
          metrics={[
            {
              id: "players",
              icon: Users,
              title: "Active Players",
              value: "2.5M+"
            },
            {
              id: "matches",
              icon: Trophy,
              title: "Matches Played",
              value: "50M+"
            },
            {
              id: "tournaments",
              icon: Crown,
              title: "Tournaments",
              value: "1,200+"
            },
            {
              id: "prizes",
              icon: DollarSign,
              title: "Prize Pool",
              value: "$10M+"
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardTwo
          title="Meet Our Team"
          description="The passionate developers and gamers behind GameForge"
          tag="Team"
          tagIcon={Users}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          members={[
            {
              id: "1",
              name: "Alex Chen",
              role: "Lead Developer",
              description: "Former game designer at Epic Games with 10+ years of experience in multiplayer gaming systems.",
              imageSrc: "https://pixabay.com/get/gf851d452ebd334fd3e2470f023b1ce3050e6be1ded9e66776d309bf1709fccc9cec2427d6edf5038a0ddbeaf311948995d222e9790c2a31d3e04a5a1323c73ee_1280.png",
              imageAlt: "Portrait of Alex Chen, Lead Developer",
              socialLinks: [
                {
                  icon: Github,
                  url: "https://github.com/alexchen"
                },
                {
                  icon: Linkedin,
                  url: "https://linkedin.com/in/alexchen"
                }
              ]
            },
            {
              id: "2",
              name: "Sarah Martinez",
              role: "Game Designer",
              description: "Award-winning game designer specializing in user experience and competitive balance systems.",
              imageSrc: "https://pixabay.com/get/g6cec4de8c233e76d1fecf3a9a1db888eab58f5773c64f4d848f446a9254dbeb3d159f2272f3b58101f90109cc374784f3830deb96a8740aef25dcc18d472824d_1280.jpg",
              imageAlt: "Portrait of Sarah Martinez, Game Designer",
              socialLinks: [
                {
                  icon: Twitter,
                  url: "https://twitter.com/sarahdesigns"
                },
                {
                  icon: Globe,
                  url: "https://sarahmartinez.dev"
                }
              ]
            },
            {
              id: "3",
              name: "Mike Rodriguez",
              role: "3D Artist",
              description: "Creative director and 3D artist who brings our gaming worlds to life with stunning visual design.",
              imageSrc: "https://pixabay.com/get/g42fda652990c28bb2c54912d9ccd444683b1ec8c908117ece513613a62e634d73e8b87cb3e3feda168298d8c8bf214a2c3a52eb3e0c47e3356a57cedec5adcbf_1280.jpg",
              imageAlt: "Portrait of Mike Rodriguez, 3D Artist",
              socialLinks: [
                {
                  icon: Instagram,
                  url: "https://instagram.com/mikeart3d"
                },
                {
                  icon: Globe,
                  url: "https://mikerodriguez.art"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="What Gamers Say"
          description="Real feedback from our passionate gaming community"
          tag="Reviews"
          tagIcon={MessageCircle}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="blur-reveal"
          testimonials={[
            {
              id: "1",
              name: "Jordan Smith",
              role: "Pro Esports Player",
              company: "Team Velocity",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g534c1e3e0f6f5e266a6e998cd4620bde97698f2683b52faf6efda67d439ba3803dddb3045afb7a1300e7d3c2e2f53cfe1a0253bc74463e59a471e3f449f9758a_1280.jpg",
              imageAlt: "Portrait of Jordan Smith, professional esports player"
            },
            {
              id: "2",
              name: "Emma Williams",
              role: "Streamer",
              company: "GamingHub",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g5dbf37ca746274b8dcaa8e789b14b2cb38499e5eaf99feb76b1585991331b71df10fe3f52d5989c6476219fb5e3aa2132d61fb45243bc24036c4d0af1f084656_1280.jpg",
              imageAlt: "Portrait of Emma Williams, gaming streamer"
            },
            {
              id: "3",
              name: "Tyler Johnson",
              role: "Content Creator",
              company: "GameReviews",
              rating: 5,
              imageSrc: "https://pixabay.com/get/gb676149df0b0105a9470675ef9f9c0961d547d589659a38a9e27251edded5c65ce51af7a1adc147fecfdf4932f1e25f265a2542891a725cb66c828b756856314_1280.jpg",
              imageAlt: "Portrait of Tyler Johnson, gaming content creator"
            },
            {
              id: "4",
              name: "Maya Patel",
              role: "Tournament Organizer",
              company: "Elite Gaming",
              rating: 5,
              imageSrc: "https://pixabay.com/get/gc121c6546c01ea218ded5fbb8148387dfb9d89c2caba85c49920d9cb28a1b8678163bedc51d8d3c0c5c3eab6b14e1a55ae76f1e9987225a6369e1380e829ffc8_1280.jpg",
              imageAlt: "Portrait of Maya Patel, tournament organizer"
            }
          ]}
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Trusted by Gaming Industry"
          description="Partnered with the biggest names in gaming and technology"
          tag="Partners"
          tagIcon={Handshake}
          textboxLayout="default"
          logos={[
            "https://pixabay.com/get/gd0d51d7829554f20a2e16275c15cf50d2d5033ba03064f38142d26b62c729843cbf2e8bbc7b5baafea0157589d6d75c01026c20b79c863326873d8092eb974dd_1280.jpg",
            "https://pixabay.com/get/gb1112bea128deeecb6a29f38b17867809df63587161c04e8a36d1bd2cf4b3293bbec350eb97dfbb5e019045e4c1331353a768e27a279473c54491bcc178cfd28_1280.jpg",
            "https://pixabay.com/get/g07277e8395dc9f6a60bf82d132b7558fb73b5e42d94b452f88b331cf2a0ae2cce46211c72131a603d966d6990a6a333ef07611c1921ff62ddeea942fd3a50315_1280.jpg",
            "https://pixabay.com/get/g920ad486e44b546848d542e2e01f40f717fa4bcf884151bf5ca99028ce7dec310e139287ab1d8ca7186f64a6eb488eb9e51940ca8813438cbe0466eb0e90f02d_1280.jpg",
            "https://pixabay.com/get/g7360e870b0304be983ece7ad3d4549d535732e177cfb740dcdad68a13fc6b34d4727d9274f7100ad55db9021a0c2b97c638d3e92031e692c5ad5b1b2077b376c_1280.jpg",
            "https://pixabay.com/get/g5e68575588a91d5043b77a7193844ec85cff8001976d1c1cd2f07dd64e86e946852223dae7fbdd24e236ee2b09f9173c2b05fec772e21d7ce56b3684687d2bc3_1280.jpg",
            "https://pixabay.com/get/gaadc3a113ab1604571ab8bd803f0d1606f71d5ce1eadacbc1f3a89fd121a15bda67f68b4ea9b16fe095769e644bcd4a5627777df990b82743a1b5426c9524267_1280.jpg"
          ]
          speed={35}
          showCard={true}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Everything you need to know about GameForge gaming platform"
          tag="Help"
          tagIcon={HelpCircle}
          textboxLayout="default"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "What games are available on GameForge?",
              content: "We offer over 200 premium games across all genres including FPS, RPG, Strategy, Sports, and Indie titles. Our library is constantly expanding with new releases every month."
            },
            {
              id: "2",
              title: "Can I play on multiple devices?",
              content: "Yes! GameForge supports cross-platform gaming across PC, console, and mobile. Your progress and saves are synchronized across all your devices through our cloud service."
            },
            {
              id: "3",
              title: "How does the ranking system work?",
              content: "Our competitive ranking system uses advanced algorithms to match you with players of similar skill levels. Rankings are updated in real-time based on your performance in ranked matches."
            },
            {
              id: "4",
              title: "Is there customer support available?",
              content: "Yes, we provide 24/7 customer support through live chat, email, and our community forums. Pro and Elite subscribers get priority support with dedicated agents."
            },
            {
              id: "5",
              title: "Can I cancel my subscription anytime?",
              content: "Absolutely! You can cancel your subscription at any time from your account settings. You'll continue to have access to premium features until the end of your billing period."
            },
            {
              id: "6",
              title: "How do tournaments work?",
              content: "We host daily, weekly, and monthly tournaments for various skill levels. Entry is free for most tournaments, with cash prizes for winners. Elite subscribers get exclusive access to premium tournaments."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Contact"
          title="Join the Gaming Revolution"
          description="Ready to level up your gaming experience? Get started with GameForge today and connect with millions of gamers worldwide."
          tagIcon={Mail}
          inputPlaceholder="Enter your email"
          buttonText="Join Now"
          termsText="By joining GameForge, you agree to our Terms of Service and Privacy Policy. Start gaming today!"
          imageSrc="https://pixabay.com/get/g7e5c28760d4acc0e249fc70cc12bee032963e67893e88a1b2c2747d9ca32bb5013864ead22ca7ac942c095059abbc6b742ad9562c6f46613b7ce4087fcbf50eb_1280.jpg"
          imageAlt="Modern gaming setup with RGB lighting"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="GameForge"
          columns={[
            {
              items: [
                {
                  label: "Games",
                  href: "feature"
                },
                {
                  label: "Download",
                  href: "https://gameforge.com/download"
                },
                {
                  label: "Mobile App",
                  href: "https://gameforge.com/mobile"
                }
              ]
            },
            {
              items: [
                {
                  label: "Community",
                  href: "https://gameforge.com/community"
                },
                {
                  label: "Discord",
                  href: "https://discord.gg/gameforge"
                },
                {
                  label: "Forums",
                  href: "https://gameforge.com/forums"
                }
              ]
            },
            {
              items: [
                {
                  label: "Support",
                  href: "https://gameforge.com/support"
                },
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "Bug Reports",
                  href: "https://gameforge.com/bugs"
                }
              ]
            },
            {
              items: [
                {
                  label: "About",
                  href: "about"
                },
                {
                  label: "Careers",
                  href: "https://gameforge.com/careers"
                },
                {
                  label: "Press",
                  href: "https://gameforge.com/press"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}