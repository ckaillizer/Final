import React from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";

const SongTable = ({ songData, onEdit, onDelete }) => {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr className="text-center">
          <th>#</th>
          <th>Title</th>
          <th>Duration</th>
          <th>Genre</th>
    
        </tr>
      </thead>
      <tbody>
        {songData && songData.length > 0 ? (
          songData.map((song, index) => (
            <tr key={song.id || index}>
              <td>{index + 1}</td>
              <td>{song.title}</td>
              <td>{song.duration}</td>
              <td>{song.genre}</td>
              <td className="text-center">
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => onEdit(song)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onDelete(song.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5" className="text-center text-muted">
              No songs found
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default SongTable;
