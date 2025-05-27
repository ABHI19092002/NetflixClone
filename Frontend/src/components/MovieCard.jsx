import React, { useState, useEffect } from "react";
import Card from "react-bootstrap/Card";
import HoveringCard from "./HoveringCard";
import axios from "axios";

export default function MovieCard({ movieItem, index }) {
  const [liked, setLiked] = useState(false);

  const [hovered, setHovered] = useState(false);

  const [movie, setMovie] = useState({});

  useEffect(() => {
    const getMovie = async () => {
      try {
        const res = await axios.get("movies/" + movieItem, {
          headers: {
            token:
              "Bearer " + JSON.parse(localStorage.getItem("user")).accessToken,
          },
        });
        setMovie(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    getMovie();
  }, [movieItem]);

  return (
    <>
      <Card
        onMouseOver={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="movie-card"
      >
        <Card.Img
          className="movie-card-img"
          variant="top"
          src={movie.imgCard}
        />
        {hovered && (
          <HoveringCard
            key={index}
            movieHook={movie}
            setLiked={setLiked}
            liked={liked}
          />
        )}
      </Card>
    </>
  );
}
