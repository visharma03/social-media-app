import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import "./editpage.css";
import Edit from "../../components/edit/Edit";

export default function Editpage() {

  return (
    <>
      <Topbar />
      <div className="homeContainer">
        <Sidebar />
        <Edit />
      </div>
    </>
  );
}
