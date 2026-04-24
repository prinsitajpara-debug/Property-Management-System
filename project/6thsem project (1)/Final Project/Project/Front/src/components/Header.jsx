import style from './Header.module.css';
import { CgProfile } from "react-icons/cg";
import { MdOutlineLogout } from "react-icons/md";
import { Link } from 'react-router-dom';

const Header = ({ selectedTab, setSelectedTab }) => {
  return (
    <div className={style.body}>
      <nav>
        <Link to="/profile"><CgProfile className={style.icon} /></Link>
        <ul>
          <li className={selectedTab === "View Properties" ? style.active : null} onClick={() => { setSelectedTab("View Properties") }}>
            <a href='#'>View Properties</a>
          </li>
          <li className={selectedTab === "Search Properties" ? style.active : null} onClick={() => { setSelectedTab("Search Properties") }}>
            <a href='#'>Search Properties</a>
          </li>
          <li className={selectedTab === "Appointments" ? style.active : null} onClick={() => { setSelectedTab("Appointments") }}>
            <a href='#'>Appointments</a>
          </li>
          <li className={selectedTab === "Feedback" ? style.active : null} onClick={() => { setSelectedTab("Feedback") }}>
            <a href='#'>Feedback</a>
          </li>
        </ul>
        <Link to='/'><MdOutlineLogout className={style.icon} onClick={() => { setSelectedTab(null) }} /></Link>
      </nav>
    </div>
  )
};

export default Header;
