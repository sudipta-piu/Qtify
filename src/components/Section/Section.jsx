import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Section.module.css";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";

function Section({
  title,
  api,
  hideCollapse = false,
  type = "album",
  dataOverride = null,
}) {
  const [data, setData] = useState([]);
  const [collapse, setCollapse] = useState(false);

  // Fetch data only if api is provided
  useEffect(() => {
    if (api) {
      axios
        .get(api)
        .then((res) => setData(res.data))
        .catch((err) => console.log(err));
    }
  }, [api]);

  // If dataOverride is passed (Songs section), use that
  const displayData = dataOverride || data;

  return (
    <div className={styles.section}>
      {/* Header */}
      {title && (
        <div className={styles.header}>
          <h2>{title}</h2>

          {!hideCollapse && (
            <button
              className={styles.collapseBtn}
              onClick={() => setCollapse(!collapse)}
            >
              {collapse ? "Show All" : "Collapse"}
            </button>
          )}
        </div>
      )}

      {/* Songs Section → Always Carousel */}
      {hideCollapse ? (
        <Carousel>
          {displayData.map((item) => (
            <Card
              key={item.id}
              image={item.image}
              title={item.title}
              follows={item.follows}
              likes={item.likes}
              type={type}
            />
          ))}
        </Carousel>
      ) : collapse ? (
        /* Album Collapse → Carousel */
        <Carousel>
          {displayData.map((item) => (
            <Card
              key={item.id}
              image={item.image}
              title={item.title}
              follows={item.follows}
              type={type}
            />
          ))}
        </Carousel>
      ) : (
        /* Album Default → Grid */
        <div className={styles.grid}>
          {displayData.map((item) => (
            <Card
              key={item.id}
              image={item.image}
              title={item.title}
              follows={item.follows}
              type={type}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Section;
