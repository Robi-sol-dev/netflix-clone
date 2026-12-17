import { useEffect, useState } from "react";
import styles from "./Header.module.css";

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    // Check the initial scroll position
    handleScroll();

    // Cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    "Home",
    "TV Shows",
    "Movies",
    "New & Popular",
    "My List",
    "Browse by Language",
  ];

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.leftSection}>
        <h1 className={styles.logo}>NETFLIX</h1>

        <nav className={styles.navigation}>
          <ul>
            {navLinks.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={styles.rightSection}>
        {/* Search */}
        <button className={styles.iconButton} aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 5 5" />
          </svg>
        </button>

        {/* Notifications */}
        <button className={styles.iconButton} aria-label="Notifications">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" />
            <path d="M10 21h4" />
          </svg>
          <span className={styles.notificationDot}></span>
        </button>

        {/* Profile */}
        <button className={styles.profileButton} aria-label="Profile">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="3" />
            <path d="M6 20v-2a6 6 0 0 1 12 0v2Z" />
          </svg>
        </button>

        {/* Dropdown arrow */}
        <button className={styles.dropdownButton} aria-label="Profile menu">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Header;
