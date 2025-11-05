import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import "./timelinepage.css";
import Timeline from "../../components/timeline/Timeline";
import Rightbar from "../../components/rightbar/Rightbar";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Timelinepage() {
  const { user } = useContext(AuthContext);

  return (
    <>
      <Topbar />
      <div className="homeContainer">
        <Sidebar />
        <Timeline />
        <Rightbar following="Following" mainuser={user} />
      </div>
    </>
  );
}
