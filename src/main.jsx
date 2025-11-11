import './index.css'
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layout/Root';
import Home from './Page/Home/Home';
import About from './Page/About/About';
import Blog from './Page/Blog/Blog';
import Contact from './Page/Contact/Contact';
import ShopNow from './Page/ShopNow/ShopNow';
import { FilterProvider } from './Context/FilterContext';
import SingleProductPage from './Component/SharedComponent/SingleProductPage';
import LoginPage from './Page/Auth/LoginPage';
import SignUp from './Page/Auth/SignUp';

const router = createBrowserRouter([
  {
    path: "/",
  Component:Root,
  children:[
    {index:true, Component:Home},
    {path:"/about",Component:About},
    {path:"/blog",Component:Blog},
    {path:"/contact",Component:Contact},
    {path:"/shop",Component:ShopNow},
    {path:"/shop/:id",Component:SingleProductPage},
    {path:"/loginPage",Component:LoginPage},
    {path:"/signup",Component:SignUp}
  ]
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
<FilterProvider>
    <RouterProvider router={router} />,
</FilterProvider>
);


