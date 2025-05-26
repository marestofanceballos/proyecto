import React from "react";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import cards from "../assets/info-cards";
import { Link } from "react-router-dom";
import "../styles/card.css";



const GridExample = () => {
  

  return (
    <div className="grid-container">
      <Row xs={1} sm={2} md={3} lg={3} className="g-4">
        {cards.map((item, idx) => (
          <Col key={idx}>
            <Link to={item.URL}>
            <Card className="custom-card">
              <div className="card-img-overlay-wrapper" >
                <Card.Img variant="top" src={item.img} className="overlay-img" />
                <div className="card-img-overlay-content">
                  <h2 className="overlay-title">{item.title}</h2>
                  <p className="overlay-subtitle">{item.subtitle}</p>
                </div>
              </div>
            </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default GridExample;
