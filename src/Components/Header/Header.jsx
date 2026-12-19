import react, { useState, useEffect } from "react";
import logo from "../../assets/image/logo.png";
import { Link } from "react-router-dom";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import styles from "./Header.module.css";
import SlideShow from "../DisplayRow/DisplayRow.jsx";

function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDropDowned, setisDropDowned] = useState(false);

  const [IsScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`${styles.header} ${IsScrolled ? styles.scrolled : ""}`}>
      <div className={styles.headerContainer}>
        <img className={styles.logo} src={logo} alt="" />

        <nav className={styles.nav}>
          <Link to="" className={styles.navLink}>
            Home
          </Link>
          <Link to="" className={styles.navLink}>
            Tv shows
          </Link>
          <Link to="" className={styles.navLink}>
            Movies
          </Link>
          <Link to="" className={styles.navLink}>
            New & PopulLinkr
          </Link>
          <Link to="" className={styles.navLink}>
            My List
          </Link>
          <Link to="" className={styles.navLink}>
            Browse by Language
          </Link>
        </nav>

        {/* right side section */}

        <div className={styles.rightSection}>
          {/* Search */}

          <div className={styles.searchContainer}>
            <button
              className={styles.searchButton}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search size={20} />
              {isSearchOpen && (
                <input
                  type="text"
                  placeholder="Movie title"
                  className={styles.searchInput}
                />
              )}
            </button>
          </div>

          {/* Notification */}
          <button className={styles.iconButton}>
            <Bell size={20} />
            <span className={styles.notificationBadge}>4</span>
          </button>

          {/* User profile */}
          <div className={styles.profileContainer}>
            <button
              className={styles.profileButton}
              onClick={() => {
                setisDropDowned(!isDropDowned);
              }}
            >
              <div className={styles.profileAvatar}>
                <User size={20} />
              </div>
              <ChevronDown size={20} />
            </button>
            {isDropDowned && (
              <div className={styles.ProfileMenu}>
                <Link className={styles.ProfileMenuItem}>Account</Link>
                <Link className={styles.ProfileMenuItem}>help center</Link>
                <hr className={styles.profileMenuDivider} />
                <button className={styles.ProfileMenuItem}>Sign out</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
