// components/ProductCard.tsx
import { useState, useEffect } from 'react';
import { Product } from '../database/products';

interface ProductCardProps {
	product: Product;
	cartQuantity: number;
	onUpdateCart: (id: number, quantity: number) => void;
	onOpenDetails: (product: Product) => void;
}

export default function ProductCard({
	product,
	cartQuantity,
	onUpdateCart,
	onOpenDetails,
}: ProductCardProps) {
	const { id, name, price, quantity: stockLevel, image } = product;

	const [stagedQuantity, setStagedQuantity] = useState<number>(1);
	
	useEffect(() => {
		if (cartQuantity > 0) {
            setStagedQuantity(cartQuantity);
        } else {
            setStagedQuantity(1);
        }
    }, [cartQuantity]);

	const subtotal = price * stagedQuantity;
	const isLowStock = stockLevel < 5;

	const handleStagedQuantityChange = (change: number) => {
		const newQuantity = stagedQuantity + change;
		if (newQuantity >= 1 && newQuantity <= stockLevel) {
			setStagedQuantity(newQuantity);
		}
	};

	const handleAddToCartClick = () => {
		if (stagedQuantity >= 1 && stagedQuantity <= stockLevel) {
			onUpdateCart(id, stagedQuantity);
		}
	};
	
	const handleRemoveFromCart = () => {
		onUpdateCart(id, 0);
	};

	return (
		<div className="border-2 border-black bg-white rounded-2xl p-6 hover:shadow-lg transition-shadow">
			{/* Image */}
			<div 
				className="cursor-pointer mb-4"
				onClick={() => onOpenDetails(product)}
			>
				<img 
					src={image} 
					alt={name}
					className="w-full h-48 object-cover rounded-xl"
					onError={(e) => { 
						const target = e.target as HTMLImageElement;
						target.onerror = null; 
						target.src = "https://placehold.co/320x192/e5e7eb/6b7280?text=No+Image"; 
					}}
				/>
			</div>

			{/* Product Name */}
			<h4 className="text-lg font-bold text-gray-900 mb-2 min-h-14 line-clamp-2 text-center">
				{name}
			</h4>

			{/* Price */}
			<p className="text-2xl font-bold text-gray-900 mb-2 text-center">
				${price.toFixed(2)}
			</p>

			{/* Stock Badge */}
			{isLowStock && stockLevel > 0 && (
				<p className="text-xs font-semibold text-center text-red-600 mb-3">
					Only {stockLevel} left in stock
				</p>
			)}
        
			{stockLevel === 0 && (
				<p className="text-xs font-semibold text-center text-red-800 mb-3">
					OUT OF STOCK
				</p>
			)}

			{/* Quantity Controls */}
			<div className="flex items-center justify-center gap-3 mb-4">
				<button
                    type="button"
					onClick={cartQuantity > 0 ? handleRemoveFromCart : () => handleStagedQuantityChange(-1)}
					className="w-10 h-10 border-2 border-black rounded-full font-bold text-lg hover:scale-105 text-black disabled:opacity-50"
					disabled={cartQuantity === 0 && stagedQuantity <= 1}
				>
					{cartQuantity > 0 ? 'x' : '-'}
				</button>

				<span className="font-bold text-xl text-gray-900 w-12 text-center">
					{stagedQuantity}
				</span>

				<button
                    type="button"
					onClick={() => handleStagedQuantityChange(1)}
					className="w-10 h-10 border-2 border-black rounded-full font-bold text-lg hover:scale-105 text-black disabled:opacity-50 disabled:cursor-not-allowed"
					disabled={stagedQuantity >= stockLevel || stockLevel === 0}
				>
					+
				</button>
			</div>

			{/* Subtotal */}
			<p className="text-sm text-gray-600 mb-4 text-center">
				Subtotal: <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
			</p>

			{/* Add/Update Button */}
			<button
                type="button"
				onClick={handleAddToCartClick}
				className={`w-full py-3 font-bold rounded-xl transition-colors text-black bg-white border-2 ${
					cartQuantity === 0 
						? "hover:scale-105" 
						: "hover:scale-105"
				} disabled:bg-gray-300 disabled:cursor-not-allowed`}
				disabled={stockLevel === 0 || stagedQuantity === cartQuantity}
			>
				{cartQuantity === 0 ? `Add ${stagedQuantity} to Cart` : `Update to ${stagedQuantity}`}
			</button>

			{/* Status Messages */}
			{stagedQuantity >= stockLevel && stockLevel > 0 && (
				<p className="text-xs text-red-600 mt-2 text-center font-semibold">
					Maximum stock reached
				</p>
			)}
			{cartQuantity > 0 && stagedQuantity < cartQuantity && (
				<p className="text-xs text-red-600 mt-2 text-center font-semibold">
					Click Update to reduce quantity
				</p>
			)}
		</div>
	);
}