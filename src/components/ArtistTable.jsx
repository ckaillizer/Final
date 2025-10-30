import React from "react";
import { Table, Button } from "react-bootstrap";

const ArtistTable = ({ data, onEdit, onDelete }) => {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr className="text-center">
          <th>#</th>
          <th>Name</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.length ? (
          data.map((artist, index) => (
            <tr key={artist.id}>
              <td>{index + 1}</td>
              <td>{artist.name}</td>
              <td className="text-center">
                <Button size="sm" variant="warning" onClick={() => onEdit(artist)}>
                  Edit
                </Button>{" "}
                <Button size="sm" variant="danger" onClick={() => onDelete(artist.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="3" className="text-center text-muted">
              No artists found
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default ArtistTable;
