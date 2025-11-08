import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../Context/AuthContext/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
    const { user, signOutUser } = use(AuthContext)
    const handleLogout = () => {
        signOutUser()
            .then(() => {
                toast.success("Logout Successfully")
            })
            .catch(error => {
                console.log(error)
            })
    }
    const Links =
        <>
            <li>
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive
                            ? "font-bold underline"
                            : ""}
                > Home
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/all-products"
                    className={({ isActive }) =>
                        isActive
                            ? "font-bold underline"
                            : ""}
                >All Products
                </NavLink>
            </li>
            {
                user &&
                <>
                    <li>
                        <NavLink
                            to="/my-products"
                            className={({ isActive }) =>
                                isActive
                                    ? "font-bold underline"
                                    : ""}
                        >My Products
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/my-bids"
                            className={({ isActive }) =>
                                isActive
                                    ? "font-bold underline"
                                    : ""}
                        >My Bids
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/create-product"
                            className={({ isActive }) =>
                                isActive
                                    ? "font-bold underline"
                                    : ""}
                        >Create A Product
                        </NavLink>
                    </li>
                </>
            }
        </>
    return (
        <div className="navbar bg-base-100  shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {
                            Links
                        }
                    </ul>
                </div>
                <a className="text-xl font-semibold">Best <span className='text-purple-500'>Deals</span></a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {
                        Links
                    }
                </ul>
            </div>
            <div className="navbar-end">
                {
                    user ? <button onClick={handleLogout} className="btn">Log out</button> : <Link to="/auth/login"><button className="btn">Login</button></Link>
                }
            </div>
        </div>
    );
};

export default Navbar;