import React, { useEffect, useState } from "react";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import { Row, Col, Button } from "react-bootstrap";
import axios from "axios";

import SongTable from "../components/SongTable";
import SongModal from "../components/SongModal";

const Song = () => {
  const [songData, setSongData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editSong, setEditSong] = useState(null);

  // Replace these with your actual selected album/artist IDs
  const [selectedAlbumId, setSelectedAlbumId] = useState(1);
  const [selectedArtistId, setSelectedArtistId] = useState(1);

  // Fetch songs from server
  const fetchSongs = async () => {
    try {
      const res = await axios.get("http://localhost:3005/api/song");
      setSongData(res.data);
    } catch (err) {
      console.error("Error fetching songs:", err);
      setSongData([]);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  // Open modal to edit
  const handleEdit = (song) => {
    setEditSong(song);
    setShowModal(true);
  };

  // Delete a song
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this song?")) return;
    try {
      await axios.delete(`http://localhost:3005/api/song/${id}`);
      alert("Song deleted successfully");
      fetchSongs();
    } catch (err) {
      console.error(err);
      alert("Failed to delete song.");
    }
  };

  // Close modal
  const handleModalClose = () => {
    setShowModal(false);
    setEditSong(null);
  };

  // Refresh after add/update
  const handleSongSaved = () => {
    fetchSongs();
    handleModalClose();
  };

  return (
    <div className="mb-4 mx-5">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Song</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-3 text-center">
        <h3>List of Songs</h3>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button
              variant="success"
              onClick={() => {
                setEditSong(null); // Clear edit data when adding new song
                setShowModal(true);
              }}
            >
              + Add Song
            </Button>
          </div>
        </Col>
      </Row>

      {/* Song Table */}
      <SongTable
        songData={songData}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Song Modal */}
      <SongModal
        show={showModal}
        handleClose={handleModalClose}
        onSongSaved={handleSongSaved}
        editData={editSong}
        albumId={selectedAlbumId}
        artistId={selectedArtistId}
      />
    </div>
  );
};

export default Song;
