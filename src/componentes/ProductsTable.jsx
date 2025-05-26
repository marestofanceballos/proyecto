import React from "react";
import { useState } from "react";
import { Table, Button, Pagination } from "react-bootstrap";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import InfoProduct from "./InfoProducts";

const ProductsTable = ({ products }) => {
  const [modalState, setModalState] = useState(
    {
      show: false,
      product: null
    }
  )

  const [currentPage, setCurrentPage] = React.useState(1);
  const productsPerPage = 5;

  if (!products || products.length === 0) {
    return <p className="text-muted">No hay productos para mostrar</p>;
  }

  // Calcular productos actuales
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(products.length / productsPerPage);

  // Cambiar página
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="table-responsive" style={{ overflowX: "auto" }}>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th className="text-center">Nombre</th>
            <th className="text-center">Precio</th>
            <th className="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {currentProducts.map((product, index) => (
            <tr key={index}>
              <td className="text-center">{product.titulo}</td>
              <td className="text-center">{product.precio}</td>
              <td className="text-center">
                <Button size="sm" variant="info" onClick={() => setModalState({
                  show: true,
                  product
                })}>
                  <FaEye />
                </Button>
                <Button size="sm" variant="danger" className="ms-2">
                  <MdDelete />
                </Button>
                <Button size="sm" variant="warning" className="ms-2">
                  <FaEdit />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <InfoProduct show={modalState.show} handleClose={() => setModalState({show:false, product:null})} title={modalState.product?.titulo} description={modalState.product?.descripcion} price={modalState.product?.precio} img={modalState.product?.img} />


      {/* Paginación */}
      <div className="d-flex justify-content-center mt-3">
        <Pagination>
          <Pagination.First
            onClick={() => paginate(1)}
            disabled={currentPage === 1}
          />
          <Pagination.Prev
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
          />

          {/* Mostrar números de página */}
          {[...Array(totalPages)].map((_, index) => (
            <Pagination.Item
              key={index + 1}
              active={index + 1 === currentPage}
              onClick={() => paginate(index + 1)}
            >
              {index + 1}
            </Pagination.Item>
          ))}

          <Pagination.Next
            onClick={() => paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
          />
          <Pagination.Last
            onClick={() => paginate(totalPages)}
            disabled={currentPage === totalPages}
          />
        </Pagination>
      </div>

      {/* Información de paginación */}
      <div className="text-center mt-2 fs-6 mb-4">
        Mostrando productos {indexOfFirstProduct + 1} a {Math.min(indexOfLastProduct, products.length)} de {products.length}
      </div>
    </div>
  );
};

export default ProductsTable;
