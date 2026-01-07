import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

    if (cart.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-100">
                <h2 className="text-2xl font-bold text-gray-700 mb-4">Your Cart is Empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/" className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-6 rounded shadow transition-colors">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-gray-100 min-h-screen py-8">
            <div className="container mx-auto px-4">
                <h1 className="text-2xl font-medium text-gray-800 mb-6">Shopping Cart</h1>

                <div className="flex flex-col lg:flex-row gap-6">
         
                    <div className="flex-1 bg-white rounded-lg shadow-sm p-6">
                        <div className="space-y-6">
                            {cart.map((item) => (
                                <div key={item.id} className="flex flex-col sm:flex-row items-center gap-4 py-4 border-b border-gray-100 last:border-0">
                                    <img src={item.image} alt={item.title} className="w-20 h-20 object-contain" />

                                    <div className="flex-1 text-center sm:text-left">
                                        <Link to={`/product/${item.id}`} className="text-gray-800 font-medium hover:text-orange-500 line-clamp-2">
                                            {item.title}
                                        </Link>
                                        <p className="text-gray-500 text-sm mt-1">{item.category}</p>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="p-1 text-gray-400 hover:text-orange-500 bg-gray-100 rounded"
                                            disabled={item.quantity <= 1}
                                        >
                                            <FaMinus size={12} />
                                        </button>
                                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="p-1 text-gray-400 hover:text-orange-500 bg-gray-100 rounded"
                                        >
                                            <FaPlus size={12} />
                                        </button>
                                    </div>

                                    <div className="text-orange-500 font-bold w-24 text-right">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-gray-400 hover:text-red-500 ml-2"
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 flex justify-between items-center">
                            <button onClick={clearCart} className="text-red-500 text-sm hover:underline">
                                Clear Cart
                            </button>
                        </div>
                    </div>

                   
                    <div className="w-full lg:w-1/3">
                        <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                            <h2 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h2>
                            <div className="flex justify-between mb-2 text-gray-600">
                                <span>Subtotal ({cart.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between mb-4 text-gray-600">
                                <span>Shipping Fee</span>
                                <span>$0.00</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold text-gray-900 border-t border-gray-200 pt-4 mb-6">
                                <span>Total</span>
                                <span className="text-orange-500">${cartTotal.toFixed(2)}</span>
                            </div>
                            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-4 rounded shadow transition-colors uppercase">
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
