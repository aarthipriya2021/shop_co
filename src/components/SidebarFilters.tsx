"use client";

import React from "react";
import { Card, Form, Button, Accordion } from "react-bootstrap";
import { HiAdjustments } from "react-icons/hi";
import { IoChevronForward } from "react-icons/io5";

interface SidebarFiltersProps {
  className?: string;
}

export default function SidebarFilters({ className }: SidebarFiltersProps) {
  const colors = [
    "#28a745",
    "#dc3545",
    "#ffc107",
    "#fd7e14",
    "#17a2b8",
    "#007bff",
    "#6f42c1",
    "#e83e8c",
    "#6c757d",
    "#343a40",
  ];

  return (
    <div
      className={`sidebar-filter ${className || ""}`}
      style={{ width: "280px" }}
    >
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h6 className="mb-0 fw-bold">Filters</h6>
        <HiAdjustments size={20} className="text-muted" />
      </div>

      <Card className="border-0">
        <Card.Body className="px-0">
          {/* Categories Accordion */}
          <Accordion defaultActiveKey="0" flush>
            <Accordion.Item eventKey="0">
              <Accordion.Header>T-shirts & More</Accordion.Header>
              <Accordion.Body className="px-1">
                <div className="d-flex align-items-center justify-content-between py-1">
                  <span className="text-muted">T-shirts</span>
                  <IoChevronForward size={16} className="text-muted" />
                </div>
                <div className="d-flex align-items-center justify-content-between py-1">
                  <span className="text-muted">Shorts</span>
                  <IoChevronForward size={16} className="text-muted" />
                </div>
                <div className="d-flex align-items-center justify-content-between py-1">
                  <span className="text-muted">Shirts</span>
                  <IoChevronForward size={16} className="text-muted" />
                </div>
              </Accordion.Body>
            </Accordion.Item>

            {/* Price Accordion */}
            <Accordion.Item eventKey="1">
              <Accordion.Header>Price</Accordion.Header>
              <Accordion.Body>
                <Form.Range
                  min={40}
                  max={200}
                  defaultValue={120}
                  className="mb-2"
                />
                <div className="d-flex justify-content-between">
                  <small className="text-muted">$40</small>
                  <small className="text-muted">$200</small>
                </div>
              </Accordion.Body>
            </Accordion.Item>

            {/* Colors Accordion */}
            <Accordion.Item eventKey="2">
              <Accordion.Header>Colors</Accordion.Header>
              <Accordion.Body className="d-flex flex-wrap gap-2 px-1">
                {colors.map((color, index) => (
                  <div
                    key={index}
                    className="color-swatch"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      backgroundColor: color,
                      cursor: "pointer",
                      border: "2px solid transparent",
                    }}
                  />
                ))}
              </Accordion.Body>
            </Accordion.Item>

            {/* Size Accordion */}
            <Accordion.Item eventKey="3">
              <Accordion.Header>Size</Accordion.Header>
              <Accordion.Body>
                <div className="d-flex flex-wrap gap-2 mb-2">
                  <Button variant="outline-secondary" size="sm">
                    XX-Small
                  </Button>
                  <Button variant="outline-secondary" size="sm">
                    X-Small
                  </Button>
                  <Button variant="outline-secondary" size="sm">
                    Small
                  </Button>
                  <Button variant="outline-secondary" size="sm">
                    Medium
                  </Button>
                  <Button variant="dark" size="sm">
                    Large
                  </Button>
                  <Button variant="outline-secondary" size="sm">
                    X-Large
                  </Button>
                </div>
              </Accordion.Body>
            </Accordion.Item>

            {/* Dress Style Accordion */}
            <Accordion.Item eventKey="4">
              <Accordion.Header>Dress Style</Accordion.Header>
              <Accordion.Body>
                <div className="d-flex align-items-center justify-content-between py-2">
                  <span className="text-muted">Casual</span>
                  <IoChevronForward size={16} className="text-muted" />
                </div>
                <div className="d-flex align-items-center justify-content-between py-2">
                  <span className="text-muted">Formal</span>
                  <IoChevronForward size={16} className="text-muted" />
                </div>
                <div className="d-flex align-items-center justify-content-between py-2">
                  <span className="text-muted">Party</span>
                  <IoChevronForward size={16} className="text-muted" />
                </div>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>

          {/* Apply Filter Button */}
          <Button
            variant="dark"
            className="w-100 py-2 fw-bold rounded-pill mt-3"
            style={{ fontSize: "14px" }}
          >
            Apply Filter
          </Button>
        </Card.Body>
      </Card>

      <style jsx global>{`
        .sidebar-filter {
          background-color: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .color-swatch:hover {
          transform: scale(1.1);
          transition: transform 0.2s;
        }
      `}</style>
    </div>
  );
}
