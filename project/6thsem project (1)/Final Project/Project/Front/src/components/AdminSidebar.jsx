import { IoPersonSharp } from "react-icons/io5";
import style from './Sidebar.module.css';
import { Link } from 'react-router-dom';




const AdminSidebar = ({ selectedtab, setSelectedTab }) => {


  return <div className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark sidebar" style={{ width: "280px" }}>
    <hr />
    <ul className="nav nav-pills flex-column mb-auto">
      <li className="nav-item" onClick={() => { setSelectedTab("View Properties") }}>
        <a href="#" className={`nav-link text-white  ${selectedtab === "View Properties" && 'active'}`} aria-current="page">
          <svg className="bi pe-none me-2" width="16" height="16"><use xlinkHref="#home"></use></svg>
          View Properties
        </a>
      </li>
      <li onClick={() => { setSelectedTab("View Owners") }}>
        <a href="#" className={`nav-link text-white  ${selectedtab === 'View Owners' ? 'active' : ''}`}>
          <svg className="bi pe-none me-2" width="16" height="16"><use xlinkHref="#speedometer2"></use></svg>
          View Owners
        </a>
      </li>
      <li onClick={() => { setSelectedTab("View Clients") }}>
        <a href="#" className={`nav-link text-white ${selectedtab === 'View Clients' ? 'active' : ''}`}>
          <svg className="bi pe-none me-2" width="16" height="16"><use xlinkHref="#table"></use></svg>
          View Clients
        </a>
      </li>
      <li onClick={() => { setSelectedTab("Suggestions") }}>
        <a href="#" className={`nav-link text-white ${selectedtab === 'Suggestions' && 'active'}`}>
          <svg className="bi pe-none me-2" width="16" height="16"><use xlinkHref="#grid"></use></svg>
          Suggestions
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

export default AdminSidebar;