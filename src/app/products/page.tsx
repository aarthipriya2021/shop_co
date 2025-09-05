import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import SidebarFilters from "../../components/SidebarFilters";
import ProductCard from "../../components/ProductCard";

const ProductsPage: React.FC = () => {
  const products = [
    {
      id: 1,
      title: "Gradient Graphic T-shirt",
      price: 145,
      image: "/img_01.png",
      rating: 3.5,
    },
    {
      id: 2,
      title: "Polo with Tipping Details",
      price: 180,
      image: "/img_02.png",
      rating: 4.5,
    },
    {
      id: 3,
      title: "Black Striped T-shirt",
      price: 120,
      oldPrice: 160,
      image: "/img_03.png",
      rating: 3.5,
    },
    {
      id: 4,
      title: "Skinny Fit Jeans",
      price: 240,
      oldPrice: 260,
      image: "/img_04.png",
      rating: 3.5,
    },
    {
      id: 5,
      title: "Checkered Shirt",
      price: 180,
      image: "/img_05.png",
      rating: 4.5,
    },
    {
      id: 6,
      title: "Sleeve Striped T-shirt",
      price: 136,
      oldPrice: 160,
      image: "/img_06.png",
      rating: 3.5,
    },
    {
      id: 7,
      title: "Vertical Striped Shirt",
      price: 212,
      image: "/img_07.png",
      rating: 3.5,
    },
    {
      id: 8,
      title: "Courage Graphic T-shirt",
      price: 145,
      image: "/img_08.png",
      rating: 4.5,
    },
    {
      id: 9,
      title: "Loose Fit Bermuda Shorts",
      price: 80, // ✅ number
      oldPrice: 160,
      image: "/img_09.png",
      rating: 3.5,
    },
  ];

  return (
    <Container fluid className="mt-4">
      <Row>
        {/* Left Sidebar */}
        <Col xs={12} md={3}>
          <SidebarFilters />
        </Col>

        {/* Products Grid */}
        <Col xs={12} md={9}>
          <Row>
            <h2>Casual</h2>
            {products.map((p) => (
              <Col key={p.id} xs={12} sm={6} md={4}>
                <ProductCard {...p} />
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductsPage;
