import { useContext, useEffect, useState } from "react";
import Post from "../post/Post";
import "./feed.css";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await axios.get("posts/feed/" + user._id);
      console.log(res.data);
      if (res.data.length > 0) {
        setPosts(
          res.data.sort((p1, p2) => {
            return new Date(p2.createdAt) - new Date(p1.createdAt);
          })
        );
      }
    };
    fetchPosts();
  }, [user._id]);

  return (
    <div className="feed">
      <div className="feedWrapper">
        {posts.map(
          (p) => p.userId !== user._id && <Post key={p._id} post={p} />
        )}
      </div>
    </div>
  );
}
