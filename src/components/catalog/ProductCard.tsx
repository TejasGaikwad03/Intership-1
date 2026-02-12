import { motion } from "framer-motion";
import { Star, Package } from "lucide-react";
import type { Product } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const { user } = useAuth();
  const inStock = product.stock > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg"
    >
      {/* Image placeholder */}
      <div className="relative aspect-square overflow-hidden bg-secondary">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Package className="h-12 w-12 text-muted-foreground/40" />
          </div>
        )}
        {!inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/70">
            <span className="rounded-full bg-destructive px-3 py-1 font-heading text-xs font-semibold text-destructive-foreground">
              Out of Stock
            </span>
          </div>
        )}
        {product.categories?.name && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 font-heading text-xs font-medium text-accent-foreground">
            {product.categories.name}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        {product.brand && (
          <span className="font-body text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {product.brand}
          </span>
        )}
        <h3 className="font-heading text-sm font-semibold leading-tight text-card-foreground line-clamp-2">
          {product.name}
        </h3>
        {product.description && (
          <p className="font-body text-xs text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-heading text-lg font-bold text-foreground">
            ${product.price.toFixed(2)}
          </span>
          {product.rating !== null && (
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-primary text-primary" />
              <span className="font-body text-xs font-medium text-muted-foreground">
                {product.rating.toFixed(1)}
              </span>
            </div>
          )}
        </div>

        {inStock && user && (
          <div className="flex items-center justify-between">
            <span className="font-body text-xs text-success">
              {product.stock} in stock
            </span>
            <Button size="sm" onClick={() => window.location.href = `/checkout/${product.id}`}>
              Order Now
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProductCard;
