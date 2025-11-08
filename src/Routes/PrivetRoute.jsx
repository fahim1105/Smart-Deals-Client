import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext/AuthContext';
import Loader from '../Component/Loader/Loader';
import { Navigate, useLocation } from 'react-router';

const PrivetRoute = ({ children }) => {
    const { user, loading } = use(AuthContext)
    const location = useLocation()
    // console.log(location)

    if (loading) {
        return <Loader></Loader>
    }
    if (user) {
        return children
    }
    return <Navigate state={location.pathname} to="/auth/login"></Navigate>

};

export default PrivetRoute;