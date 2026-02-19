import React from "react";
import styles from "./Card.module.css";
import Chip from "@mui/material/Chip";

function Card({ image, title, follows, likes, type }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={image} alt={title} />

        <Chip
          label={
            type === "song"
              ? `${likes} Likes`
              : `${follows} Follows`
          }
          size="small"
          className={styles.chip}
        />
      </div>

      <div className={styles.bottom}>
        <p>{title}</p>
      </div>
    </div>
  );
}


export default Card;
