import React, { use } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { AuthContext } from '../../Context/AuthContext/AuthContext';
import { Link, useNavigate } from 'react-router';

const Register = () => {
    const { signInWithGoogle } = use(AuthContext)
    const navigate = useNavigate()

    const handleGoogleLogin = () => {
        signInWithGoogle()
            .then(result => {
                console.log(result)
                navigate('/');
                const newUser = {
                    name: result.user.displayName,
                    email: result.user.email,
                    photo: result.user.photoURL,
                }
                // Create User In The DataBase
                fetch("http://localhost:3000/users", {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json'
                    },
                    body: JSON.stringify(newUser)
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log("data after save", data)
                    })

            })
            .catch(error => {
                console.log(error)
            })
    }
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-sm p-8 bg-white rounded-lg shadow-xl">

                {/* Title and Login Link */}
                <h2 className="text-2xl font-bold text-center text-gray-800">
                    Register Now!
                </h2>
                <p className="mt-1 text-sm text-center text-gray-500">
                    Already have an account?
                    <Link to="/auth/login">
                        <button className="font-semibold text-purple-600 hover:text-purple-500 ml-1">
                            Login Now
                        </button>
                    </Link>
                </p>
                <form onSubmit={(e) => e.preventDefault()} className="mt-6">
                    <fieldset className="border-none p-0 m-0">

                        {/* Name Field */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-gray-700">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                // defaultValue removed
                                placeholder="Enter your full name" // Placeholder added
                                className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
                            />
                        </div>

                        {/* Email Field */}
                        <div className="mt-4">
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                // defaultValue removed
                                placeholder="Enter your email address" // Placeholder added
                                className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
                            />
                        </div>

                        {/* Image-URL Field */}
                        <div className="mt-4">
                            <label htmlFor="image-url" className="block text-sm font-semibold text-gray-700">Image-URL</label>
                            <input
                                type="text"
                                id="image-url"
                                name="image-url"
                                // defaultValue removed
                                placeholder="Paste your profile image URL" // Placeholder added
                                className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
                            />
                        </div>

                        {/* Password Field */}
                        <div className="mt-4">
                            <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                // defaultValue removed
                                placeholder="Create a strong password" // Placeholder added
                                className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
                            />
                        </div>

                        {/* Register Button (inside form/fieldset) */}
                        <button
                            type="submit"
                            className="w-full px-4 py-3 mt-6 text-lg font-bold text-white transition duration-150 rounded-md 
                         bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 
                         focus:outline-none focus:ring-4 focus:ring-purple-300 focus:ring-opacity-50"
                        >
                            Register
                        </button>
                    </fieldset>
                </form>

                {/* --- OR Divider (outside form/fieldset) --- */}
                <div className="flex items-center my-6">
                    <hr className="flex-grow border-gray-300" />
                    <span className="mx-4 text-sm font-medium text-gray-500">OR</span>
                    <hr className="flex-grow border-gray-300" />
                </div>

                {/* --- Google Sign Up Button (outside form/fieldset) --- */}
                <button
                    onClick={handleGoogleLogin}
                    className="w-full flex items-center justify-center px-4 py-2.5 text-base font-semibold text-gray-700 transition duration-150 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                    {/* Using FcGoogle icon from react-icons */}
                    <FcGoogle className="w-5 h-5 mr-2" />
                    Sign Up With Google
                </button>
            </div>
        </div>
    );
};

export default Register;