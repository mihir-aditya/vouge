import { motion } from "framer-motion";
import { ShoppingBag, Heart } from "lucide-react";
import { Link } from "react-router-dom";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

const ProductCard = ({ id, name, price, image, category }: ProductCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="group relative"
    >
      <Link to={`/product/${id}`}>
        <div className="relative overflow-hidden rounded-2xl bg-muted aspect-[3/4]">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Quick Actions */}
          <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="p-2 rounded-full bg-background/90 backdrop-blur-sm hover:bg-background transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-full bg-background/90 backdrop-blur-sm hover:bg-background transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </button>
          </div>

          {/* Category Tag */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-xs font-medium">
              {category}
            </span>
          </div>
        </div>
        
        <div className="mt-4">
          <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-lg font-semibold text-primary mt-1">
            ${price.toFixed(2)}
          </p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;