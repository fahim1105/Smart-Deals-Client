import React from 'react';
import { Link } from 'react-router';

const Product = ({ product }) => {
    const { _id, image, title, price_min, price_max } = product;

    return (
        <div className="max-w-xs bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden m-4">

            <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="p-4">

                <h3 className="text-xl font-bold text-gray-800 leading-tight mb-2">
                    {title}
                </h3>
                <p className="text-sm font-bold text-purple-600 mb-4">
                    ৳{price_min}-{price_max}
                </p>
                <Link to={`/product-details/${_id}`}>
                    <button
                        className="w-full py-2 border border-purple-600 text-purple-600 font-semibold rounded-lg 
                               hover:bg-purple-100 transition duration-150"
                    >
                        View Details
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default Product;
