import { motion } from "framer-motion";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";

const categories = ["All", "New Arrivals", "Men", "Women", "Streetwear", "Seasonal"];

const products = [
  { id: 1, name: "Oversized Graphic Tee", price: 45.00, image: product1, category: "Streetwear" },
  { id: 2, name: "Cargo Pants", price: 89.00, image: product2, category: "Bottoms" },
  { id: 3, name: "Cropped Hoodie", price: 65.00, image: product3, category: "Hoodies" },
  { id: 4, name: "Vintage Denim Jacket", price: 120.00, image: product1, category: "Outerwear" },
  { id: 5, name: "Tech Joggers", price: 75.00, image: product2, category: "Bottoms" },
  { id: 6, name: "Essential Tee Pack", price: 35.00, image: product3, category: "Basics" },
  { id: 7, name: "Utility Vest", price: 95.00, image: product1, category: "Streetwear" },
  { id: 8, name: "Wide Leg Jeans", price: 85.00, image: product2, category: "Bottoms" },
  { id: 9, name: "Statement Hoodie", price: 110.00, image: product3, category: "Hoodies" },
];

const Collections = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">
              Collections
            </h1>
            <p className="text-muted-foreground text-lg">
              Curated pieces for every vibe
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-20 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-primary text-primary-foreground shadow-glow"
                    : "bg-muted hover:bg-muted/80 text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-12"
          >
            <button className="bg-foreground text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-foreground/90 transition-all duration-300 shadow-elegant hover:shadow-hover">
              Load More
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Collections;