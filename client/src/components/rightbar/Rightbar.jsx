import "./rightbar.css";
import Users from "../users/Users";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { Add, Remove } from "@material-ui/icons";
import EditIcon from "@material-ui/icons/Edit";

export default function Rightbar({ user, mainuser, following, friend }) {
  const PF = process.env.REACT_APP_PUBLIC_FOLDER;
  const [friends, setFriends] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [users, setUsers] = useState([]);
  const { user: currentUser, dispatch } = useContext(AuthContext);

  useEffect(() => {
    const getFriends = async () => {
      try {
        const friendList = user
          ? await axios.get("/users/friends/" + user._id)
          : await axios.get("/users/friends/" + mainuser._id);
        setFriends(friendList.data);
      } catch (err) {
        console.log(err);
      }
    };
    const getFollowers = async () => {
      try {
        const followerList = user
          ? await axios.get("/users/followers/" + user._id)
          : await axios.get("/users/followers/" + mainuser._id);
        setFollowers(followerList.data);
      } catch (err) {
        console.log(err);
      }
    };
    getFollowers();
    getFriends();
  }, [user, mainuser]);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const UsersList = await axios.get("/users/all/");
        const a = UsersList.data;
        setUsers(a.filter((u) => u._id !== currentUser._id));
      } catch (err) {
        console.log(err);
      }
    };
    getUsers();
  }, [currentUser]);

  const handleClick = async () => {
    try {
      if (friend) {
        await axios.put(`/users/${user._id}/unfollow`, {
          userId: currentUser._id,
        });
        dispatch({ type: "UNFOLLOW", payload: user._id });
      } else {
        await axios.put(`/users/${user._id}/follow`, {
          userId: currentUser._id,
        });
        dispatch({ type: "FOLLOW", payload: user._id });
      }
    } catch (err) {}
  };

  const HomeRightbar = () => {
    return (
      <>
        {following ? (
          <>
            <h4 className="rightbarTitle">Following</h4>
            <ul className="rightbarFriendList">
              {friends.map((f) => (
                <Users key={f._id} friend={f} />
              ))}
            </ul>
          </>
        ) : (
          <>
            <h4 className="rightbarTitle">Users</h4>
            <ul className="rightbarFriendList">
              {users.map((u) => (
                <Users key={u._id} user={u} />
              ))}
            </ul>
          </>
        )}
      </>
    );
  };

  const ProfileRightbar = () => {
    return (
      <>
        {user.username !== currentUser.username ? (
          <button className="rightbarFollowButton" onClick={handleClick}>
            {friend ? "Unfollow" : "Follow"}
            {friend ? <Remove /> : <Add />}
          </button>
        ) : (
          <Link to="/edit" style={{ textDecoration: "none" }}>
            <button className="rightbarEditButton">
              <span>Edit Profile</span>
              <EditIcon className="editIcon" />
            </button>
          </Link>
        )}
        <h4 className="rightbarTitle">
          Followings : {user.followings?.length}
        </h4>
        <div className="rightbarFollowings">
          {friends.map((friend) => (
            <Link
              to={"/profile/" + friend.username}
              style={{ textDecoration: "none" }}
            >
              <div className="rightbarFollowing">
                <img
                  src={
                    friend.profilePicture
                      ? PF + friend.profilePicture
                      : PF + "person/noAvatar.png"
                  }
                  alt=""
                  className="rightbarFollowingImg"
                />
                <span className="rightbarFollowingName">{friend.username}</span>
              </div>
            </Link>
          ))}
        </div>
        <h4 className="rightbarTitle">Followers : {user.followers?.length}</h4>
        <div className="rightbarFollowings">
          {followers?.map((fr) => (
            <Link
              to={"/profile/" + fr.username}
              style={{ textDecoration: "none" }}
            >
              <div className="rightbarFollowing">
                <img
                  src={
                    fr.profilePicture
                      ? PF + fr.profilePicture
                      : PF + "person/noAvatar.png"
                  }
                  alt=""
                  className="rightbarFollowingImg"
                />
                <span className="rightbarFollowingName">{fr.username}</span>
              </div>
            </Link>
          ))}
        </div>
      </>
    );
  };
  return (
    <div className="rightbar">
      <div className="rightbarWrapper">
        {user ? <ProfileRightbar /> : <HomeRightbar />}
      </div>
    </div>
  );
}
