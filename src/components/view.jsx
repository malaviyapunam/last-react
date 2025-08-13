import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Card, Container, Button } from "react-bootstrap";

const ViewRoom = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Handle both possible structures: state.rooms (array) OR state.rooms.rooms (array)
  const rooms = useSelector((state) => {
    if (Array.isArray(state.rooms)) {
      return state.rooms;
    }
    if (state.rooms && Array.isArray(state.rooms.rooms)) {
      return state.rooms.rooms;
    }
    return [];
  });

  const room = rooms.find((r) => String(r.id) === String(id));

  if (!room) {
    return (
      <Container className="mt-4">
        <p className="text-danger">Room not found</p>
        <Button variant="secondary" onClick={() => navigate("/")}>
          Back
        </Button>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card className="shadow p-3">
        <Card.Img src={room.image} height="300px" alt={room.name} />
        <Card.Body>
          <Card.Title>{room.name}</Card.Title>
          <Card.Text>Type: {room.type}</Card.Text>
          <Card.Text>Price: ₹{room.price}</Card.Text>
          <Button variant="secondary" onClick={() => navigate("/")}>
            Back
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ViewRoom;
