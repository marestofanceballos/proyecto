import React from 'react';
import { Modal, Button } from 'react-bootstrap';



const InfoProduct = ({ show, handleClose, title, description, price, img }) => {
    return (
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>{title}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          {img && (
            <img 
              src={img} 
              alt={title} 
              className="img-fluid mb-3" 
              style={{ maxHeight: '300px' }}
            />
          )}
          <p className="text-muted fs-2">{description}</p>
          <h4 className="mt-3 fs-2">{price}</h4>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cerrar
          </Button>
        </Modal.Footer>
      </Modal>
    );
  };
  
  export default InfoProduct;