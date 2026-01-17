import React from "react";
import Navbar from "@/components/organisms/Navbar";
import Container from "@/components/atoms/Container";
import Typography from "@/components/atoms/Typography";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="py-10 border-t border-gray-100">
      <Container className="text-center">
        <Typography variant="small" className="text-[#979797]">
          made 2025 - {currentYear} Copyright © CasaModa • All rights reserved •
          Made in Sumatera Barat
        </Typography>
      </Container>
    </footer>
  );
};

const MainLayout = ({ children, isLoggedIn = false, user = null }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar isLoggedIn={isLoggedIn} user={user} />
      <main className="grow">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
