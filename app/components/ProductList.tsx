import React from "react";
import ProductCard from "./ProductCard";
import { Product } from "./ProductModal";

interface ProductListProps {
  products: Product[];
  cart: Record<number, number>;
  onUpdateCart: (id: number, quantity: number) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  onOpenProductDetails: (product: Product) => void;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

const ALL_CATEGORIES = [
  "All",
  "Electronics",
  "Home Decor",
  "Home & Kitchen",
  "Office & Desk",
  "Beauty & Health",
  "Apparel",
  "Storage & Organization",
  "Outdoor & Sports",
];

export default function ProductList({
  products,
  cart,
  onUpdateCart,
  selectedCategory,
  setSelectedCategory,
  onOpenProductDetails,
  searchTerm,
  setSearchTerm,
}: ProductListProps) {
  const categories = ALL_CATEGORIES;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);

    // Optional: reset category when searching
    if (value) {
      setSelectedCategory("All");
    }
  };

  // Shuffle function with TypeScript
  const shuffleArray = (array: Product[]): Product[] => {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
  };

  const shuffledProducts = shuffleArray(products);

  return (
    <div className="py-8">

      {/* Search Bar */}
      <div className="mb-8 p-4 text-black bg-white rounded-xl shadow-lg border border-gray-200">
        <input
          type="text"
          placeholder="Search products by name or description..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full px-5 py-3 border border-gray-300 rounded-lg text-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
        />
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-8 mb-8 justify-center p-4 bg-gray-50 rounded-xl shadow-inner">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`py-2 px-6 rounded-full font-semibold transition-all duration-200 shadow-md ${
              selectedCategory === category
                ? "bg-blue-600 text-white shadow-blue-300 transform scale-[1.05]"
                : "bg-white text-gray-700 hover:bg-blue-100 hover:text-blue-700"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {shuffledProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            cartQuantity={cart[product.id] || 0}
            onUpdateCart={onUpdateCart}
            onOpenDetails={onOpenProductDetails}
          />
        ))}
      </div>
    </div>
  );
}
