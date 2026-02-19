import React, { useEffect, useState } from "react";
import axios from "axios";
import { Tabs, Tab } from "@mui/material";
import Section from "../Section/Section";

function Songs() {
  const [genres, setGenres] = useState([]);
  const [songs, setSongs] = useState([]);
  const [value, setValue] = useState(0);

  useEffect(() => {
    // ✅ FIXED
    axios
      .get("https://qtify-backend.labs.crio.do/genres")
      .then((res) => setGenres(res.data.data))
      .catch((err) => console.log(err));

    axios
      .get("https://qtify-backend.labs.crio.do/songs")
      .then((res) => setSongs(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleChange = (e, newValue) => {
    setValue(newValue);
  };

  // Filter songs
  const filteredSongs =
    value === 0
      ? songs
      : songs.filter(
          (song) => song.genre.key === genres[value - 1]?.key
        );

  return (
    <div>
      <h2>Songs</h2>

      <Tabs
        value={value}
        onChange={handleChange}
        textColor="inherit"
        indicatorColor="primary"
      >
        <Tab label="All" />

        {/* ✅ Now map works */}
        {genres.map((genre) => (
          <Tab key={genre.key} label={genre.label} />
        ))}
      </Tabs>

      <Section
        hideCollapse
        type="song"
        dataOverride={filteredSongs}
      />
    </div>
  );
}

export default Songs;
