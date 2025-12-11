import React from 'react'
import "../App.css";
import {Link} from "react-router-dom";

export default function Landingpage() {
  return (
   <div className='landingPageContainer'>
    <nav>
      <div className='navHeader'>
        <h2> My Vedio conferencing call </h2>
      </div>
      <div className='navList'>
        <p>Join as Guest</p>
        <p>Register</p>
        <div role="button">
          <p>Login</p>
        </div>
       
      </div>
    </nav>
    <div className='landingMainContainer'>
     <div>
      <h2><span style={{color:"#FF9839"}}>Connect</span> with your loved ones</h2>
      <p>Cover a distance by My vedio call</p>
     <div role="button">
      <Link to={"/auth"}>Get Started</Link>
       </div>
     </div>
     <div>
      <img src="/mobile.png" alt="/"></img>
     </div>
    </div>
    </div>
  )
}
