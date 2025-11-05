import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import Profile from "./pages/profile/Profile";
import Register from "./pages/register/Register";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
} from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Messenger from "./pages/messenger/Messenger";
import Timelinepage from "./pages/timelinepage/Timelinepage";
import Feedpage from "./pages/feedpage/Feedpage";
import Editpage from "./pages/editpage/Editpage";

function App() {
  const { user } = useContext(AuthContext);
  return (
    <Router>
      <Switch>
        <Route exact path="/">
          {user ? <Home /> : <Login />}
        </Route>
        <Route path="/login">{user ? <Redirect to="/" /> : <Login />}</Route>
        <Route path="/register">
          {user ? <Redirect to="/" /> : <Register />}
        </Route>
        <Route path="/messenger">
          {!user ? <Redirect to="/" /> : <Messenger />}
        </Route>
        <Route path="/profile/:username">
          {!user ? <Redirect to="/" /> : <Profile />}
        </Route>
        <Route path="/timeline">
          {!user ? <Redirect to="/" /> : <Timelinepage />}
        </Route>
        <Route path="/feed">{!user ? <Redirect to="/" /> : <Feedpage />}</Route>
        <Route path="/edit">{!user ? <Redirect to="/" /> : <Editpage />}</Route>
      </Switch>
    </Router>
  );
}

export default App;
