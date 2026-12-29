import React from 'react';
import { Route, Switch ,Redirect} from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import HostInfo from './pages/HostInfo/HostInfo';
import Blogs from './pages/Blogs/Blogs';
import Signup from './pages/Signup/Signup';
import Login from './pages/Login/Login';
import Home from "./pages/Home/Home"

import {useAuthContext} from "./hooks/useAuthContext"
import HostDetails from './pages/HostInfo/HostDetails';
import BlogDetails from './pages/Blogs/BlogDetails';
import CommunityBlogs from './pages/Blogs/CommunityBlogs';
import CommunityBlogsDetails from './pages/Blogs/CommunityBlogsDetails';
import DonarRegis from './pages/Home/Donar Registered/DonarRegis';
import DonarInfo from './pages/Home/Donar Registered/DonarInfo';
import Availability from './pages/Availability/Availability';
function App() {
  const {user,authIsReady} = useAuthContext();

  return (
    <>
      {authIsReady && (
      <div className="App">
        <Navbar />
        <div className="content">
          <Switch>
            
            <Route exact path="/">
              {user && <Home />}
              {!user && <Redirect to="/login"/>}
            </Route>
            
            <Route exact path="/hostdrives">
              {user && <HostInfo />}
              {!user && <Redirect to="/login"/>}
            </Route>

            <Route exact path="/donar-registered">
              {user && <DonarRegis />}
              {!user && <Redirect to="/login"/>}
            </Route>

            <Route exact path="/availability">
              {user && <Availability />}
              {!user && <Redirect to="/login"/>}
            </Route>

            <Route exact path="/donar-registered/:drid">
              {user && <DonarInfo />}
              {!user && <Redirect to="/login"/>}
            </Route>

            <Route  path="/hostdrives/:id">
              {user && <HostDetails />}
              {!user && <Redirect to="/login"/>}
            </Route>

            <Route path="/blogs">
              {user && <Blogs />}
              {!user && <Redirect to="/login"/>}
            </Route>

            <Route path="/blog/:bid">
              {user && <BlogDetails />}
              {!user && <Redirect to="/login"/>}
            </Route>

            <Route exact path="/community-blogs">
              {user && <CommunityBlogs />}
              {!user && <Redirect to="/login"/>}
            </Route>

            <Route exact path="/community-blogs/:cid">
              {user && <CommunityBlogsDetails />}
              {!user && <Redirect to="/login"/>}
            </Route>

            <Route path="/signup">
            {user && <Redirect to="/" />}
              {!user && <Signup/>}
            </Route>

            <Route path="/login">
              {user && <Redirect to="/" />}
              {!user && <Login/>}
              
            </Route>
          </Switch>
        </div>
      </div>
      )}
    </>
  );
}

export default App;
