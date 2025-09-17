import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";

const products = [
  {
    id: 1,
    name: "Oversized Graphic Tee",
    price: 45.00,
    image: product1,
    category: "Streetwear",
  },
  {
    id: 2,
    name: "Cargo Pants",
    price: 89.00,
    image: product2,
    category: "Bottoms",
  },
  {
    id: 3,
    name: "Cropped Hoodie",
    price: 65.00,
    image: product3,
    category: "Hoodies",
  },
];

const FeaturedSection = () => {
  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Featured Drops
          </h2>
          <p className="text-muted-foreground text-lg">
            Fresh fits that'll make you stand out
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <button className="bg-foreground text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-foreground/90 transition-all duration-300 shadow-elegant hover:shadow-hover">
            View All Products
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedSection;