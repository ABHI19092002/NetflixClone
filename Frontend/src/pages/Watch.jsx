import React from "react";
import { useLocation, Link } from "react-router-dom";

function Watch() {

  const location = useLocation();

  return (
      <div className="movie-div">
      <Link to="/">
      <h4><i class="fa-solid fa-arrow-left"></i> Home</h4>
      </Link>
        <video
          className="movie"
          autoPlay={true}
          controls
          src={location.state.vedio}
        />
      </div>
  );
}

export default Watch;
