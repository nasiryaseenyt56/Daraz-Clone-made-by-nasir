import { useEffect, useState } from 'react';
import { fetchCategories } from '../services/api';

const Sidebar = ({ selectedCategory, onSelectCategory }) => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const data = await fetchCategories();
        
                setCategories(data);
            } catch (error) {
                console.error("Failed to fetch categories", error);
            }
        };
        loadCategories();
    }, []);

    return (
        <div className="bg-white p-4 rounded-md shadow-sm h-full">
            <h3 className="font-bold text-gray-700 mb-4 uppercase text-sm">Categories</h3>
            <ul className="space-y-2">
                <li>
                    <button
                        onClick={() => onSelectCategory(null)}
                        className={`text-sm w-full text-left hover:text-orange-500 ${selectedCategory === null ? 'text-orange-500 font-bold' : 'text-gray-600'}`}
                    >
                        All Categories
                    </button>
                </li>
                {categories.map((cat) => (
                    <li key={cat}>
                        <button
                            onClick={() => onSelectCategory(cat)}
                            className={`text-sm w-full text-left capitalize hover:text-orange-500 ${selectedCategory === cat ? 'text-orange-500 font-bold' : 'text-gray-600'}`}
                        >
                            {cat}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Sidebar;
