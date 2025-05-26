import React from "react";
import { Table, Button, Pagination } from "react-bootstrap";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";


const UsersTable = ({ users }) => {
    const [currentPage, setCurrentPage] = React.useState(1);
    const usersPerPage=5;


  if (!users || users.length === 0) {
    return <p className="text-muted">No hay usuarios para mostrar</p>;
  }
  // Calcular usuarios actuales
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  // Cambiar página
  const paginate = (pageNumber) => setCurrentPage(pageNumber);


  return (
    <div className="table-responsive" style={{ overflowX: "auto" }}>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th className="text-center">Nombre</th>
            <th className="text-center">Email</th>
            <th className="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map((user, index) => (
            <tr key={index}>
              <td className="text-center">{user.name}</td>
              <td className="text-center">{user.email}</td>
              <td className="text-center">
                <Button size="sm" variant="danger">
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
    Mostrando usuarios {indexOfFirstUser + 1} a {Math.min(indexOfLastUser, users.length)} de {users.length}
  </div>
</div>
  );
};

export default UsersTable;
