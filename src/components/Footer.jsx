import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white pt-10 pb-6">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-4">Customer Care</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white">Help Center</a></li>
                        <li><a href="#" className="hover:text-white">How to Buy</a></li>
                        <li><a href="#" className="hover:text-white">Returns & Refunds</a></li>
                        <li><a href="#" className="hover:text-white">Contact Us</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-4">Daraz Clone</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white">About Us</a></li>
                        <li><a href="#" className="hover:text-white">Careers</a></li>
                        <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-4">Payment Methods</h3>
                    <div className="flex space-x-2">
                    
                        <div className="w-10 h-6 bg-white rounded"></div>
                        <div className="w-10 h-6 bg-white rounded"></div>
                        <div className="w-10 h-6 bg-white rounded"></div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                        <a href="#" className="text-2xl hover:text-orange-500"><FaFacebook /></a>
                        <a href="#" className="text-2xl hover:text-orange-500"><FaTwitter /></a>
                        <a href="#" className="text-2xl hover:text-orange-500"><FaInstagram /></a>
                        <a href="#" className="text-2xl hover:text-orange-500"><FaYoutube /></a>
                    </div>
                </div>
            </div>
            <div className="mt-8 border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
                &copy; 2026 Daraz Clone. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
