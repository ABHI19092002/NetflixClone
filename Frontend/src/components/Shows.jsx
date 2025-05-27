import React from "react";
import Container from 'react-bootstrap/Container';
import Carousel from 'react-bootstrap/Carousel';
import MovieCard from "./MovieCard";


function Shows({ list }){

    return(
        <Container fluid>
        <div className="shows-section">
            <h5 className="movie-type-heading">{list.title}</h5>

            <Carousel className="netflix-carousel mt-3">
                    
                <Carousel.Item >
                <div className="d-flex carousel-cards">
                    {list.content.map((movieItem, i) => {
                        
                        return i<=6 ? <MovieCard key={i} movieItem={movieItem} index={i}/> : null
                    })}              
                </div>   
                </Carousel.Item>

                <Carousel.Item >
                <div className="d-flex carousel-cards">
                    {list.content.map((movieItem, i) => {      
                        return i>=6 ?<MovieCard key={i} movieItem={movieItem} index={i} /> : null
                    })}              
                </div>   
                </Carousel.Item>
            </Carousel>
        </div>
        </Container>
    );
}

export default Shows;