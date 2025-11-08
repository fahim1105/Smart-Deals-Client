import React, { useRef, useState, useContext } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaEye } from 'react-icons/fa';
import { IoEyeOffSharp } from 'react-icons/io5';
import { Link, useLocation, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { AuthContext } from '../../Context/AuthContext/AuthContext';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const emailRef = useRef();

    const { signInUser, signInWithGoogle, forgetPassword } = useContext(AuthContext);
    const location = useLocation();
    // console.log(location)
    const navigate = useNavigate();

    // --- Handle Email/Password Login ---
    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        signInUser(email, password)
            .then((result) => {
                const user = result.user;
                console.log(user)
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
                form.reset();
                toast.success("Successfully Logged In");
                navigate(location.state || '/');

            })
            .catch((error) => {
                setError(error.code);
            });
    };

    // --- Handle Google Login ---
    const handleLoginWithGoogle = () => {
        signInWithGoogle()
            .then((result) => {
                toast.success("Login Successful with Google");
                navigate(location.state || '/');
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
            .catch((error) => {
                setError(error.code);
            });
    };

    // --- Handle Forget Password ---
    const handleForgetPassword = (e) => {
        e.preventDefault();
        const email = emailRef.current.value;
        if (!email) {
            toast.error("Please enter your email first");
            return;
        }
        forgetPassword(email)
            .then(() => {
                toast((t) => (
                    <span>
                        Please check your <b>Email</b>
                        <button
                            onClick={() => toast.dismiss(t.id)}
                            className="ml-2 text-blue-500 hover:underline"
                        >
                            Dismiss
                        </button>
                    </span>
                ));
            })
            .catch((error) => {
                setError(error.code);
            });
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-sm p-8 bg-white rounded-lg shadow-xl">

                {/* Title and Register Link */}
                <h2 className="text-2xl font-bold text-center text-gray-800">
                    Login
                </h2>
                <p className="mt-1 text-sm text-center text-gray-500">
                    Don't have an account?
                    <Link to="/auth/register">
                        <button  className="font-semibold text-purple-600 hover:text-purple-500 ml-1">
                            Register Now
                        </button>
                    </Link>
                </p>

                {/* --- Main Login Form --- */}
                <form onSubmit={handleLogin} className="mt-6">

                    {/* Email Field */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            ref={emailRef}
                            placeholder="Enter your email address"
                            required
                            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
                        />
                    </div>

                    {/* Password Field with Toggle */}
                    <div className="mt-4 relative">
                        <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Password</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            required
                            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
                        >
                            {showPassword ? <IoEyeOffSharp /> : <FaEye />}
                        </button>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="text-xs mt-1 font-semibold text-red-500">{error}</p>
                    )}

                    {/* Forgot password link */}
                    <div className="mt-2 text-right">
                        <button
                            onClick={handleForgetPassword}
                            className="text-sm font-semibold text-gray-600 hover:text-gray-800"
                        >
                            Forgot password?
                        </button>
                    </div>

                    {/* Sign In Button */}
                    <button
                        type="submit"
                        className="w-full px-4 py-3 mt-6 text-lg font-bold text-white transition duration-150 rounded-md 
                         bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 
                         focus:outline-none focus:ring-4 focus:ring-purple-300 focus:ring-opacity-50"
                    >
                        Sign In
                    </button>
                </form>

                {/* --- OR Divider --- */}
                <div className="flex items-center my-6">
                    <hr className="flex-grow border-gray-300" />
                    <span className="mx-4 text-sm font-medium text-gray-500">OR</span>
                    <hr className="flex-grow border-gray-300" />
                </div>

                {/* --- Google Sign In Button --- */}
                <button
                    onClick={handleLoginWithGoogle}
                    className="w-full flex items-center justify-center px-4 py-2.5 text-base font-semibold text-gray-700 transition duration-150 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                    <FcGoogle className="w-5 h-5 mr-2" />
                    Sign In With Google
                </button>
            </div>
        </div>
    );
};

export default Login;
