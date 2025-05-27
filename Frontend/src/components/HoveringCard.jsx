import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/authContext/AuthContext";
import axios from "axios";

export default function HoveringCard({ movieHook, setLiked, liked}){

    const {user} = useContext(AuthContext);

    const handleClick = async (id) => {
        try{
            if(!liked){
                setLiked(true);
                await axios.put("users/like", {
                  userId: user._id,
                  movieId: id,
                  headers: {
                    token:
                      "Bearer "+JSON.parse(localStorage.getItem("user")).accessToken,
                  },
                });
            }else{
                setLiked(false);
                await axios.put("users/unlike", {
                  userId: user._id,
                  movieId: id,
                  headers: {
                    token:
                      "Bearer " +
                      JSON.parse(localStorage.getItem("user")).accessToken,
                  },
                });
            }
            
        }catch(err){
            console.log(err);
        }
    }

    return (
           
        <div className="hovering-card py-1 px-2">
        <Link to={{ pathname: "/watch"}} state={movieHook} > 
        <i className="fa fa-2x fa-play-circle-o py-2" aria-hidden="true"></i>
        </Link>

        <i className="fa fa-2x fa-plus py-2 px-3" aria-hidden="true"></i>

        <button onClick={() => {handleClick(movieHook._id)}} className="heart-btn">{liked ? 
        <i style={{color:"red"}} className="fa fa-2x fa-heart-o" aria-hidden="true"></i> :
        <i className="fa fa-2x fa-heart-o" aria-hidden="true"></i>}
        </button>
        

        <span className="d-flex hovering-details">
            <p className="hover-p">{movieHook.match}% Match</p>
            <p className="px-3">1hr 25min</p>
            <p className="age-p">{movieHook.ageLimit}+</p>
            <p className="px-3">{movieHook.yearOfRelease}</p>
        </span>
        <p className="hovering-desc">
        {movieHook.desc}
        </p>

        <span className="d-flex justify-content-evenly">
        
            {movieHook.genre.map((genre, index)=>{
                return <p>{genre}</p>
            })}

        </span>
        </div>
             
    );
};