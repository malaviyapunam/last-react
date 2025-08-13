import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editRoom, fetchRooms } from "../redux/actions/roomActions";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Button, Card, Alert, Container, Row, Col } from "react-bootstrap";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase/config";

const EditRoom = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Make sure rooms is always an array
  const rooms = useSelector((state) => {
    if (Array.isArray(state.rooms)) return state.rooms;
    if (Array.isArray(state.rooms?.rooms)) return state.rooms.rooms;
    return [];
  });

  const room = rooms.find((r) => String(r.id) === String(id));

  const [name, setName] = useState("");
  const [type, setType] = useState("standard");
  const [price, setPrice] = useState("");
  const [capacity, setCapacity] = useState(1);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [amenities, setAmenities] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!room) {
      dispatch(fetchRooms());
    } else {
      setName(room.name || "");
      setType(room.type || "standard");
      setPrice(room.price || "");
      setCapacity(room.capacity || 1);
      setDescription(room.description || "");
      setImageUrl(room.imageUrl || "");
      setAmenities(room.amenities?.join(", ") || "");
    }
  }, [room, dispatch]);

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      let updatedImageUrl = imageUrl;

      if (image) {
        const storageRef = ref(storage, `rooms/${Date.now()}_${image.name}`);
        await uploadBytes(storageRef, image);
        updatedImageUrl = await getDownloadURL(storageRef);
      }

      const updatedRoom = {
        ...room,
        name,
        type,
        price: Number(price),
        capacity: Number(capacity),
        description,
        amenities: amenities
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        imageUrl: updatedImageUrl,
      };

      // Remove `await` if your actions are not returning promises
      dispatch(editRoom(updatedRoom));
      dispatch(fetchRooms());

      setSuccess(true);
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      setError(err.message || "Failed to update room");
    } finally {
      setLoading(false);
    }
  };

  if (!room) return <p>Room not found</p>;

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow">
            <Card.Body>
              <h2 className="text-center mb-4">Edit Room</h2>

              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">Room updated successfully!</Alert>}

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Room Name*</Form.Label>
                      <Form.Control
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Room Type*</Form.Label>
                      <Form.Select value={type} onChange={(e) => setType(e.target.value)} required>
                        <option value="standard">Standard</option>
                        <option value="deluxe">Deluxe</option>
                        <option value="suite">Suite</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Price per Night ($)*</Form.Label>
                      <Form.Control
                        type="number"
                        min="1"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Capacity*</Form.Label>
                      <Form.Control
                        type="number"
                        min="1"
                        value={capacity}
                        onChange={(e) => setCapacity(e.target.value)}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Description*</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Amenities (comma-separated)</Form.Label>
                  <Form.Control
                    type="text"
                    value={amenities}
                    onChange={(e) => setAmenities(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Room Image</Form.Label>
                  <Form.Control type="file" accept="image/*" onChange={handleImageChange} />
                  {imageUrl && !image && (
                    <img src={imageUrl} alt="Room" height="100px" className="mt-2" />
                  )}
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button variant="success" type="submit" disabled={loading}>
                    {loading ? "Updating..." : "Update Room"}
                  </Button>
                  <Button variant="outline-secondary" onClick={() => navigate("/")}>
                    Cancel
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default EditRoom;
