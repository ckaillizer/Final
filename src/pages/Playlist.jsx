import React, {useEffect, useState} from 'react'
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import PlaylistTable from "../components/PlaylistTable";
import{Row, Col, Button} from 'react-bootstrap';
import axios from 'axios';

const Playlist = () => {

    const [playlistData, setPlaylistData] = useState([])
    //fetch data from the server
    useEffect(()=>{
        axios.get('https://localhost:3005/api/playlist').then((response)=>{
            console.log(response);
            setPlaylistData(response.data)
        })
},[]);
    return (
        <div className="mb-4 mx-5">
            <Breadcrumb>
      <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
      <Breadcrumb.Item active>Playlist</Breadcrumb.Item>
    </Breadcrumb>
    <div className= "mb-3 text-center">
        <h3>List of Playlist</h3>
    </div>
    {/* Add Playlist*/}
    <Row>
        <Col md={{span:4, offset:8}}>
        <div className="d-grid mb-3">
            <Button variant = "success"> Add Playlist </Button>
        </div>
        </Col>
    </Row>
    {/* Playlist Table */}
    <PlaylistTable playlistData={playlistData}/>
    </div>
    ) 
};

export default Playlist;