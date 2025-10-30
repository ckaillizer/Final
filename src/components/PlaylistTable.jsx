import React from "react";
import Table from 'react-bootstrap/Table';


const PlaylistTable = ({playlistData}) => {
  return (
    <Table striped bordered hover>
        <thead>
            <tr>
                <th>#</th>
                <th>Name</th>
                <th>Description</th>
                <th>Created At</th>
            </tr>
        </thead>
        <tbody>
            {playlistData.map((playlist, key)=>{
                return (
                    <tr key ={key}>
                <td>{playlist.id}</td>   
                <td>{playlist.Name}</td> 
                <td>{playlist.Description}</td> 
                <td>{playlist.Created_At}</td> 
                <td>{}</td>       
                    </tr>
                )
            })}
        </tbody>
    </Table>
  );
};

export default PlaylistTable;
