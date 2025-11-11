import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Component/SharedComponent/Header/Header';
import Footer from '../Component/SharedComponent/Footer/Footer';

const Root = () => {
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;