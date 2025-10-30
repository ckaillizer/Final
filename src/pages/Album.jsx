import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import AlbumTable from "../components/AlbumTable";
import AlbumModal from "../components/AlbumModal";

const Album = () => {
  const [albumData, setAlbumData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editAlbum, setEditAlbum] = useState(null);

  const navigate = useNavigate();

  // Fetch albums from API
  const fetchAlbum = async () => {
    try {
      const res = await axios.get("http://localhost:3005/api/album");
      setAlbumData(res.data);
    } catch (err) {
      console.error("Error fetching albums:", err);
      setAlbumData([]); // fallback empty
    }
  };

  useEffect(() => {
    fetchAlbum();
  }, []);

  // Refresh album list after add/update
  const handleAddOrUpdate = () => {
    fetchAlbum();
  };

  // Edit handler
  const handleEdit = (album) => {
    setEditAlbum(album);
    setShowModal(true);
  };

  // Delete handler
const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this album?")) return;
  try {
    await axios.delete(`http://localhost:3005/api/album/${id}`);
    alert("Album deleted successfully");
    fetchAlbum();
  } catch (err) {
    console.error(err);
    alert("Failed to delete album.");
  }
};

  // Close modal
  const handleModalClose = () => {
    setShowModal(false);
    setEditAlbum(null);
  };

  return (
    <div className="mb-4 mx-5">
      <Breadcrumb>
        <Breadcrumb.Item
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          Home
        </Breadcrumb.Item>
        <Breadcrumb.Item active>Album</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-3 text-center">
        <h3>List of Albums</h3>
      </div>

      <Row className="mb-3 text-center">
        <Col md={{ span: 4, offset: 8 }}>
          <Button
            variant="success"
            className="w-100"
            onClick={() => setShowModal(true)}
          >
            + Add Album
          </Button>
        </Col>
      </Row>

      {/* Album Table */}
      <AlbumTable
        albums={albumData}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Album Modal */}
      <AlbumModal
        show={showModal}
        handleClose={handleModalClose}
        onAlbumSaved={handleAddOrUpdate}
        editData={editAlbum}
      />
    </div>
  );
};

export default Album;
