import { IoPersonSharp } from "react-icons/io5";
import style from './Sidebar.module.css';
import { Link } from 'react-router-dom';
import { MdLogout } from "react-icons/md";




const Sidebar = ({ selectedtab, setSelectedTab }) => {


  return <div className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark sidebar" style={{ width: "280px", height: "100vh" }}>
    <Link to="/profile" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
      <svg className="bi pe-none me-2" width="40" height="32"><use xlinkHref="#bootstrap"></use></svg>
      <IoPersonSharp className={style.icon} />
      <span className="fs-4">Profile</span>
    </Link>
    <hr />
    <ul className="nav nav-pills flex-column mb-auto">
      <li className="nav-item" onClick={() => { setSelectedTab("My Properties") }}>
        <a href="#" className={`nav-link text-white  ${selectedtab === "My Properties" && 'active'}`} aria-current="page">
          <svg className="bi pe-none me-2" width="16" height="16"><use xlinkHref="#home"></use></svg>
          My Properties
        </a>
      </li>
      <li onClick={() => { setSelectedTab("Add Property") }}>
        <a href="#" className={`nav-link text-white  ${selectedtab === 'Add Property' ? 'active' : ''}`}>
          <svg className="bi pe-none me-2" width="16" height="16"><use xlinkHref="#speedometer2"></use></svg>
          Add Property
        </a>
      </li>
      <li onClick={() => { setSelectedTab("Appointment") }}>
        <a href="#" className={`nav-link text-white ${selectedtab === 'Appointment' ? 'active' : ''}`}>
          <svg className="bi pe-none me-2" width="16" height="16"><use xlinkHref="#table"></use></svg>
          Appointment
        </a>
      </li>
      <li onClick={() => { setSelectedTab("Feedback") }}>
        <a href="#" className={`nav-link text-white ${selectedtab === 'Feedback' && 'active'}`}>
          <svg className="bi pe-none me-2" width="16" height="16"><use xlinkHref="#grid"></use></svg>
          Feedback
        </a>
      </li>
    </ul>
    <hr />
    <div className="dropdown">
      <Link to='/' className="d-flex align-items-center text-white text-decoration-none">Log-out
      </Link>
    </div>
  </div>
}

export default Sidebar;