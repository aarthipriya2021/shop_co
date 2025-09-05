"use client";

import React from "react";
import { Form, Button, InputGroup } from "react-bootstrap";
import { FiMail } from "react-icons/fi";
import { FaTwitter, FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";
import {
  FaCcVisa,
  FaCcApplePay,
  FaCcPaypal,
  FaGooglePay,
} from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <>
      {/* Newsletter Section */}
      <div
        className="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-2 mb-5"
        style={{
          backgroundColor: "#000",
          color: "#fff",
          padding: "4rem",
          borderRadius: "20px",
        }}
      >
        <div className="mb-3 mb-md-0">
          <h1 className="fw-bold">
            STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS
          </h1>
        </div>

        <div
          className="d-flex flex-column gap-2 w-100"
          style={{ maxWidth: "400px" }}
        >
          <InputGroup>
            <Form.Control
              type="email"
              placeholder="Enter your email address"
              style={{
                border: "1px solid #fff",
                backgroundColor: "#fff",
                color: "#000",
                borderRadius: "50px",
              }}
            />
          </InputGroup>
          <Button
            variant="light"
            className=""
            style={{ width: "100%", borderRadius: "50px" }}
          >
            Subscribe to Newsletter
          </Button>
        </div>
      </div>

      <footer
        style={{ backgroundColor: "#000", color: "#fff", padding: "40px 20px" }}
      >
        {/* Links Section */}
        <div className="container">
          <div className="row">
            {/* SHOP.CO */}
            <div className="col-12 col-md-3 mb-4">
              <h6 className="fw-bold fs-3">SHOP.CO</h6>
              <p>
                We have clothes that suits your style and which you’re proud to
                wear. From women to men.
              </p>
              {/* Social Media Icons */}
              <div className="d-flex gap-2 mt-2">
                <a href="#" className="social-icon">
                  <FaTwitter />
                </a>
                <a href="#" className="social-icon">
                  <FaFacebookF />
                </a>
                <a href="#" className="social-icon">
                  <FaInstagram />
                </a>
                <a href="#" className="social-icon">
                  <FaGithub />
                </a>
              </div>
            </div>

            {/* Company */}
            <div className="col-6 col-md-2 mb-4">
              <h6 className="fw-bold">Company</h6>
              <ul className="list-unstyled">
                <li>About</li>
                <li>Features</li>
                <li>Works</li>
                <li>Career</li>
              </ul>
            </div>

            {/* Help */}
            <div className="col-6 col-md-2 mb-4">
              <h6 className="fw-bold">Help</h6>
              <ul className="list-unstyled">
                <li>Customer Support</li>
                <li>Delivery Details</li>
                <li>Terms & Conditions</li>
                <li>Privacy Policy</li>
              </ul>
            </div>

            {/* Account */}
            <div className="col-6 col-md-2 mb-4">
              <h6 className="fw-bold">Account</h6>
              <ul className="list-unstyled">
                <li>Manage Deliveries</li>
                <li>Orders</li>
                <li>Payments</li>
              </ul>
            </div>

            {/* Resources */}
            <div className="col-6 col-md-2 mb-4">
              <h6 className="fw-bold">Resources</h6>
              <ul className="list-unstyled">
                <li>Free eBooks</li>
                <li>Development Tutorial</li>
                <li>How to - Blog</li>
                <li>Youtube Playlist</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="d-flex justify-content-between align-items-center mt-4 pt-4 border-top border-secondary">
          {/* Left side */}
          <small>Shop.co © 2000-2025, All Rights Reserved</small>

          {/* Right side: payment icons */}
          <div className="d-flex gap-3">
            <FaCcVisa size={28} color="#1a1f71" />
            <FaCcApplePay size={28} color="#000" />
            <FaGooglePay size={28} color="#4285F4" />
            <FaCcPaypal size={28} color="#003087" />
          </div>
        </div>

        <style jsx>{`
          h6 {
            color: #fff;
            margin-bottom: 1rem;
          }
          li {
            color: #ccc;
            margin-bottom: 0.5rem;
            cursor: pointer;
            font-size: 0.875rem;
          }
          li:hover {
            color: #fff;
          }
          p {
            color: #ccc;
            font-size: 0.875rem;
          }
          .social-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background-color: #fff;
            color: #000;
            font-size: 16px;
            text-decoration: none;
            transition: transform 0.2s;
          }
          .social-icon:hover {
            transform: scale(1.1);
          }
        `}</style>
      </footer>
    </>
  );
};

export default Footer;
