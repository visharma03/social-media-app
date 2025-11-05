import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import "./users.css";
import Swal from "sweetalert2";

export default function Users({ user, friend, chatuser }) {
  const PF = process.env.REACT_APP_PUBLIC_FOLDER;
  const { user: currentUser } = useContext(AuthContext);

  const handleClick = async () => {
    const conversation = {
      senderId: currentUser._id,
      receiverId: chatuser._id,
    };

    try {
      const res = await axios.post("/conversations", conversation);
      console.log(res);
      if (res.status === 200) {
        window.location.reload();
        Swal.fire("Added!", "User added in Conversation!", "success");
      } else {
        Swal.fire("Opps!", "User already in Conversation...", "error");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      {user && (
        <Link
          to={"/profile/" + user.username}
          style={{ textDecoration: "none" }}
        >
          <li className="rightbarFriend">
            <div className="rightbarProfileImgContainer">
              <img
                className="rightbarProfileImg"
                src={
                  user.profilePicture
                    ? PF + user.profilePicture
                    : PF + "person/noAvatar.png"
                }
                alt=""
              />
            </div>
            <span className="rightbarUsername">{user.username}</span>
          </li>
        </Link>
      )}
      {friend && (
        <Link
          to={"/profile/" + friend.username}
          style={{ textDecoration: "none" }}
        >
          <li className="rightbarFriend">
            <div className="rightbarProfileImgContainer">
              <img
                className="rightbarProfileImg"
                src={
                  friend.profilePicture
                    ? PF + friend.profilePicture
                    : PF + "person/noAvatar.png"
                }
                alt=""
              />
            </div>
            <span className="rightbarUsername">{friend.username}</span>
          </li>
        </Link>
      )}
      {chatuser && (
        <li className="rightbarFriend" onClick={handleClick}>
          <div className="rightbarProfileImgContainer">
            <img
              className="rightbarProfileImg"
              src={
                chatuser.profilePicture
                  ? PF + chatuser.profilePicture
                  : PF + "person/noAvatar.png"
              }
              alt=""
            />
          </div>
          <span className="rightbarUsername">{chatuser.username}</span>
        </li>
      )}
    </>
  );
}
