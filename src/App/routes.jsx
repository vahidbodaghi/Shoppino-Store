
import { createBrowserRouter } from "react-router";

import AppLayoute from "../components/Layouts/AppLayoute";

import HomePage from "../Pages/Home/HomePage";
import AboutUS from "../Pages/AboutUs/AboutUS";
import ContactUS from "../Pages/ContactUs/ContactUS";
import Cart from "../Pages/Cart/Cart";
import Login from "../Pages/Login/Login";

import Products from "../Pages/Products/Products";
import Product from "../Pages/Products/Product";

import Blog from "../Pages/Blog/Blog";
import Article from "../Pages/Article/Article";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <AppLayoute />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "about-us",
          element: <AboutUS />,
        },
        {
          path: "contact-us",
          element: <ContactUS />,
        },
        {
          path: "cart",
          element: <Cart />,
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "products",
          element: <Products />,
        },
        {
          path: "product/:productID",
          element: <Product />,
        },
        {
          path: "blog",
          element: <Blog />,
        },
        {
          path: "blog/:articleID",
          element: <Article />,
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
);

export default router;
