import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRooms, deleteRoom } from "../redux/actions/roomActions";
import { Button, Card, Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const dispatch = useDispatch();
  const { rooms } = useSelector((state) => state.rooms); // ✅ fixed
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchRooms());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm("Delete this room?")) {
      dispatch(deleteRoom(id));
    }
  };

  return (
    <Container className="mt-4">
      <Row>
        {rooms.length === 0 ? (
          <p>No rooms added yet.</p>
        ) : (
          rooms.map((room) => (
            <Col md={4} className="mb-4" key={room.id}>
              <Card className="shadow">
                <Card.Img
                  variant="top"
                  src={room.imageUrl || room.image}
                  height="200px"
                />
                <Card.Body>
                  <Card.Title>{room.name}</Card.Title>
                  <Card.Text>Type: {room.type}</Card.Text>
                  <Card.Text>Price: ₹{room.price}</Card.Text>
                  <Button
                    variant="info"
                    className="me-2"
                    onClick={() => navigate(`/view/${room.id}`)}
                  >
                    View
                  </Button>
                  <Button
                    variant="warning"
                    className="me-2"
                    onClick={() => navigate(`/edit/${room.id}`)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => handleDelete(room.id)}
                  >
                    Delete
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
};

export default Home;
