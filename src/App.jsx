import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./components/pages/home-page/Home";
import AboutUs from "./components/pages/about-us-page/AboutUs";
import ContactUs from "./components/pages/contact-us-page/ContactUs";

let router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar />
        <Home />
      </>
    ),
  },
  {
    path: "/about",
    element: (
      <>
        <Navbar />
        <AboutUs />
      </>
    ),
  },
  {
    path: "/contact",
    element: (
      <>
        <Navbar />
        <ContactUs />
      </>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
