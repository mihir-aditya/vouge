import { motion } from "framer-motion";
import HeroCarousel from "@/components/HeroCarousel";
import FeaturedSection from "@/components/FeaturedSection";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroCarousel />
      <FeaturedSection />
      
      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 bg-gradient-neon bg-clip-text text-transparent">
                Born from the Streets
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                We're not just another fashion brand. We're a movement. Born from urban culture and raised by the streets, VOGUE represents the fearless spirit of the next generation.
              </p>
              <p className="text-muted-foreground text-lg">
                Every piece tells a story. Your story. Express yourself without limits.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl bg-gradient-primary p-1">
                <div className="w-full h-full rounded-2xl bg-foreground flex items-center justify-center">
                  <span className="text-6xl font-display font-bold text-primary-foreground">
                    VOGUE
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent rounded-full blur-3xl opacity-50" />
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
