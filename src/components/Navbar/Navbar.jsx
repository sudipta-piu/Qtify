import React from "react";
import { Link } from "react-router-dom";
import Button from "../Button/Button";
import Logo from "../Logo/Logo";
import Search from "../Search/Search";
import styles from "./Navbar.module.css";

function Navbar({ searchData }) {
  return (
    <nav className={styles.navbar}>
      <Link to="/">
        <Logo />
      </Link>

      <Search
        placeholder="Search a album of your choice"
        searchData={searchData}
      />

      <Button className={styles.feedbackButton}>
        Give Feedback
      </Button>

    </nav>
  );
}

export default Navbar;
