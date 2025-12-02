import React from "react";
import ProductCard from "./ProductCard";
import { Product } from "../../app/database/products";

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
  "Toys",
  "Electronics",
  'Accessories'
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
  return (
    <div className="py-2">

      {/* Search Bar */}
      <div className="mb-8 text-black bg-white rounded-xl shadow-lg border-2">
        <input
          type="text"
          placeholder="Search products by name or description..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full px-5 py-3 border border-gray-300 rounded-lg text-lg transition duration-150"
        />
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-8 mb-8 justify-center p-4 bg-white rounded-xl">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`py-2 px-6 rounded-full font-semibold transition-all duration-200 shadow-md ${
              selectedCategory === category
                ? "bg-white border-2 text-black hover:scale-105"
                : "bg-white border-2 text-black hover:scale-105"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {products.map((product) => (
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
