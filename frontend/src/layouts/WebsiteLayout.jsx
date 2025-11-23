import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../componants/Header/Header";
import Footer from "../componants/Footer/Footer";

const WebsiteLayout = () => {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default WebsiteLayout;
