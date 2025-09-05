"use client";
import React from "react";
import { Navbar, Nav, Form, Container, Breadcrumb } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import { IoChevronDown } from "react-icons/io5";
import "../styles/Navbar.css";

const AppNavbar = () => {
  return (
    <>
      {/* Navbar */}
      <Navbar expand="lg" className="border-bottom">
        <Container fluid>
          {/* Brand */}
          <Navbar.Brand href="#" className="fw-bold fs-3">
            SHOP.CO
          </Navbar.Brand>

          {/* Mobile Toggle Button */}
          <Navbar.Toggle aria-controls="main-navbar" />

          {/* Collapsible Content */}
          <Navbar.Collapse id="main-navbar">
            {/* Links */}
            <Nav className="me-auto ms-4">
              <Nav.Link href="#">
                Shop
                <IoChevronDown size={16} className="text-muted" />
              </Nav.Link>
              <Nav.Link href="#">On Sale</Nav.Link>
              <Nav.Link href="#">New Arrivals</Nav.Link>
              <Nav.Link href="#">Brands</Nav.Link>
            </Nav>

            {/* Search input */}
            <Form className="mx-4 position-relative flex-grow-1 my-2 my-lg-0">
              <input
                type="text"
                placeholder="Search for products..."
                className="form-control ps-5 rounded-pill w-100"
              />
              <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
            </Form>

            {/* Icons */}
            <div className="d-flex gap-3 fs-4 mt-2 mt-lg-0">
              <span role="button">🛒</span>
              <span role="button">👤</span>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      {/* Breadcrumb Section */}
      <Container fluid className="px-4 my-2">
        <Breadcrumb className="mb-0">
          <Breadcrumb.Item href="#" className="text-muted">
            Home
          </Breadcrumb.Item>
          <Breadcrumb.Item active className="fw-semibold">
            Casual
          </Breadcrumb.Item>
        </Breadcrumb>
      </Container>
    </>
  );
};

export default AppNavbar;
