import React, { useEffect, useState } from "react";
import Navigbar from "../components/Navigbar";
import Featured from "../components/Featured";
import Shows from "../components/Shows";
import axios from "axios";

function Home({ type }) {
  const [lists, setLists] = useState([]);
  const [genre, setGenre] = useState(null);

  useEffect(() => {
    const getRandomLists = async () => {
      try {
        console.log(type);
        const res = await axios.get(
          `lists${type ? "?type=" + type : ""}${
            genre ? "&genre=" + genre : ""
          }`,
          {
            headers: {
              token:
                "Bearer "+JSON.parse(localStorage.getItem("user")).accessToken,
            },
          }
        );
        setLists(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    getRandomLists();
  }, [type, genre]);

  return (
    <>
      <Navigbar />
      <Featured type={type} setGenre={setGenre} />
      {lists.map((list, i) => {
        return <Shows key={i} list={list} />;
      })}
    </>
  );
}

export default Home;
