import { useState } from "react";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ShoppingBag, Heart, Truck, RefreshCw, Shield } from "lucide-react";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);

  const images = [product1, product2, product3];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="aspect-[3/4] rounded-2xl overflow-hidden bg-muted"
              >
                <img
                  src={images[selectedImage]}
                  alt="Product"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              <div className="grid grid-cols-3 gap-4">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? "border-primary shadow-glow"
                        : "border-transparent hover:border-muted"
                    }`}
                  >
                    <img src={img} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-6"
            >
              <div>
                <p className="text-muted-foreground mb-2">Streetwear Collection</p>
                <h1 className="text-4xl font-display font-bold mb-4">
                  Oversized Graphic Tee
                </h1>
                <p className="text-3xl font-semibold text-primary">$45.00</p>
              </div>

              <p className="text-muted-foreground text-lg">
                Make a statement with our premium oversized graphic tee. Crafted from 100% organic cotton with a soft-touch finish. Features bold graphics that represent the urban culture.
              </p>

              {/* Size Selection */}
              <div>
                <h3 className="font-semibold mb-3">Select Size</h3>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 rounded-lg font-medium transition-all ${
                        selectedSize === size
                          ? "bg-foreground text-primary-foreground"
                          : "bg-muted hover:bg-muted/80"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button className="flex-1 bg-gradient-primary text-primary-foreground py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-glow transition-all duration-300">
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart
                </button>
                <button className="p-4 rounded-full border-2 border-border hover:border-primary hover:text-primary transition-all">
                  <Heart className="w-6 h-6" />
                </button>
              </div>

              {/* Features */}
              <div className="space-y-4 pt-6 border-t border-border">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-primary" />
                  <span>Free shipping on orders over $100</span>
                </div>
                <div className="flex items-center gap-3">
                  <RefreshCw className="w-5 h-5 text-primary" />
                  <span>30-day return policy</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-primary" />
                  <span>Authenticity guaranteed</span>
                </div>
              </div>

              {/* Product Details */}
              <div className="space-y-2 pt-6 border-t border-border">
                <h3 className="font-semibold mb-3">Product Details</h3>
                <p className="text-muted-foreground">• 100% Organic Cotton</p>
                <p className="text-muted-foreground">• Oversized fit</p>
                <p className="text-muted-foreground">• Screen printed graphics</p>
                <p className="text-muted-foreground">• Machine washable</p>
                <p className="text-muted-foreground">• Imported</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductDetail;