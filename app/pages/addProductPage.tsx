// add-product/page.tsx
'use client';

import { useState, ChangeEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useGlobalCart } from '../globals/useGlobalCartContext';

const ALL_CATEGORIES = ['Electronics', 'Furniture', 'Home & Kitchen', 'Apparel'];

interface FormData {
    name: string;
    price: string;
    quantity: string;
    category: string;
    image: string;
    description: string;
}

interface Message {
    type: 'success' | 'error';
    text: string;
}

export default function AddProductPage() {
    const router = useRouter();
    const { addProduct } = useGlobalCart();

    const [formData, setFormData] = useState<FormData>({
        name: '',
        price: '',
        quantity: '',
        category: ALL_CATEGORIES[0],
        image: 'https://placehold.co/200x200/5283FF/ffffff?text=New+Product',
        description: '',
    });

    const [message, setMessage] = useState<Message | null>(null);
    const [imagePreview, setImagePreview] = useState<string>(formData.image);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const url = e.target.value;
        setFormData(prev => ({ ...prev, image: url }));
        setImagePreview(url);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.price || !formData.quantity) {
            setMessage({ type: 'error', text: 'Please fill in Name, Price, and Quantity.' });
            return;
        }

        const newProduct = {
            ...formData,
            id: Date.now().toString(),
            price: Number(formData.price),
            quantity: Number(formData.quantity),
            isNew: true,
        };

        addProduct(newProduct);

        setMessage({ type: 'success', text: `Product "${newProduct.name}" added to inventory!` });

        setFormData({
            name: '',
            price: '',
            quantity: '',
            category: ALL_CATEGORIES[0],
            image: 'https://placehold.co/200x200/5283FF/ffffff?text=New+Product',
            description: '',
        });

        setImagePreview('https://placehold.co/200x200/5283FF/ffffff?text=New+Product');

        setTimeout(() => {
            router.push('/');
        }, 1500);
    };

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
                            <Link href="/cart" className="text-gray-700 font-semibold hover:text-gray-900 transition-colors">
                                Cart
                            </Link>
                            <Link href="/add-product" className="px-6 py-2 bg-gray-900 text-white font-semibold rounded-xl">
                                Add Product
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 max-w-3xl">
                {/* Header */}
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 mb-6 shadow-sm">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">Add New Product</h1>
                    <p className="text-gray-600">Expand your inventory with new items</p>
                </div>

                {/* Info Notice */}
                <div className="mb-6 bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
                    <p className="text-sm font-semibold text-blue-900">Temporary Storage</p>
                    <p className="text-xs text-blue-700 mt-1">Product data is stored in memory and resets on page refresh.</p>
                </div>

                {/* Form Card */}
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-sm">
                    <div className="space-y-6">
                        {/* Image Preview Section */}
                        <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center">
                            <img
                                src={imagePreview}
                                alt="Product Preview"
                                className="w-40 h-40 object-cover rounded-xl mx-auto mb-4 border-2 border-gray-200"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.onerror = null;
                                    target.src = "https://placehold.co/200x200/e5e7eb/6b7280?text=Image+Error";
                                }}
                            />

                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Product Image URL
                            </label>

                            <input
                                type="url"
                                name="image"
                                placeholder="https://example.com/image.jpg"
                                value={formData.image.includes('New+Product') ? '' : formData.image}
                                onChange={handleImageChange}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>

                        {/* Product Name */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Product Name *
                            </label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter product name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>

                        {/* Price + Quantity Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    Price ($) *
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">$</span>
                                    <input
                                        type="number"
                                        name="price"
                                        min="0.01"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={formData.price}
                                        onChange={handleChange}
                                        required
                                        className="w-full pl-8 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    Stock Quantity *
                                </label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        name="quantity"
                                        min="0"
                                        placeholder="0"
                                        value={formData.quantity}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 transition-colors"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">units</span>
                                </div>
                            </div>
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Category
                            </label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer bg-white"
                            >
                                {ALL_CATEGORIES.map(cat => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Description
                            </label>
                            <textarea
                                name="description"
                                rows={4}
                                placeholder="Add a detailed description of your product..."
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 transition-colors resize-none"
                            ></textarea>
                        </div>

                        {/* Success/Error Message */}
                        {message && (
                            <div
                                className={`border-2 rounded-2xl p-4 font-medium ${
                                    message.type === 'success'
                                        ? 'bg-green-50 border-green-200 text-green-800'
                                        : 'bg-red-50 border-red-200 text-red-800'
                                }`}
                            >
                                {message.text}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            onClick={handleSubmit}
                            className="w-full py-4 bg-blue-600 text-white text-lg font-bold rounded-xl hover:bg-blue-700 transition-colors"
                        >
                            Add Product to Inventory
                        </button>

                        {/* Back Link */}
                        <Link href="/">
                            <button className="w-full text-blue-600 hover:text-blue-800 font-semibold transition-colors">
                                ← Back to Product List
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}