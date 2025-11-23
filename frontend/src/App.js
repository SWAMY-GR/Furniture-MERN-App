import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

/* Website Components */
import Home from "./componants/Home/Home";
import About from "./componants/About/About";
import Contact from "./componants/Contact/Contact";
import Shop from "./componants/Shop/Shop";
import Shopdetails from "./componants/Shop Details/Shopdetails";
import Blog from "./componants/Blog/Blog";
import BlogDetails from "./componants/BlogDetails/BlogDetails";
import Cart from "./componants/Cart/Cart";
import Check from "./componants/Checkout/Check";
import Fav from "./componants/Fav/Fav";
import Profile from "./componants/Profile/Profile";

import WebsiteLayout from "./layouts/WebsiteLayout";

/* Admin Components */
import AdminLogin from "./admin/pages/AdminLogin";
import AdminLayout from "./admin/layout/AdminLayout"; // NEW layout (Sidebar + content)
import DashboardHome from "./admin/pages/DashboardHome";
import Products from "./admin/pages/Products";
import Users from "./admin/pages/Users";
import Orders from "./admin/pages/Orders";
import Analytics from "./admin/pages/Analytics";
import AddProduct from "./admin/pages/AddProduct";

/* Loader */
import { useGetproductByNameQuery } from "./services/productApi";
import CircularProgress from "@mui/material/CircularProgress";
import { Box, Typography } from "@mui/material";
import Notifiction from "./componants/Global Section/Notifiction";

function App() {
  const { data, error, isLoading } = useGetproductByNameQuery();

  if (error) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography variant="h6">Data Not Found</Typography>
      </Box>
    );
  }

  if (isLoading) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress sx={{ color: "#CA7937", mb: "10px" }} />
        <Box sx={{ width: "150px" }}>
          <img
            style={{ width: "100%", height: "100%" }}
            src="../../../Imgs/Logo.png"
            alt="Furni Pro"
            loading="lazy"
          />
        </Box>
      </Box>
    );
  }

  return (
    <Router>
      <Routes>
        {/* ============================
            WEBSITE ROUTES
        ============================= */}
        <Route element={<WebsiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Shop/:cat?" element={<Shop />} />
          <Route path="/prodetails/:id" element={<Shopdetails />} />
          <Route path="/Blog" element={<Blog />} />
          <Route path="/Blogdetails/:id" element={<BlogDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/Checkout" element={<Check />} />
          <Route path="/fav" element={<Fav />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* ============================
            ADMIN ROUTES
        ============================= */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Admin Layout for all admin pages */}
        <Route path="/admin/dashboard" element={<AdminLayout />}>
          {/* Main dashboard landing page */}
          <Route index element={<DashboardHome />} />

          {/* Admin subpages */}
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="users" element={<Users />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="add-product" element={<AddProduct />} />
        </Route>
      </Routes>

      <Notifiction />
    </Router>
  );
}

export default App;
