import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';

const MainLayOut = () => {
    return (
        <div >
            <Navbar></Navbar>
            <Outlet className='max-w-11/12 mx-auto'></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default MainLayOut;