import React from "react";
import Container from "@/components/atoms/Container";
import Logo from "@/components/atoms/Logo";
import NavLink from "@/components/molecules/NavLink";
import Button from "@/components/atoms/Button";
import Image from "next/image";

const Navbar = ({ isLoggedIn = false, user = null }) => {
  return (
    <nav className="py-6 sticky top-0 bg-white/80 backdrop-blur-md z-50">
      <Container className="flex items-center justify-between">
        <Logo />

        <div className="hidden md:flex items-center gap-10">
          <NavLink href="/" active>
            Home
          </NavLink>
          <NavLink href="/categories">Categories</NavLink>
          <NavLink href="/rewards">Rewards</NavLink>

          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 pr-4 border-r border-gray-100">
                <Image
                  src={user?.avatar || "/next.svg"}
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-[#29A867]"
                  alt="User"
                />
                <span className="text-sm font-medium text-[#0C0D36]">
                  Hi, {user?.name}
                </span>
              </div>
              <div className="relative cursor-pointer group">
                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 group-hover:bg-[#29A867]/10 transition-colors">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0C0D36"
                    strokeWidth="2">
                    <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" />
                    <path d="M3 6H21" />
                    <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" />
                  </svg>
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#29A867] text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">
                    3
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <>
              <NavLink href="/signup">Sign up</NavLink>
              <Button href="/signin">Sign In</Button>
            </>
          )}
        </div>

        {/* Mobile menu could go here */}
      </Container>
    </nav>
  );
};

export default Navbar;
