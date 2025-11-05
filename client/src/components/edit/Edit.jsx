import "./edit.css";
import { PermMedia, Cancel } from "@material-ui/icons";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import Swal from "sweetalert2";

export default function Edit() {
  const { user } = useContext(AuthContext);
  const PF = process.env.REACT_APP_PUBLIC_FOLDER;
  const [file, setFile] = useState(null);

  const submitHandler = async (e) => {
    e.preventDefault();
    const editUser = {
      userId: user._id,
    };
    if (file) {
      const data = new FormData();
      const fileName = Date.now() + file.name;
      data.append("name", fileName);
      data.append("file", file);
      editUser.profilePicture = fileName;
      console.log(editUser);
      try {
        await axios.post("/upload", data);
      } catch (err) {}
    }
    try {
      const res = await axios.put("/users/", editUser);
      if (res.status === 200) {
        Swal.fire("Update!", "Profile Picture Updated!", "success");
      } else {
        Swal.fire("Opps!", "Something went wrong...", "error");
      }
    } catch (err) {}
  };

  return (
    <div className="edit">
      <div className="editWrapper">
        <div className="editTop">
          <img
            className="editProfileImg"
            src={
              user.profilePicture
                ? PF + user.profilePicture
                : PF + "person/noAvatar.png"
            }
            alt=""
          />
          <h4 className="editHeading">
            Editing {user.username}'s Profile Picture
          </h4>
        </div>
        <hr className="editHr" />
        {file && (
          <div className="editImgContainer">
            <img className="editImg" src={URL.createObjectURL(file)} alt="" />
            <Cancel className="editCancelImg" onClick={() => setFile(null)} />
          </div>
        )}
        <form className="editBottom" onSubmit={submitHandler}>
          <div className="editOptions">
            <label htmlFor="file" className="editOption">
              <PermMedia htmlColor="tomato" className="editIcon" />
              <span className="editOptionText">Choose Profile Photo</span>
              <input
                style={{ display: "none" }}
                type="file"
                id="file"
                accept=".png,.jpeg,.jpg"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </label>
          </div>
          <button className="editButton" type="submit">
            Edit
          </button>
        </form>
      </div>
    </div>
  );
}
