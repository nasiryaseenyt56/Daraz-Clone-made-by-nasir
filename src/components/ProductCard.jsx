import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

const ProductCard = ({ product }) => {
    return (
        <Link to={`/product/${product.id}`} className="block bg-white hover:shadow-lg transition-shadow duration-300 rounded-md overflow-hidden border border-gray-100 h-full flex flex-col">
            <div className="relative pt-[100%]">
                <img
                    src={product.image}
                    alt={product.title}
                    className="absolute top-0 left-0 w-full h-full object-contain p-4"
                />
            </div>
            <div className="p-3 flex flex-col flex-1">
                <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-1" title={product.title}>
                    {product.title}
                </h3>
                <div className="mt-auto">
                    <p className="text-orange-600 font-bold text-lg">
                        ${product.price.toFixed(2)}
                    </p>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                        <div className="flex text-yellow-400 mr-1">
                            {[...Array(5)].map((_, i) => (
                                <FaStar key={i} className={i < Math.round(product.rating.rate) ? "fill-current" : "text-gray-300"} />
                            ))}
                        </div>
                        <span>({product.rating.count})</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
