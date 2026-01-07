import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const Header = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();
    const { cartCount } = useCart();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/?search=${encodeURIComponent(searchTerm)}`);
        } else {
            navigate('/');
        }
    };

    return (
        <header className="sticky top-0 z-50 bg-orange-500 text-white shadow-md">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
              
                <Link to="/" className="text-2xl font-bold tracking-tighter">
                    Daraz<span className="text-sm font-normal opacity-90"></span>
                </Link>

                <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-8 max-w-xl">
                    <div className="relative w-full">
                        <input
                            type="text"
                            placeholder="Search in Daraz"
                            className="w-full px-4 py-2 rounded-l-md text-gray-800 focus:outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="absolute right-0 top-0 h-full bg-orange-700 px-4 rounded-r-md hover:bg-orange-800 transition-colors"
                        >
                            <FaSearch />
                        </button>
                    </div>
                </form>

       
                <div className="flex items-center space-x-6">
                    <Link to="/login" className="flex items-center space-x-1 hover:text-gray-100">
                        <FaUser />
                        <span className="hidden sm:inline">Login</span>
                    </Link>
                    <Link to="/cart" className="relative cursor-pointer hover:text-gray-100">
                        <FaShoppingCart className="text-2xl" />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>
            </div>

           
            <div className="md:hidden px-4 pb-3">
                <form onSubmit={handleSearch} className="flex">
                    <input
                        type="text"
                        placeholder="Search in Daraz"
                        className="w-full px-4 py-2 rounded-l-md text-gray-800 focus:outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="bg-orange-700 px-4 rounded-r-md hover:bg-orange-800 text-white"
                    >
                        <FaSearch />
                    </button>
                </form>
            </div>
        </header>
    );
};

export default Header;
