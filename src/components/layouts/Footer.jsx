import React from "react";

import visa from "../../assets/visa.svg";
import paypal from "../../assets/paypal.svg";
import mastercard from "../../assets/mastercard.svg";
import applepay from "../../assets/applepay.svg";
import gpay from "../../assets/gpay.svg";

export default function Footer() {
  return (
    <footer className="text-sm text-gray-700 bg-gray-50">
      {/* Newsletter Section */}
      <div className="px-6 py-12 text-white bg-black md:px-12">
        <div className="flex flex-col items-center justify-between gap-6 mx-auto max-w-7xl md:flex-row md:gap-12">
          <h2 className="text-3xl font-extrabold leading-tight text-center md:text-4xl md:text-left">
            STAY UP TO DATE ABOUT <br className="hidden md:block" />
            OUR LATEST OFFERS
          </h2>

          <div className="flex flex-col items-center w-full max-w-md gap-3 sm:flex-row md:w-auto">
            <div className="relative flex-1 w-full">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full py-3 pl-10 pr-4 text-black rounded-full focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="absolute text-gray-500 -translate-y-1/2 left-3 top-1/2"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                width={20}
                height={20}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>

            <button className="w-full px-6 py-3 font-medium text-black transition bg-white rounded-full sm:w-auto hover:bg-gray-100">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="px-6 py-12 mx-auto max-w-7xl md:px-12">
        <div className="grid grid-cols-2 gap-8 pb-10 border-b border-gray-200 sm:grid-cols-3 md:grid-cols-5 md:gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="mb-3 text-2xl font-bold">SHOP.CO</h3>
            <p className="mb-4 text-sm leading-relaxed text-gray-600">
              We have clothes that suit your style and which you’re proud to
              wear. From women to men.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 transition bg-gray-200 rounded-full hover:bg-black hover:text-white"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="#"
                className="p-2 transition bg-gray-200 rounded-full hover:bg-black hover:text-white"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                className="p-2 transition bg-gray-200 rounded-full hover:bg-black hover:text-white"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="#"
                className="p-2 transition bg-gray-200 rounded-full hover:bg-black hover:text-white"
              >
                <i className="fab fa-pinterest-p"></i>
              </a>
            </div>
          </div>

          {/* Columns */}
          <div>
            <h4 className="mb-3 font-semibold text-gray-800 uppercase">
              Company
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-black">About</a></li>
              <li><a href="#" className="hover:text-black">Features</a></li>
              <li><a href="#" className="hover:text-black">Works</a></li>
              <li><a href="#" className="hover:text-black">Career</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-gray-800 uppercase">Help</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-black">Customer Support</a></li>
              <li><a href="#" className="hover:text-black">Delivery Details</a></li>
              <li><a href="#" className="hover:text-black">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-black">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-gray-800 uppercase">FAQ</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-black">Account</a></li>
              <li><a href="#" className="hover:text-black">Manage Deliveries</a></li>
              <li><a href="#" className="hover:text-black">Orders</a></li>
              <li><a href="#" className="hover:text-black">Payments</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-gray-800 uppercase">
              Resources
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-black">Free eBooks</a></li>
              <li><a href="#" className="hover:text-black">Development Tutorial</a></li>
              <li><a href="#" className="hover:text-black">How To - Blog</a></li>
              <li><a href="#" className="hover:text-black">YouTube Playlist</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between mt-8 text-xs text-gray-500 md:flex-row">
          <p>Shop.co © 2000–2025, All Rights Reserved</p>
          <div className="flex gap-3 mt-4 md:mt-0">
            <img src={visa} alt="Visa" className="h-10" />
            <img src={paypal} alt="PayPal" className="h-10" />
            <img src={mastercard} alt="Mastercard" className="h-10" />
            <img src={applepay} alt="Apple Pay" className="h-10" />
            <img src={gpay} alt="Google Pay" className="h-10" />
          </div>
        </div>
      </div>
    </footer>
  );
}


//export default Footer;
































