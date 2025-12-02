'use client';

import { useState, ChangeEvent, DragEvent, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useGlobalCart } from '../globals/useGlobalCartContext';

const ALL_CATEGORIES = ['Electronics', 'Toys', 'Accessories'];

interface FormData {
    name: string;
    price: string;
    quantity: string;
    category: string;
    // image stores the URL, or a file placeholder string for local files
    image: string; 
    description: string;
}

interface Message {
    type: 'success' | 'error';
    text: string;
}

const DEFAULT_IMAGE_URL = 'https://placehold.co/200x200/5283FF/ffffff?text=New+Product';
const ERROR_IMAGE_URL = 'https://placehold.co/200x200/e5e7eb/6b7280?text=Image+Error';

export default function AddProductPage() {
    const router = useRouter();
    const { addProduct, totalCartItems } = useGlobalCart();
    
    // imageFile is now strictly for local file handling (upload/drag-drop)
    const [imageFile, setImageFile] = useState<File | null>(null); 
    const [isDragging, setIsDragging] = useState(false); // New state for drag-drop styling

    const [formData, setFormData] = useState<FormData>({
        name: '',
        price: '',
        quantity: '',
        category: ALL_CATEGORIES[0],
        image: DEFAULT_IMAGE_URL,
        description: '',
    });

    const [message, setMessage] = useState<Message | null>(null);
    const [imagePreview, setImagePreview] = useState<string>(formData.image);

    // Helper function to process a File and set states
    const processFile = useCallback((file: File) => {
        if (!file.type.startsWith('image/')) {
            setMessage({ type: 'error', text: 'Please select a valid image file.' });
            setImageFile(null);
            setImagePreview(DEFAULT_IMAGE_URL);
            setFormData(prev => ({ ...prev, image: DEFAULT_IMAGE_URL }));
            return;
        }

        setImageFile(file);
        // Use FileReader to create a Data URL for immediate preview
        const fileReader = new FileReader();
        fileReader.onloadend = () => {
            setImagePreview(fileReader.result as string);
            // Store the filename as a placeholder in formData.image 
            setFormData(prev => ({ ...prev, image: file.name })); 
            setMessage(null);
        };
        fileReader.readAsDataURL(file);
    }, []);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // --- URL Input Handler ---
    const handleUrlChange = (e: ChangeEvent<HTMLInputElement>) => {
        const url = e.target.value;
        setFormData(prev => ({ ...prev, image: url }));
        setImagePreview(url);
        setImageFile(null); // Clear local file if URL is being used
    };

    // --- Local File Upload Handler ---
    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;

        if (file) {
            processFile(file);
        } else {
            // Reset to default if the file selection is cancelled
            setImageFile(null);
            setImagePreview(DEFAULT_IMAGE_URL);
            setFormData(prev => ({ ...prev, image: DEFAULT_IMAGE_URL }));
        }
    };
    
    // --- Drag and Drop Handlers ---
    const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files ? e.dataTransfer.files[0] : null;

        if (file) {
            processFile(file);
        }
    };
    // ---------------------------------

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.price || !formData.quantity) {
            setMessage({ type: 'error', text: 'Please fill in Name, Price, and Quantity.' });
            return;
        }

        const isLocalFile = imageFile !== null;
        
        const newProduct = {
            ...formData,
            // Use imagePreview (which could be the URL or Data URL)
            image: imagePreview, 
            id: Date.now(),
            price: Number(formData.price),
            quantity: Number(formData.quantity),
            isNew: true,
        };

        addProduct(newProduct);

        setMessage({ type: 'success', text: `Product "${newProduct.name}" added to inventory!` });

        // Reset all states
        setFormData({
            name: '',
            price: '',
            quantity: '',
            category: ALL_CATEGORIES[0],
            image: DEFAULT_IMAGE_URL,
            description: '',
        });

        setImageFile(null);
        setImagePreview(DEFAULT_IMAGE_URL);
        
        setTimeout(() => {
            router.push('/');
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">

            <div className="container mx-auto px-6 max-w-5xl">
                {/* Header and Info Notice */}
                <div className="bg-white border-2 border-black rounded-2xl p-8 mb-6 shadow-sm">
                    <h1 className="text-4xl font-bold text-black mb-2">Add New Product</h1>
                    <p className="text-gray-600">Expand your inventory with new items</p>
                </div>

                {/* Form Card */}
                <form onSubmit={handleSubmit} className="bg-white border-2 border-black text-black rounded-2xl p-8 shadow-sm">
                    <div className="space-y-6">
                        
                        {/* --- Image Input Section --- */}
                        <div 
                            className={`border-2 rounded-2xl p-6 text-center transition-all ${
                                isDragging ? 'border-blue-500 bg-blue-50 border-solid' : 'border-dashed border-gray-300'
                            }`}
                            onDragOver={(e) => e.preventDefault()}
                            onDragEnter={handleDragEnter}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >
                            <img
                                src={imagePreview}
                                alt="Product Preview"
                                className="w-40 h-40 object-cover rounded-xl mx-auto mb-4 border-2 border-gray-200"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.onerror = null;
                                    target.src = ERROR_IMAGE_URL;
                                }}
                            />

                            <p className={`text-sm font-semibold mb-3 ${isDragging ? 'text-blue-600' : 'text-gray-700'}`}>
                                {isDragging ? 'Drop your image file here!' : 'Drag & Drop an image, or use the options below:'}
                            </p>
                            
                            {/* File Upload Input */}
                            <label htmlFor="file-upload" className="block text-sm font-bold text-gray-700 mb-2">
                                1. Upload Local File
                            </label>
                            <input
                                id="file-upload"
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="w-full text-sm text-gray-900
                                           file:mr-4 file:py-2 file:px-4 mb-4
                                           file:rounded-full file:border-0
                                           file:text-sm file:font-semibold
                                           file:bg-indigo-50 file:text-indigo-700
                                           hover:file:bg-indigo-100"
                            />

                            {/* Divider */}
                            <div className="flex items-center my-4">
                                <div className="grow border-t border-gray-300"></div>
                                <span className="shrink mx-4 text-gray-500 text-xs font-medium">OR</span>
                                <div className="grow border-t border-gray-300"></div>
                            </div>

                            {/* URL Input */}
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                2. Product Image URL
                            </label>

                            <input
                                type="url"
                                name="image"
                                placeholder="https://example.com/image.jpg"
                                // Clear placeholder URL on focus/edit
                                value={imageFile ? '' : (formData.image.includes('New+Product') ? '' : formData.image)}
                                onChange={handleUrlChange}
                                className="w-full px-4 py-3 border-2 border-black rounded-xl focus:outline-none"
                            />
                        </div>
                        {/* --------------------------------- */}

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
                                className="w-full px-4 py-3 border-2 border-black rounded-xl focus:outline-none"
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
                                        className="w-full pl-8 pr-4 py-3 border-2 border-black rounded-xl focus:outline-none"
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
                                        className="w-full px-4 py-3 border-2 border-black rounded-xl focus:outline-none"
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
                            <label className="block text-sm font-bold text-black mb-2">
                                Description
                            </label>
                            <textarea
                                name="description"
                                rows={4}
                                placeholder="Add a detailed description of your product..."
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border-2 border-black rounded-xl focus:outline-none resize-none"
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
                            type="submit"
                            className="w-full py-4 bg-white text-black border-2 text-lg font-bold rounded-xl hover:scale-105"
                        >
                            Add Product to Inventory
                        </button>

                        {/* Back Link */}
                        <Link href="/">
                            <button type="button" className="w-full text-black hover:scale-105 font-semibold">
                                Back to Product List
                            </button>
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}