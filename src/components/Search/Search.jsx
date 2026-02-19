import React from "react";
import styles from "./Search.module.css";
import { ReactComponent as SearchIcon } from "../../assets/search-icon.svg";
import { useAutocomplete } from "@mui/base/useAutocomplete";
import { styled } from "@mui/system";
import { truncate } from "../../helpers/helpers";
import { useNavigate } from "react-router-dom";

const Listbox = styled("ul")({
  width: "100%",
  margin: 0,
  padding: 0,
  position: "absolute",
  borderRadius: "0px 0px 10px 10px",
  border: "1px solid var(--color-primary)",
  top: 55,
  maxHeight: "400px",
  zIndex: 10,
  overflowY: "auto",
  left: 0,
  right: 0,
  listStyle: "none",
  backgroundColor: "var(--color-black)",
});

function Search({ searchData, placeholder }) {
  const navigate = useNavigate();

  const {
    getRootProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
    value,
  } = useAutocomplete({
    id: "search-autocomplete",
    options: searchData || [],
    getOptionLabel: (option) => option.title,
    autoHighlight: true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value) return;
    navigate(`/album/${value.slug}`);
  };

  return (
    <div style={{ position: "relative" }}>
      <form
        {...getRootProps()}
        className={styles.wrapper}
        onSubmit={handleSubmit}
      >
        <input
          className={styles.search}
          placeholder={placeholder}
          required
          {...getInputProps()}
        />

        <button type="submit" className={styles.searchButton}>
          <SearchIcon />
        </button>
      </form>

      {groupedOptions.length > 0 && (
        <Listbox {...getListboxProps()}>
          {groupedOptions.map((option, index) => {
            const artists = option?.songs?.reduce((acc, curr) => {
              acc.push(...curr.artists);
              return acc;
            }, []);

            return (
              <li
                key={index}
                {...getOptionProps({ option, index })}
                className={styles.listElement}
              >
                <p className={styles.albumTitle}>{option.title}</p>
                <p className={styles.albumArtists}>
                  {truncate(artists?.join(", "), 40)}
                </p>
              </li>
            );
          })}
        </Listbox>
      )}
    </div>
  );
}

export default Search;
