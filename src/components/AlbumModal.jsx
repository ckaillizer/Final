import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import axios from "axios";

const AlbumModal = ({ show, handleClose, onAlbumSaved, editData }) => {
  const [title, setTitle] = useState("");
  const [releaseYear, setReleaseYear] = useState("");

  
  useEffect(() => {
    if (editData) {
      setTitle(editData.title || "");
      setReleaseYear(editData.release_year || ""); 
    } else {
      setTitle("");
      setReleaseYear("");
    }
  }, [editData]);

  
  useEffect(() => {
    if (!show) {
      setTitle("");
      setReleaseYear("");
    }
  }, [show]);

  const handleSave = async () => {
  const trimmedTitle = title.trim();
  const year = parseInt(releaseYear, 10);

  if (!trimmedTitle || isNaN(year) || year <= 0) {
    alert("Please fill in a valid title and release year.");
    return;
  }

  const payload = {
    title: trimmedTitle,
    release_year: year,
  };

  try {
    if (editData) {
        await axios.put(`http://localhost:3005/api/album/${editData.id}`, payload);
        alert("Album updated successfully!");
      } else {
        await axios.post("http://localhost:3005/api/album", payload);
        alert("Album added successfully!");
      }

      onAlbumSaved();
      handleClose();
    } catch (err) {
      console.error("Error saving album:", err.response?.data || err);
      alert("Failed to save album.");
    }
  };


  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{editData ? "Edit Album" : "Add Album"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="albumTitle">
            <Form.Label>Album Title</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter album title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="releaseYear">
            <Form.Label>Release Year</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter release year"
              value={releaseYear}
              onChange={(e) => setReleaseYear(e.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSave}
          disabled={!title.trim() || !releaseYear}
        >
          {editData ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AlbumModal;
