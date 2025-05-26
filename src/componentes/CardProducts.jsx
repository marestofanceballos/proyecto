import React from 'react';
import Card from 'react-bootstrap/Card';
import '../styles/cardProducts.css';

const CardProducts = ({idx,img,titulo,descripcion,precio}) => {
  return (
          <div key={idx} className='productos-col'>
            <Card className='productos-card'>
              <Card.Img variant="top" src={img} className='productos-img' />
              <Card.Body className='productos-body'>
                <Card.Title className='productos-title'>{titulo}</Card.Title>
                <Card.Text className='productos-desc'>{descripcion}</Card.Text>
                <Card.Text className='productos-price'>{precio}</Card.Text>
              </Card.Body>
            </Card>
          </div>
  );
}

export default CardProducts;
