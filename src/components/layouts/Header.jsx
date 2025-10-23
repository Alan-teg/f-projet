import React, { useState } from "react";
import { Search, ShoppingCart, User, X, ChevronDown, Menu } from "lucide-react";
import { Link } from 'react-router-dom';

const Header = () => {
  const [showBanner, setShowBanner] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header>
      {/* 🔹 Top Banner */}
      {showBanner && (
        <div className="relative px-4 py-2 text-white bg-black">
          <div className="text-xs text-center sm:text-sm">
            Sign up and get 20% off your first order.{" "}
            <button className="font-medium underline hover:no-underline" onClick={() => { /* open sign up */ }}>
              Sign Up Now
            </button>
          </div>
          <button
            onClick={() => setShowBanner(false)}
            className="absolute -translate-y-1/2 right-4 top-1/2 hover:opacity-70"
            aria-label="Close banner"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* 🔹 Main Header */}
      <div className="bg-white border-b">
        <div className="flex items-center justify-between w-full px-6 py-5 mx-auto max-w-7xl">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              SHOP.CO
            </h1>
          </div>

          {/* Navigation (centrée entre logo et recherche) */}
          <nav className="items-center hidden gap-10 text-sm font-medium text-gray-700 md:flex">
            <button className="flex items-center gap-1 transition hover:text-black">
              Shop <ChevronDown size={16} />
            </button>
            <Link to="/on-sale" className="transition hover:text-black">
            On Sale
            </Link>
            <button className="transition hover:text-black">New Arrivals</button>
            <button className="transition hover:text-black">Brands</button>
          </nav>

          {/* Search Bar (centrée visuellement) */}
          <div className="hidden w-full max-w-sm lg:block">
            <div className="flex items-center w-full px-4 py-2 bg-gray-100 rounded-full">
              <Search className="mr-2 text-gray-400" size={18} />
              <input
                type="search"
                placeholder="Search for products..."
                className="w-full text-sm text-gray-700 placeholder-gray-400 bg-transparent focus:outline-none"
              />
            </div>
          </div>

          {/* Icons Container */}
          <div className="flex items-center gap-4">
            {/* Icône du panier */}
            <Link
              to="/cart"
              className="relative hover:opacity-70"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={22} strokeWidth={1.5} />
            </Link>

            {/* User Icon */}
            <a
              href="#account"
              className="hover:opacity-70"
              aria-label="User account"
            >
              <User size={22} strokeWidth={1.5} />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden hover:opacity-70"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* 🔹 Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="bg-white border-t md:hidden">
            <ul className="flex flex-col p-4 space-y-3">
              <li>
                <button className="flex items-center w-full gap-1 text-sm text-left hover:opacity-70">
                  Shop
                  <ChevronDown size={16} />
                </button>
              </li>
              <li>
                  <button className="block text-sm hover:opacity-70">On Sale</button>
                </li>
                <li>
                  <button className="block text-sm hover:opacity-70">New Arrivals</button>
                </li>
                <li>
                  <button className="block text-sm hover:opacity-70">Brands</button>
                </li>
              <li className="pt-2">
                <div className="relative">
                  <Search
                    className="absolute text-gray-400 -translate-y-1/2 left-3 top-1/2"
                    size={20}
                  />
                  <input
                    type="search"
                    placeholder="Search for products..."
                    className="w-full py-2 pl-10 pr-4 text-sm bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-300"
                  />
                </div>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;