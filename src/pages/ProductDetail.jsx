import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import { FaStar, FaShoppingCart, FaShareAlt, FaHeart } from 'react-icons/fa';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const loadProduct = async () => {
            try {
                setLoading(true);
                const data = await fetchProductById(id);
                setProduct(data);
            } catch (error) {
                console.error("Failed to fetch product:", error);
            } finally {
                setLoading(false);
            }
        };

        loadProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    if (!product) {
        return <div className="text-center py-10">Product not found.</div>;
    }

    return (
        <div className="bg-gray-100 min-h-screen py-8">
            <div className="container mx-auto px-4">
        
                <div className="text-sm text-gray-500 mb-4">
                    <Link to="/" className="hover:text-blue-600">Home</Link> /
                    <span className="capitalize ml-1">{product.category}</span> /
                    <span className="text-gray-800 ml-1 truncate max-w-xs">{product.title}</span>
                </div>

                <div className="bg-white rounded-lg shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
                 
                    <div className="p-8 flex items-center justify-center bg-white lg:col-span-1">
                        <img src={product.image} alt={product.title} className="max-h-[400px] object-contain" />
                    </div>

                    <div className="p-8 lg:col-span-2 flex flex-col">
                        <h1 className="text-2xl font-medium text-gray-900 mb-2">{product.title}</h1>

                        <div className="flex items-center space-x-4 mb-4 text-sm">
                            <div className="flex items-center text-orange-500">
                                <span className="mr-1 underline">{product.rating.rate}</span>
                                <FaStar />
                            </div>
                            <div className="text-gray-400 border-l pl-4 border-gray-300">
                                {product.rating.count} Ratings
                            </div>
                            <div className="text-gray-400 border-l pl-4 border-gray-300 flex items-center gap-2">
                                <span className="text-green-500">Share</span> <FaShareAlt />
                            </div>
                        </div>

                        <div className="border-t border-b border-gray-200 py-4 mb-6">
                            <div className="text-3xl font-bold text-orange-500">
                                ${product.price.toFixed(2)}
                            </div>
                          
                            <div className="flex items-center mt-1">
                                <span className="text-gray-400 line-through text-sm mr-2">${(product.price * 1.3).toFixed(2)}</span>
                                <span className="text-orange-500 text-sm">-23%</span>
                            </div>
                        </div>

                        <div className="flex space-x-4 mb-8">
                            <button className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-3 px-6 rounded-sm shadow transition-colors">
                                Buy Now
                            </button>
                            <button
                                onClick={() => addToCart(product)}
                                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-6 rounded-sm shadow transition-colors flex items-center justify-center gap-2">
                                <FaShoppingCart /> Add to Cart
                            </button>
                        </div>

                        <div className="mt-auto">
                            <h3 className="text-sm font-bold text-gray-700 mb-2">Product Description</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {product.description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
