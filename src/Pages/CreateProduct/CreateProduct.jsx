import React, { use } from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';
import { AuthContext } from '../../Context/AuthContext/AuthContext';
import UseAxiosSecure from '../../Hooks/UseAxiosSecure/UseAxiosSecure';

const CreateProduct = () => {
    const { user } = use(AuthContext)
    const axiosSecure = UseAxiosSecure()
    const handleCreateAProduct = (e) => {
        e.preventDefault();
        const form = e.target;

        const title = form.title.value;
        const category = form.category.value;
        const price_min = form.minPrice.value;
        const price_max = form.maxPrice.value;
        const condition = form.condition.value;
        const usage = form.usage.value;
        const image = form.productImage.value;
        // const seller_name = form.sellerName.value;
        // const email = form.sellerEmail.value;
        const sellerContact = form.sellerContact.value;
        // const seller_image = form.sellerImage.value;
        const location = form.location.value;
        const description = form.description.value;

        const NewProduct = {
            title,
            category,
            price_min,
            price_max,
            condition,
            usage,
            image,
            seller_name: user.displayName,
            email: user.email,
            sellerContact,
            seller_image: user.photoURL,
            location,
            description,
            created_at: "2025-10-01T12:10:00Z",
            status: "pending"

        };
        // axios.post("http://localhost:3000/products", NewProduct)
        //     .then(data => {
        //         console.log(data.data)
        //         if (data.data.insertedId) {
        //             Swal.fire({
        //                 title: "Successfully Created the Product",
        //                 icon: "success",
        //                 draggable: true
        //             });
        //         }
        //     })
        axiosSecure.post("/products", NewProduct)
            .then(data => {
                console.log(data.data)
                if (data.data.insertedId) {
                    Swal.fire({
                        title: "Successfully Created the Product",
                        icon: "success",
                        draggable: true
                    });
                }
            })
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
            <div className="w-full max-w-2xl bg-white shadow-md rounded-2xl p-8">
                <Link to="/all-products">
                    <p className="text-sm text-gray-500 hover:text-black flex items-center mb-4">
                        ← Back To Products
                    </p>
                </Link>
                <h2 className="text-3xl font-semibold text-center mb-6">
                    Create <span className="text-purple-600">A Product</span>
                </h2>

                <form onSubmit={handleCreateAProduct} className="space-y-5">
                    {/* Title + Category */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm text-gray-600">Title</label>
                            <input
                                type="text"
                                name="title"
                                placeholder="e.g. Yamaha Fz Guitar for Sale"
                                className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Category</label>
                            <select
                                name="category"
                                className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            >
                                <option value="">Select a Category</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Vehicles">Vehicles</option>
                                <option value="Furniture">Furniture</option>
                                <option value="Fashion">Fashion</option>
                            </select>
                        </div>
                    </div>

                    {/* Prices */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm text-gray-600">Min Price You want to Sale ($)</label>
                            <input
                                type="number"
                                name="minPrice"
                                placeholder="e.g. 18.5"
                                className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Max Price You want to Sale ($)</label>
                            <input
                                type="number"
                                name="maxPrice"
                                placeholder="Optional (default = Min Price)"
                                className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                    </div>

                    {/* Condition + Usage */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm text-gray-600">Product Condition</label>
                            <div className="flex items-center space-x-4 mt-1">
                                <label className="flex items-center space-x-2">
                                    <input
                                        type="radio"
                                        name="condition"
                                        value="Brand New"
                                        className="accent-purple-600"
                                        defaultChecked
                                    />
                                    <span>Brand New</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                    <input
                                        type="radio"
                                        name="condition"
                                        value="Used"
                                        className="accent-purple-600"
                                    />
                                    <span>Used</span>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Product Usage time</label>
                            <input
                                type="text"
                                name="usage"
                                placeholder="e.g. 1 year 3 month"
                                className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                    </div>

                    {/* Image URL */}
                    <div>
                        <label className="text-sm text-gray-600">Your Product Image URL</label>
                        <input
                            type="text"
                            name="productImage"
                            placeholder="https://..."
                            className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* Seller Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm text-gray-600">Seller Name</label>
                            <input
                                type="text"
                                name="sellerName"
                                // placeholder="e.g. Artisan Roasters"
                                readOnly
                                defaultValue={user.displayName}
                                className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Seller Email</label>
                            <input
                                type="email"
                                name="sellerEmail"
                                readOnly
                                defaultValue={user.email}
                                className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                    </div>

                    {/* Seller Contact + Image */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm text-gray-600">Seller Contact</label>
                            <input
                                type="text"
                                name="sellerContact"
                                placeholder="e.g. +1-555-1234"
                                className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Seller Image URL</label>
                            <input
                                type="text"
                                name="sellerImage"
                                // placeholder="https://..."
                                readOnly
                                defaultValue={user.photoURL}
                                className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>
                    </div>

                    {/* Location */}
                    <div>
                        <label className="text-sm text-gray-600">Location</label>
                        <input
                            type="text"
                            name="location"
                            placeholder="City, Country"
                            className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="text-sm text-gray-600">Simple Description about your Product</label>
                        <textarea
                            name="description"
                            rows="3"
                            placeholder="e.g. I bought this product 3 month ago. did not used more than 1/2 time..."
                            className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
                    >
                        Create A Product
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateProduct;
