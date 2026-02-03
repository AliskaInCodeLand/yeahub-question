import { Link } from "react-router-dom";
import type { NavItemType } from "../../config/menuConfig";
import styles from './NavLinkHeader.module.css'

type NavLinkHeaderType = {
  item: NavItemType
};

export const NavLinkHeader = ({ item }: NavLinkHeaderType) => {
  return (
    <Link key={item.id} to={item.href} className={styles.navLink}>
      <span>{item.label}</span>
    </Link>
  );
};