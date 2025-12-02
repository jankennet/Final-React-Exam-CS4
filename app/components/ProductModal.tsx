import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Product } from "../database/products";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  if (!product || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-gray-300 rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-xl text-gray-500 hover:text-black"
          onClick={onClose}
        >
          ×
        </button>

        {/* Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover border mb-4 rounded"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/400x300/ffffff/777777?text=No+Image";
          }}
        />

        {/* Name */}
        <h2 className="text-xl font-semibold mb-2 text-center">
          {product.name}
        </h2>

        {/* Price */}
        <p className="text-2xl font-bold text-center mb-4">
          ${product.price.toFixed(2)}
        </p>

        {/* Stock */}
        <p className="text-center font-semibold mb-3">
          {product.quantity > 0
            ? `In Stock: ${product.quantity}`
            : "Out of Stock"}
        </p>

        {/* Description */}
        {product.description && (
          <div className="mb-4">
            <h3 className="font-semibold mb-1">Description</h3>
            <p className="text-sm text-gray-700">{product.description}</p>
          </div>
        )}

        {/* Specifications */}
        {product.specification && (
          <div>
            <h3 className="font-semibold mb-1">Specifications</h3>
            <p className="text-sm text-gray-600 italic">
              {product.specification}
            </p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
