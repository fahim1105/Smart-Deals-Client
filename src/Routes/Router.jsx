import React from 'react';

import { createBrowserRouter } from "react-router";
import HomeLayout from '../Layout/HomeLayout/HomeLayout';
import Home from '../Component/Home/Home';
import AllProducts from '../Pages/AllProducts/AllProducts';
import AuthLayout from '../Layout/AuthLayout/AuthLayout';
import Register from '../Pages/Register/Register';
import MyProducts from '../Pages/MyProducts/MyProducts';
import MyBids from '../Pages/MyBids/MyBids';
import Login from '../Pages/Login/Login';
import PrivetRoute from './PrivetRoute';
import ProductDetails from '../Pages/ProductDetails/ProductDetails';
import CreateProduct from '../Pages/CreateProduct/CreateProduct';

export const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: "/all-products",
                element: <AllProducts></AllProducts>
            },
            {
                path: "/my-products",
                element: <PrivetRoute><MyProducts></MyProducts></PrivetRoute>

            },
            {
                path: "/my-bids",
                element: <PrivetRoute><MyBids></MyBids></PrivetRoute>
            },
            {
                path: "/product-details/:id",
                loader: ({ params }) => fetch(`http://localhost:3000/products/${params.id}`),
                element: <PrivetRoute><ProductDetails></ProductDetails></PrivetRoute>
            },
            {
                path: "/create-product",
                element: <PrivetRoute><CreateProduct></CreateProduct></PrivetRoute>
            }

        ]
    },
    {
        path: "/auth",
        Component: AuthLayout,
        children: [
            {
                path: "/auth/register",
                Component: Register
            },
            {
                path: "/auth/login",
                Component: Login
            }

        ]
    }
]);