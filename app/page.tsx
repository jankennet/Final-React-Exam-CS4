// page.tsx
'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import ProductList from '../app/components/ProductList';
import ProductModal from '../app/components/ProductModal';
import { useGlobalCart } from '../app/globals/useGlobalCartContext';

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
			<div className="min-h-screen bg-gray-50">
				{/* Navbar */}
				<div className="w-full px-6 pt-4">
					<div className="bg-white border-2 border-gray-200 rounded-2xl shadow-sm">
						<div className="container mx-auto px-8 py-5 flex items-center justify-between">
							{/* Title */}
							<h1 className="text-4xl font-bold text-gray-900">Product Management App</h1>
							
							{/* Navigation Buttons */}
							<div className="flex items-center gap-6">
								<Link 
									href="/" 
									className="text-gray-700 font-semibold hover:text-gray-900 transition-colors"
								>
									Product Listings
								</Link>
								<Link 
									href="/cart" 
									className="text-gray-700 font-semibold hover:text-gray-900 transition-colors"
								>
									Cart ({totalCartItems})
								</Link>
								<Link 
									href="/add-product" 
									className="px-6 py-2 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors"
								>
									Add Product
								</Link>
							</div>
						</div>
					</div>
				</div>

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

				{/* Fixed Bottom Cart Bar */}
				<div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-lg">
					<div className="container mx-auto px-8 py-4 flex justify-between items-center">
						<div>
							<p className="text-sm text-gray-600 font-medium">Cart Total</p>
							<h2 className="text-3xl font-bold text-gray-900">
								${overallTotal.toFixed(2)}
								<span className="text-lg text-gray-500 ml-3 font-normal">
									({totalCartItems} {totalCartItems === 1 ? 'Item' : 'Items'})
								</span>
							</h2>
						</div>

						{/* Checkout Button */}
						<Link 
							href="/cart" 
							className={`px-10 py-3 font-bold rounded-xl transition-colors ${
								totalCartItems > 0 
									? 'bg-blue-600 text-white hover:bg-blue-700' 
									: 'bg-gray-300 text-gray-500 cursor-not-allowed pointer-events-none'
							}`}
						>
							{totalCartItems > 0 ? `Checkout (${totalCartItems})` : 'Cart Empty'}
						</Link>
					</div>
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