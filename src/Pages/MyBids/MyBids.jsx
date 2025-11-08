import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../../Context/AuthContext/AuthContext';
import Swal from 'sweetalert2';
import UseAxiosSecure from '../../Hooks/UseAxiosSecure/UseAxiosSecure';

const MyBids = () => {
    const { user } = use(AuthContext)
    const [bids, setBids] = useState([])
    const axiosSecure = UseAxiosSecure()
    // console.log(user.accessToken)
    // useEffect(() => {
    //     if (user?.email) {
    //         fetch(`http://localhost:3000/bids?email=${user?.email}`, {
    //             headers: {
    //                 authorization: `Bearer ${user.accessToken}`
    //             }
    //         })
    //             .then(res => res.json())
    //             .then(data => {
    //                 // console.log(data)
    //                 const sortedData = data.sort((a, b) => b.bid_price - a.bid_price)
    //                 setBids(sortedData)
    //             })
    //     }
    // }, [user])

    useEffect(() => {
        axiosSecure.get(`/bids?email=${user?.email}`)
            .then(data => {
                console.log(data)
                const sortedData = data.data.sort((a, b) => b.bid_price - a.bid_price)
                setBids(sortedData)
            })
    }, [axiosSecure, user?.email])

    const handleRemoveBit = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:3000/bids/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log("Aftr delete:", data)
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your bid has been deleted.",
                                icon: "success"
                            });

                            const remainingBids = bids.filter(bid => bid._id !== id)
                            setBids(remainingBids)
                        }
                    })
            }
        });
    }
    return (
        <div>
            <h3 className='text-2xl font-bold text-center'>My Bids: <span className='text-purple-500'>{bids.length}</span></h3>

            <div className="overflow-x-auto w-11/12 mx-auto mt-10">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th> SL no</th>
                            <th>Buyer Name</th>
                            <th>Email</th>
                            <th>Bid Price</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {
                            bids.map((bid, index) => <tr key={bid._id}>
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

                                <td>
                                    {bid.status === "pending" ? (
                                        <div className='bg-yellow-600 rounded-3xl p-1 text-sm w-[55%] '>
                                            <p className='text-white text-center'>{bid.status}</p>
                                        </div>
                                    ) : (
                                        <div className='bg-green-600 rounded-3xl p-1 text-sm w-[55%]'>
                                            <p className='text-white text-center'>{bid.status}</p>
                                        </div>
                                    )}
                                </td>


                                <th>
                                    <button onClick={() => handleRemoveBit(bid._id)} className="btn border-red-500 btn-xs bg-red-200">Remove bit</button>
                                </th>
                            </tr>)
                        }
                        {/* row 2 */}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyBids;