import React from "react";
import Card from "react-bootstrap/Card";
import { AiFillStar, AiOutlineStar, AiTwotoneStar } from "react-icons/ai";

interface ProductProps {
  title: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
}

const ProductCard: React.FC<ProductProps> = ({
  title,
  price,
  oldPrice,
  image,
  rating,
}) => {
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating))
        stars.push(<AiFillStar key={i} className="text-warning" />);
      else if (i - rating === 0.5)
        stars.push(<AiTwotoneStar key={i} className="text-warning" />);
      else stars.push(<AiOutlineStar key={i} className="text-secondary" />);
    }
    return stars;
  };

  return (
    <>
      <Card className="mb-4 border-0 ">
        {/* Image */}
        <img
          src={image}
          alt={title}
          style={{
            height: "220px",
            objectFit: "cover",
            width: "100%",
            borderRadius: "10px",
          }}
        />

        {/* Card content using plain div */}
        <div className="p-3">
          <h5 style={{ fontSize: "1rem" }}>{title}</h5>
          <div className="d-flex align-items-center mb-2">{renderStars()}</div>
          <div className="d-flex align-items-center">
            <span className="fw-bold">${price}</span>
            {oldPrice && (
              <span className="text-muted ms-2 text-decoration-line-through">
                ${oldPrice}
              </span>
            )}
          </div>
        </div>
      </Card>
    </>
  );
};

export default ProductCard;
