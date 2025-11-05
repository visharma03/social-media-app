import "./sidebar.css";
import { RssFeed, Chat } from "@material-ui/icons";
import HomeIcon from "@material-ui/icons/Home";
import PersonIcon from "@material-ui/icons/Person";
import FormatIndentIncreaseIcon from "@material-ui/icons/FormatIndentIncrease";
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const { user } = useContext(AuthContext);

  const handleLogout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="sidebar">
      <div className="sidebarWrapper">
        <ul className="sidebarList">
          <Link to="/" className="linkStyle">
            <li className="sidebarListItem">
              <HomeIcon className="sidebarIcon" />
              <span className="sidebarListItemText">Home</span>
            </li>
          </Link>
          <Link to={`/profile/${user.username}`} className="linkStyle">
            <li className="sidebarListItem">
              <PersonIcon className="sidebarIcon" />
              <span className="sidebarListItemText">Profile</span>
            </li>
          </Link>
          <Link to="/timeline" className="linkStyle">
            <li className="sidebarListItem">
              <FormatIndentIncreaseIcon className="sidebarIcon" />
              <span className="sidebarListItemText">Timeline</span>
            </li>
          </Link>
          <Link to="/feed" className="linkStyle">
            <li className="sidebarListItem">
              <RssFeed className="sidebarIcon" />
              <span className="sidebarListItemText">Feed</span>
            </li>
          </Link>
          <Link to="/messenger" className="linkStyle">
            <li className="sidebarListItem">
              <Chat className="sidebarIcon" />
              <span className="sidebarListItemText">Chats</span>
            </li>
          </Link>
          <Link onClick={handleLogout} className="linkStyle">
            <li className="sidebarListItem">
              <ExitToAppIcon className="sidebarIcon" />
              <span className="sidebarListItemText">Logout</span>
            </li>
          </Link>
        </ul>
        <hr className="sidebarHr" />
      </div>
    </div>
  );
}
