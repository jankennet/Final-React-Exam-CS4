// page.tsx
'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import ProductList from './components/ProductList';
import ProductModal from './components/ProductModal';
import { useGlobalCart } from './globals/useGlobalCartContext';
import Navbar from './components/Navbar';

export default function HomePage() {
  const { 
    products, 
    cart, 
    handleUpdateCart, 
    overallTotal, 
    totalCartItems 
  } = useGlobalCart();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleOpenProductDetails = (product: any) => {
    setSelectedProduct(product);
  };

  const handleCloseProductDetails = () => { 
    setSelectedProduct(null);
  };

  useEffect(() => {
    if (selectedCategory !== 'All') {
        setSelectedCategory('All');
    }
  }, [products.length]); 

  const filteredProducts = useMemo(() => {
    const lowerCaseSearch = searchTerm.toLowerCase();

    const categoryFiltered = (selectedCategory === 'All')
      ? products
      : products.filter(product => product.category === selectedCategory);

    if (!lowerCaseSearch) {
        return categoryFiltered;
    }

    return categoryFiltered.filter(product => 
        product.name.toLowerCase().includes(lowerCaseSearch) ||
        product.description!.toLowerCase().includes(lowerCaseSearch)
    );
  }, [products, selectedCategory, searchTerm]);
	
	return (
		<>
			<div className="min-h-screen bg-white">
				{/* Navbar */}
				<Navbar totalCartItems={totalCartItems} currentPage='listings'/>
				{/* Main Content */}
				<div className="container mx-auto px-6 py-8 pb-32">
					{/* Product List Component */}
					<ProductList
						products={filteredProducts}
						cart={cart}
						onUpdateCart={handleUpdateCart}
						selectedCategory={selectedCategory}
						setSelectedCategory={setSelectedCategory}
						onOpenProductDetails={handleOpenProductDetails}
						searchTerm={searchTerm}
						setSearchTerm={setSearchTerm}
					/>
				</div>
			</div>

			{/* Product Modal */}
			{selectedProduct && (
				<ProductModal 
					product={selectedProduct} 
					onClose={handleCloseProductDetails} 
				/>
			)}
		</>
	);
}