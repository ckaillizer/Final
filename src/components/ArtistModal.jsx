import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import axios from "axios";

const ArtistModal = ({ show, handleClose, onArtistSaved, editData }) => {
  const [name, setName] = useState("");

  useEffect(() => {
    setName(editData?.name || "");
  }, [editData]);

  useEffect(() => {
    if (!show) setName("");
  }, [show]);

  const handleSave = async () => {
    if (!name.trim()) {
      alert("Please enter artist name.");
      return;
    }

    try {
      if (editData) {
        await axios.put(`http://localhost:3005/api/artist/${editData.id}`, { name: name.trim() });
        alert("Artist updated successfully!");
      } else {
        await axios.post("http://localhost:3005/api/artist/new", { name: name.trim() });
        alert("Artist added successfully!");
      }
      onArtistSaved();
      handleClose();
    } catch (err) {
      console.error("Error saving artist:", err.response?.data || err);
      alert("Failed to save artist. Check console for details.");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{editData ? "Edit Artist" : "Add Artist"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group controlId="artistName">
            <Form.Label>Artist Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter artist name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave} disabled={!name.trim()}>
          {editData ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ArtistModal;
