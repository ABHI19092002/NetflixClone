import React, { useState } from "react";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Navigbar(){

  const [IsScrolled, setIsScrolled] = useState(false);

  window.onscroll = () => {
    setIsScrolled(window.pageYOffset === 0 ? false : true);
    return () => (window.onscroll = null);
  }
  
    return (
      <>
        <Navbar style= { IsScrolled ? { background: "black" } : { background: "rgb(0,0,0,0.2)" } } collapseOnSelect expand="lg" variant="dark" fixed="top" >
          <Container fluid>
          <Navbar.Brand style={{ marginLeft: "50px" }} href="/"><img alt="logo" src="../assets/images/Netflix.png" /></Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
          <Nav style={{ marginLeft: "20px" }} className="me-auto">
            <Nav.Link style={{ fontSize: "15px", margin: "0 10px" }} href="#home">Homepage</Nav.Link>
            <Nav.Link style={{ fontSize: "15px", margin: "0 10px" }} href="/series">Series</Nav.Link>
            <Nav.Link style={{ fontSize: "15px", margin: "0 10px" }} href="/movies">Movies</Nav.Link>
            <Nav.Link style={{ fontSize: "15px", margin: "0 10px" }} href="#pricing">New & Popular</Nav.Link>
            <Nav.Link style={{ fontSize: "15px", margin: "0 10px" }} href="#pricing">MyList</Nav.Link>
            <span style={{color: "white", fontSize: "25px", marginLeft: "20px", paddingTop: "3px"}}>
            <i className="fa-solid fa-magnifying-glass"></i>
            </span>

            
          </Nav>
          <button className="mx-auto position-relative" style={{ backgroundColor: "transparent", border: "none" }}>
          <span style={{color: "white", fontSize: "25px", marginLeft: "20px", paddingTop: "3px"}}>
              <i className="fa-sharp fa-solid fa-bell"></i>
              {/* <span class="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle"></span>  */}
            </span>
          </button>
          <button className="avtr-btn mx-auto"><img className="avtr-img" alt="avatar" src="../assets/images/noAvatar.png" /></button>
          </Navbar.Collapse>
          </Container>
      </Navbar>
      </>
        
    );
}

export default Navigbar;