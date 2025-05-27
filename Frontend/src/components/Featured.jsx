import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import axios from "axios";

function Featured({ type, setGenre }) {
  const [randomMovie, setRandomMovie] = useState({});

  useEffect(() => {
    const getRandomMovie = async () => {
      try {
        const res = await axios.get(`movies/random?type=${type}`, {
          headers: {
            token:
              "Bearer " + JSON.parse(localStorage.getItem("user")).accessToken,
          },
        });
        setRandomMovie(res.data[0]);
      } catch (err) {
        console.log(err);
      }
    };
    getRandomMovie();
  }, [type]);

  // matrix https://wallpaperaccess.com/full/3148387.jpg
  // matrix logo https://occ-0-1432-1433.1.nflxso.net/dnm/api/v6/LmEnxtiAuzezXBjYXPuDgfZ4zZQ/AAAABUZdeG1DrMstq-YKHZ-dA-cx2uQN_YbCYx7RABDk0y7F8ZK6nzgCz4bp5qJVgMizPbVpIvXrd4xMBQAuNe0xmuW2WjoeGMDn1cFO.webp?r=df1

  return (
    <div className="featured">
      <img alt="home-pic" src={randomMovie.imgMovie} />
      <div className="genre-dropdown position-absolute">
        <select onChange={(e) => setGenre(e.target.selectedOptions[0].text)}>
          <option>{type === "series" ? "Series Genre" : "Movie Genre"}</option>
          <option value="1">Comedy</option>
          <option value="2">Horror</option>
          <option value="3">Action</option>
        </select>
      </div>
      <div className="info position-absolute">
        <img loading="lazy" alt="img-logo" src={randomMovie.imgTitle} />

        <span className="desc">
          <p>{randomMovie.desc}</p>
        </span>
        <div className="play">
          <Button style={{ paddingRight: "20px" }} variant="light">
            <i
              style={{ paddingRight: "10px", paddingLeft: "12px" }}
              class="fa-solid fa-play"
            ></i>
            Play
          </Button>
          <Button
            style={{ marginLeft: "15px", paddingRight: "20px" }}
            variant="light"
          >
            <i
              style={{ paddingRight: "10px", paddingLeft: "12px" }}
              class="fa-solid fa-info"
            ></i>
            info
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Featured;
