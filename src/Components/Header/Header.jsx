import { useState, useEffect } from "react";
import logo from "../../assets/image/logo.png";
import { Link } from "react-router-dom";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import styles from "./Header.module.css";

function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDropDowned, setIsDropDowned] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.headerContainer}>
        <img className={styles.logo} src={logo} alt="Netflix" />

        <nav className={styles.nav}>
          <Link to="" className={styles.navLink}>
            Home
          </Link>
          <Link to="" className={styles.navLink}>
            TV Shows
          </Link>
          <Link to="" className={styles.navLink}>
            Movies
          </Link>
          <Link to="" className={styles.navLink}>
            New & Popular
          </Link>
          <Link to="" className={styles.navLink}>
            My List
          </Link>
          <Link to="" className={styles.navLink}>
            Browse by Language
          </Link>
        </nav>

        <div className={styles.rightSection}>
          <div className={styles.searchContainer}>
            <button
              type="button"
              className={styles.searchButton}
              aria-label="Toggle search"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search size={20} />
            </button>

            {isSearchOpen && (
              <input
                type="text"
                placeholder="Movie title"
                className={styles.searchInput}
                aria-label="Search movie title"
                autoFocus
              />
            )}
          </div>

          <button
            type="button"
            className={styles.iconButton}
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className={styles.notificationBadge}>4</span>
          </button>

          <div className={styles.profileContainer}>
            <button
              type="button"
              className={styles.profileButton}
              aria-label="Toggle profile menu"
              aria-expanded={isDropDowned}
              onClick={() => setIsDropDowned(!isDropDowned)}
            >
              <div className={styles.profileAvatar}>
                <User size={20} />
              </div>
              <ChevronDown size={20} />
            </button>

            {isDropDowned && (
              <div className={styles.profileMenu}>
                <Link to="#" className={styles.profileMenuItem}>
                  Account
                </Link>

                <Link to="#" className={styles.profileMenuItem}>
                  Help Center
                </Link>

                <hr className={styles.profileMenuDivider} />

                <button type="button" className={styles.profileMenuItem}>
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
