// cart/page.tsx
'use client';

import Link from 'next/link';
import { useGlobalCart } from '../globals/useGlobalCartContext';

interface CartItemProps {
	item: {
		id: string;
		name: string;
		price: number;
		cartQuantity: number;
		subtotal: number;
		image: string;
		stockLevel: number;
	};
	onUpdateCart: (id: string, quantity: number) => void;
}

const CartItem = ({ item, onUpdateCart }: CartItemProps) => {
	const { id, name, price, cartQuantity, subtotal, image, stockLevel } = item;
	
	const handleQuantityChange = (change: number) => {
		const newQuantity = cartQuantity + change;
		
		if (newQuantity >= 0 && newQuantity <= stockLevel) {
			onUpdateCart(id, newQuantity);
		}
	};
	
	return (
		<div className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
			<div className="flex items-center gap-6">
				{/* Image */}
				<div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-gray-200">
					<img 
						src={image} 
						alt={name} 
						className="w-full h-full object-cover" 
						onError={(e) => { 
							const target = e.target as HTMLImageElement;
							target.onerror = null; 
							target.src = "https://placehold.co/96x96/e5e7eb/6b7280?text=Product"; 
						}}
					/>
				</div>

				{/* Details */}
				<div className="flex-grow">
					<Link href={`/product/${id}`}>
						<h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors cursor-pointer">
							{name}
						</h3>
					</Link>
					<p className="text-gray-600 mt-1">Unit Price: ${price.toFixed(2)}</p>
					{stockLevel < 5 && (
						<p className="text-xs text-orange-600 font-semibold mt-1">
							Only {stockLevel} left in stock!
						</p>
					)}
				</div>

				{/* Quantity Controls */}
				<div className="flex items-center gap-3">
					<button 
						onClick={() => handleQuantityChange(-1)} 
						className="w-10 h-10 border-2 border-gray-300 rounded-full font-bold hover:bg-gray-100 transition-colors disabled:opacity-50"
						disabled={cartQuantity <= 0}
					>
						−
					</button>
					<span className="text-xl font-bold text-gray-900 w-12 text-center">
						{cartQuantity}
					</span>
					<button 
						onClick={() => handleQuantityChange(1)} 
						className="w-10 h-10 border-2 border-gray-300 rounded-full font-bold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
						disabled={cartQuantity >= stockLevel}
					>
						+
					</button>
				</div>
				
				{/* Subtotal and Remove */}
				<div className="text-right min-w-[120px]">
					<p className="text-2xl font-bold text-gray-900">${subtotal.toFixed(2)}</p>
					<button 
						onClick={() => onUpdateCart(id, 0)} 
						className="text-sm text-gray-500 hover:text-red-600 mt-2 font-semibold transition-colors"
					>
						Remove
					</button>
				</div>
			</div>
		</div>
	);
};

export default function CartPage() {
	const { 
		cartItemsData: cartItems,
		handleUpdateCart, 
		overallTotal,
		totalCartItems 
	} = useGlobalCart();

	const handleCheckout = () => {
		alert("Proceeding to Checkout! Total: $" + overallTotal.toFixed(2));
	};
	
	if (totalCartItems === 0) {
		return (
			<div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
				<div className="bg-white border-2 border-gray-200 rounded-2xl p-12 text-center max-w-2xl">
					<div className="w-32 h-32 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
						<svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
						</svg>
					</div>
					
					<h1 className="text-4xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
					<p className="text-lg text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
					
					<Link href="/">
						<button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors">
							Start Shopping
						</button>
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-50 py-8">
			{/* Navbar */}
			<div className="w-full px-6 mb-8">
				<div className="bg-white border-2 border-gray-200 rounded-2xl shadow-sm">
					<div className="container mx-auto px-8 py-5 flex items-center justify-between">
						<h1 className="text-4xl font-bold text-gray-900">Product Management App</h1>
						
						<div className="flex items-center gap-6">
							<Link href="/" className="text-gray-700 font-semibold hover:text-gray-900 transition-colors">
								Product Listings
							</Link>
							<Link href="/cart" className="text-gray-900 font-bold">
								Cart ({totalCartItems})
							</Link>
							<Link href="/add-product" className="px-6 py-2 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors">
								Add Product
							</Link>
						</div>
					</div>
				</div>
			</div>

			<div className="container mx-auto px-6 max-w-7xl">
				{/* Header */}
				<div className="mb-8">
					<h1 className="text-4xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
					<p className="text-xl text-gray-600">
						<span className="font-bold text-gray-900">{totalCartItems}</span> {totalCartItems === 1 ? 'Item' : 'Items'} in your cart
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* Cart Items */}
					<div className="lg:col-span-2 space-y-4">
						{cartItems.map(item => (
							<CartItem key={item.id} item={item} onUpdateCart={handleUpdateCart} />
						))}
						
						<Link href="/">
							<button className="mt-4 text-blue-600 hover:text-blue-800 font-semibold">
								← Continue Shopping
							</button>
						</Link>
					</div>

					{/* Order Summary */}
					<div className="lg:col-span-1 h-fit sticky top-8">
						<div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-sm">
							<h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b-2 border-gray-200">
								Order Summary
							</h2>
							
							<div className="space-y-4 text-lg">
								<div className="flex justify-between">
									<span className="text-gray-600">
										Subtotal ({totalCartItems} {totalCartItems === 1 ? 'item' : 'items'})
									</span>
									<span className="font-bold text-gray-900">${overallTotal.toFixed(2)}</span>
								</div>
								
								<div className="flex justify-between">
									<span className="text-gray-600">Shipping</span>
									<span className="font-bold text-green-600">FREE</span>
								</div>
								
								<div className="flex justify-between pt-4 mt-4 border-t-2 border-gray-200">
									<span className="text-xl font-bold text-gray-900">Total</span>
									<span className="text-2xl font-bold text-gray-900">
										${overallTotal.toFixed(2)}
									</span>
								</div>
								
								<p className="text-sm text-gray-500 text-center pt-2">Including VAT</p>
							</div>
							
							<button 
								onClick={handleCheckout}
								className="w-full mt-8 py-4 bg-blue-600 text-white text-lg font-bold rounded-xl hover:bg-blue-700 transition-colors"
							>
								Proceed to Checkout
							</button>
							
							<div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
								<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
								</svg>
								<span>Secure Checkout</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}