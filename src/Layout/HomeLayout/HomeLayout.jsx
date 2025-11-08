import React from 'react';
import Footer from '../../Component/Footer/Footer';
import { Outlet } from 'react-router';
import Navbar from '../../Component/Navbar/Navbar';

const HomeLayout = () => {
    return (
        <div>
            <section>
                <Navbar></Navbar>
            </section>
            <main>
                <Outlet></Outlet>
            </main>
            <section>
                <Footer></Footer>
            </section>
        </div>
    );
};

export default HomeLayout;