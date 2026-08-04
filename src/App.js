import axios from 'axios';
import { useState, useEffect } from 'react';
import { Container, Table, Button, Alert, Spinner, Badge } from 'react-bootstrap';

function App() {

  const [empleados, setEmpleados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const obtenerEmpleados = async () => {
    try {
      setCargando(true);
      // ✅ CORREGIDO: Agregué /api/ a la URL
      const respuesta = await axios.get('http://localhost:8080/api/empleados');
      setEmpleados(respuesta.data);
      setError(null);
    } catch (err) {
      // ✅ Mejor mensaje de error
      setError(`Error al obtener los empleados: ${err.message}`);
      console.error('Error:', err);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    obtenerEmpleados();
  }, []);

  return (
    <Container className="py-5">
      <h1 className="text-center text-primary mb-4"> Control de Empleados </h1>

      <div className="d-flex justify-content-center mb-4">
        <Button variant="primary" onClick={obtenerEmpleados} disabled={cargando}>
          {cargando ? (
            <>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
                className="me-2"
              />
              Cargando...
            </>
          ) : (
            '🔄 Recargar'
          )}
        </Button>
      </div>

      {cargando && (
        <div className="text-center">
          <Spinner animation="border" variant="primary" className="me-2" />
          <span>Cargando empleados...</span>
        </div>
      )}

      {/* ✅ AGREGADO: Mostrar el error si existe */}
      {error && (
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
      )}

      {!cargando && !error && (
        <Table striped bordered hover responsive className="mt-3">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Email</th>
              <th>Salario</th>
              <th>Fecha Ingreso</th>
            </tr>
          </thead>
          <tbody>
            {empleados.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center text-muted py-4">
                  <h5>No hay empleados registrados</h5>
                  <p className="mb-0">Agrega algunos desde el backend o Postman</p>
                </td>
              </tr>
            ) : (
              empleados.map((empleado) => (
                <tr key={empleado.id}>
                  <td>{empleado.id}</td>
                  <td>{empleado.nombre}</td>
                  <td>{empleado.apellido}</td>
                  <td>
                    <a href={`mailto:${empleado.email}`} className="text-decoration-none">
                      {empleado.email}
                    </a>
                  </td>
                  <td>
                    <Badge bg="success" pill>
                      ${empleado.salario}
                    </Badge>
                  </td>
                  <td>{empleado.fechaIngreso}</td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default App;