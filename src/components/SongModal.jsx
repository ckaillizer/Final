import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import axios from "axios";

const SongModal = ({ show, handleClose, onSongSaved, editData, albumId, artistId }) => {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [genre, setGenre] = useState("");

  useEffect(() => {
    if (editData) {
      setTitle(editData.title || "");
      setDuration(editData.duration || "");
      setGenre(editData.genre || "");
    } else {
      setTitle("");
      setDuration("");
      setGenre("");
    }
  }, [editData]);

  useEffect(() => {
    if (!show) {
      setTitle("");
      setDuration("");
      setGenre("");
    }
  }, [show]);

  const handleSave = async () => {
    if (!title.trim() || !duration || !genre.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    if (!albumId || !artistId) {
      alert("Invalid Album or Artist selected.");
      return;
    }

    const payload = {
      title: title.trim(),
      duration: Number(duration),
      genre: genre.trim(),
      AlbumId: albumId,
      ArtistId: artistId,
    };

    try {
      if (editData) {
        // Update existing song
        await axios.put(`http://localhost:3005/api/song/${editData.id}`, payload);
        alert("Song updated successfully!");
      } else {
        // Add new song
        await axios.post("http://localhost:3005/api/song", payload); // <-- fixed route
        alert("Song added successfully!");
      }

      onSongSaved();
      handleClose();
    } catch (err) {
      console.error("Error saving song:", err.response?.data || err);
      alert("Failed to save song. Check console for details.");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{editData ? "Edit Song" : "Add Song"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="songTitle">
            <Form.Label>Song Title</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter song title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="songDuration">
            <Form.Label>Duration (seconds)</Form.Label>
            <Form.Control
              type="number"
              placeholder="e.g. 215"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="songGenre">
            <Form.Label>Genre</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter genre"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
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
          disabled={!title.trim() || !duration || !genre.trim()}
        >
          {editData ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SongModal;
