import React, { useEffect, useState } from "react";
import { Button, Col, Row, Breadcrumb } from "react-bootstrap";
import axios from "axios";
import ArtistTable from "../components/ArtistTable";
import ArtistModal from "../components/ArtistModal";

const Artist = () => {
  const [artistData, setArtistData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const fetchArtists = async () => {
    try {
      const res = await axios.get("http://localhost:3005/api/artist");
      setArtistData(res.data);
    } catch (err) {
      console.error("Error fetching artists:", err);
    }
  };

  useEffect(() => {
    fetchArtists();
  }, []);

  const handleAdd = () => {
    setEditData(null); // reset modal for new artist
    setShowModal(true);
  };

  const handleEdit = (artist) => {
    setEditData(artist);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this artist?")) return;
    try {
      await axios.delete(`http://localhost:3005/api/artist/${id}`);
      fetchArtists();
    } catch (err) {
      console.error("Error deleting artist:", err);
    }
  };

  return (
    <div className="mx-5 mb-4">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Artist</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-3 text-center">
        <h3>List of Artist</h3>
      </div>

      <Row className="mb-3 text-center">
        <Col md={{ span: 4, offset: 8 }}>
          <Button variant="success" className="w-100" onClick={handleAdd}>
            + Add Artist
          </Button>
        </Col>
      </Row>

      <ArtistTable data={artistData} onEdit={handleEdit} onDelete={handleDelete} />

      <ArtistModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        onArtistSaved={fetchArtists}
        editData={editData}
      />
    </div>
  );
};

export default Artist;
