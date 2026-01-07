import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts, fetchProductsByCategory } from '../services/api';
import ProductCard from '../components/ProductCard';
import Sidebar from '../components/Sidebar';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [searchParams] = useSearchParams();
    const searchTerm = searchParams.get('search') || '';

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);
            try {
                let data;
                if (selectedCategory) {
                    data = await fetchProductsByCategory(selectedCategory);
                } else {
                    data = await fetchProducts();
                }
                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, [selectedCategory]);


    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-gray-100 min-h-screen py-6">
            <div className="container mx-auto px-4">
                {searchTerm && (
                    <h2 className="text-xl font-bold mb-4 text-gray-700">Search Results for "{searchTerm}"</h2>
                )}

                <div className="flex flex-col md:flex-row gap-6">
                  
                    <div className="w-full md:w-1/4 lg:w-1/5 hidden md:block">
                        <Sidebar selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
                    </div>

                  
                    <div className="flex-1">
                        {!searchTerm && !selectedCategory && <h2 className="text-xl font-bold mb-4 text-gray-700">Just For You</h2>}

                        {loading ? (
                            <div className="flex justify-center items-center h-64">
                                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
                            </div>
                        ) : filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                                {filteredProducts.map((product) => (
                                    <div key={product.id} className="h-full">
                                        <ProductCard product={product} />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10 text-gray-500">
                                No products found.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
