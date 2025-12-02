// components/Navbar.tsx
import Link from 'next/link';

interface NavbarProps {
    totalCartItems?: number; 
    currentPage: 'listings' | 'add-product' | 'cart'; 
}

const getLinkClasses = (linkPage: NavbarProps['currentPage'], currentPage: NavbarProps['currentPage']) => {
    const base = "font-semibold transition-colors";
    const active = "text-black border-b-2 border-black";
    const inactive = "text-gray-700 hover:text-gray-900";

    if (linkPage === currentPage) {
        return `${base} ${active}`;
    }
    return `${base} ${inactive}`;
};

export default function Navbar({ totalCartItems, currentPage }: NavbarProps) {
    // Determine the style of the "Add Product" button based on the current page
    const addProductButtonClasses = currentPage === 'add-product'
        ? "px-6 py-2 bg-gray-900 text-white font-semibold rounded-xl"
        : "px-6 py-2 border-2 bg-white text-black font-semibold rounded-xl hover:scale-105";

    return (
        <div className="w-full px-6 pt-4">
            <div className={`bg-white border-2 rounded-2xl shadow-sm ${currentPage === 'listings' ? 'border-black' : 'border-gray-200'}`}>
                <div className="container mx-auto px-8 py-5 flex items-center justify-between">
                    {/* Title */}
                    <h1 className="text-4xl font-bold text-black">Product Management App</h1>

                    {/* Navigation Buttons */}
                    <div className="flex items-center gap-6">
                        <Link 
                            href="/" 
                            className={getLinkClasses('listings', currentPage)}
                        >
                            Product Listings
                        </Link>
                        <Link 
                            href="/cart" 
                            className={getLinkClasses('cart', currentPage)}
                        >
                            Cart ({totalCartItems !== undefined ? totalCartItems : '...'})
                        </Link>
                        <Link 
                            href="/add-product" 
                            className={addProductButtonClasses}
                        >
                            Add Product
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}