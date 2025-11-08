import React, { use, useEffect, useRef, useState } from "react";
import {
    FaArrowLeft,
    FaEnvelope,
    FaMapMarkerAlt,
    FaUserCircle,
    FaTag,
} from "react-icons/fa";
import { useLoaderData, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext/AuthContext";
import Swal from "sweetalert2";

const ProductDetails = () => {
    const product = useLoaderData();
    const {
        _id: productId,
        title,
        price_min,
        price_max,
        email,
        category,
        created_at,
        image,
        status,
        location,
        seller_image,
        seller_name,
        condition,
        usage,
        description,
        seller_contact,
        product_id,
    } = product;
    const navigate = useNavigate();
    const bidModalRef = useRef();
    const handleModalRefOpen = () => {
        bidModalRef.current.showModal()
    }
    const [bids, setBids] = useState([])

    const handleBidSubmit = (e) => {
        e.preventDefault()
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const photo = form.photo.value;
        const bid = form.bid.value;
        const number = form.number.value;
        console.log(productId, name, email, photo, bid, number)
        const newBid = {
            product: productId,
            buyer_name: name,
            buyer_image: photo,
            buyer_contact: number,
            buyer_email: email,
            bid_price: bid,
            status: "pending"
        }
        fetch("http://localhost:3000/bids", {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newBid)
        })
            .then(res => res.json())
            .then(data => {
                console.log("After placing bid:", data)
                if (data.insertedId) {
                    bidModalRef.current.close()
                    Swal.fire({
                        title: "Successfully Bided",
                        icon: "success",
                        draggable: true
                    });
                    newBid._id = data.insertedId;
                    const newBids = [...bids, newBid]
                    newBids.sort((a, b) => b.bid_price - a.bid_price)
                    setBids(newBids)
                }
            })
    }
    const { user } = use(AuthContext)
    useEffect(() => {
        fetch(`http://localhost:3000/products/bids/${productId}`,{
            headers:{
                authorization : `Bearer ${user.accessToken}`
            }
        })
            .then(res => res.json())
            .then(data => {
                console.log(data)
                setBids(data)
            })
    }, [productId])
    return (

        <div>
            {/* details */}
            <div className="max-w-6xl mx-auto px-6 py-10 text-gray-800">
                {/* Back button */}
                <div onClick={() => navigate(-1)} className="flex items-center space-x-2 mb-4 text-gray-600 cursor-pointer">
                    <FaArrowLeft />
                    <span className="font-medium">Back To Products</span>
                </div>
                {/* Top section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Product Image */}
                    <div className="flex flex-col">
                        <div className="w-full h-[350px] bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
                            {image ? (
                                <img
                                    src={image}
                                    alt={title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="text-gray-400 text-sm">No image available</div>
                            )}
                        </div>
                        <div className="bg-gray-50 rounded-xl p-5 mt-8">
                            <h2 className="text-lg font-semibold mb-3">Product Description</h2>
                            <div className="flex justify-between text-sm mb-2 border-b border-gray-200 pb-2">
                                <p>
                                    <span className="text-purple-700 font-medium">Condition:</span>{" "}
                                    {condition}
                                </p>
                                <p>
                                    <span className="text-purple-700 font-medium">Usage Time:</span>{" "}
                                    {usage}
                                </p>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
                        </div>
                    </div>
                    {/* Product Info */}
                    <div>
                        <h1 className="text-3xl font-bold mb-2">{title}</h1>
                        <span className="px-3 py-1 text-sm rounded-full bg-purple-100 text-purple-700">
                            {category}
                        </span>

                        <div className="bg-gray-50 p-4 rounded-xl mt-4">
                            <p className="text-green-700 text-2xl font-semibold">
                                ৳{price_min} - {price_max}
                            </p>
                            <p className="text-gray-500 text-sm mt-1">Price starts from</p>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-xl mt-4">
                            <h3 className="font-semibold text-lg mb-2">Product Details</h3>
                            <div className="space-y-1 text-sm text-gray-600">
                                <p>
                                    <span className="font-semibold">Product ID:</span> {product_id}
                                </p>
                                <p>
                                    <span className="font-semibold">Posted:</span> {created_at}
                                </p>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-xl mt-4">
                            <h3 className="font-semibold text-lg mb-3">Seller Information</h3>
                            <div className="flex items-center gap-3 mb-3">
                                {seller_image ? (
                                    <img
                                        src={seller_image}
                                        alt="seller"
                                        className="w-10 h-10 rounded-full object-cover"
                                    />
                                ) : (
                                    <FaUserCircle className="text-4xl text-gray-400" />
                                )}
                                <div>
                                    <p className="font-medium">{seller_name}</p>
                                    <p className="text-gray-500 text-sm">{email}</p>
                                </div>
                            </div>
                            <p className="flex items-center gap-2 text-sm text-gray-700">
                                <FaMapMarkerAlt className="text-gray-500" /> Location: {location}
                            </p>
                            <p className="flex items-center gap-2 text-sm text-gray-700 mt-1">
                                <FaEnvelope className="text-gray-500" /> Contact: {seller_contact}
                            </p>
                            <p className="mt-3 text-sm flex items-center gap-2">
                                <FaTag className="text-yellow-500" />
                                Status:{" "}
                                <span
                                    className={`font-medium ${status === "sold" ? "text-green-600" : "text-gray-600"
                                        }`}
                                >
                                    {status}
                                </span>
                            </p>
                        </div>

                        <div>
                            <button onClick={handleModalRefOpen} className="w-full mt-6 bg-gradient-to-r from-purple-500 to-indigo-500 hover:opacity-90 text-white py-3 rounded-xl font-medium">
                                I Want Buy This Product
                            </button>
                            <dialog ref={bidModalRef} id="my_modal_5" className="modal modal-bottom sm:modal-middle">
                                <div className="modal-box">
                                    <div className="max-w-lg mx-auto bg-white shadow-md rounded-2xl p-8 mt-10">
                                        <h2 className="text-center text-2xl font-semibold text-gray-800 mb-6">
                                            Give Seller Your Offered Price
                                        </h2>

                                        <form onSubmit={handleBidSubmit} className="space-y-5">
                                            {/* Name + Email */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Buyer Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        readOnly
                                                        defaultValue={user?.displayName}
                                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Buyer Email
                                                    </label>
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        readOnly
                                                        defaultValue={user?.email}
                                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                                    />
                                                </div>
                                            </div>

                                            {/* Image URL */}
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Buyer Image URL
                                                </label>
                                                <input
                                                    type="text"
                                                    name="photo"
                                                    readOnly
                                                    defaultValue={user?.photoURL}
                                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                                />
                                            </div>

                                            {/* Offer Price */}
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Place your Bid
                                                </label>
                                                <input
                                                    type="text"
                                                    name="bid"
                                                    placeholder="Place your bid"
                                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                                />
                                            </div>

                                            {/* Contact Info */}
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Contact Info
                                                </label>
                                                <input
                                                    type="text"
                                                    name="number"
                                                    placeholder="Your contact number"
                                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                                />
                                            </div>
                                            {/* Buttons */}
                                            <div className="flex justify-end gap-3 pt-4">
                                                <div
                                                    onClick={() => {
                                                        bidModalRef.current.close()
                                                    }}
                                                    className="px-5 py-2 border border-purple-500 text-purple-600 rounded-lg hover:bg-purple-50 font-medium transition"
                                                >
                                                    Cancel
                                                </div>
                                                <button
                                                    type="submit"
                                                    className="px-5 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg hover:opacity-90 font-medium transition"
                                                >
                                                    Submit Bid
                                                </button>
                                            </div>
                                        </form>

                                    </div>
                                </div>
                            </dialog>
                        </div>
                    </div>
                </div>
            </div>
            {/* bit for this product */}
            <div>
                <h3 className="text-3xl font-bold text-center"> Bids For this products: <span className="text-purple-500">{bids.length}</span></h3>

                <div className="overflow-x-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>SL no</th>
                                <th>Buyer Name</th>
                                <th>Buyer Email</th>
                                <th>Bid Price</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* row 1 */}
                            {
                                bids.map((bid, index) => <tr key={index}>
                                    <th>
                                        {index + 1}
                                    </th>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle h-12 w-12">
                                                    <img
                                                        src={bid.buyer_image}
                                                        alt="Avatar Tailwind CSS Component" />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="font-bold">{bid.buyer_name}</div>
                                                <div className="text-sm opacity-50">{bid.buyer_contact}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        {bid.buyer_email}

                                    </td>
                                    <td>৳{bid.bid_price}</td>
                                    <th>
                                        <button className="btn btn-ghost btn-xs">details</button>
                                    </th>
                                </tr>)
                            }
                        </tbody>
                    </table>
                </div>


            </div>
        </div>

    );
};

export default ProductDetails;
