import React from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";

const AlbumTable = ({ albums, onEdit, onDelete }) => {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr className="text-center">
          <th>#</th>
          <th>Title</th>
          <th>Release Year</th>
        </tr>
      </thead>
      <tbody>
        {albums && albums.length > 0 ? (
          albums.map((album, index) => (
            <tr key={album.id || index}>
              <td>{index + 1}</td>
              <td>{album.title}</td>
              <td>{album.release_year}</td>
              <td className="text-center">
                 <Button variant="warning" size="sm" className="me-2" onClick={() => onEdit(album)}>
                  Edit
                </Button>
                <Button variant="danger" size="sm" onClick={() => onDelete(album.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4" className="text-center text-muted">
              No albums found
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default AlbumTable;
