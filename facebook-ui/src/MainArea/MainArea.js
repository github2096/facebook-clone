import React from "react";
import "./MainArea.css";
import {
  FaAngleDown,
  FaCommentAlt,
  FaFacebookMessenger,
  FaFontAwesome,
  FaGrin,
  FaMedrt,
  FaRegShareSquare,
  FaRegThumbsUp,
  FaSearch,
  FaUserFriends,
} from "react-icons/fa";
import { MdMoreHoriz, MdVideoCall } from "react-icons/md";
import { AiFillFileImage } from "react-icons/ai";

function MainArea() {
  return (
    <div className="Main">

      {/* LEFT SIDE */}
      <div className="Rside">

       <div className="Profile">
  <img src="/images/profilee.jpg" alt="dp" />
  <span>Aarav Mehta</span>
</div>
        <div className="Pro">
          <FaUserFriends color="blue" fontSize="2rem"/>
          <span>Friends</span>
        </div>

        <div className="Pro">
          <FaFontAwesome color="green" fontSize="2rem" />
          <span>Pages</span>
        </div>

        <div className="Pro">
          <FaMedrt color="blue" fontSize="2rem" />
          <span>COVID-19 </span>
        </div>

        <div className="Pro">
          <FaFacebookMessenger color="green" fontSize="2rem" />
          <span>Messenger</span>
        </div>

        <div className="Pro">
          <FaAngleDown color="black" fontSize="22px" />
          <span>See More</span>
        </div>
        <br></br>
        <div className="Profiles">
          <img src="/images/1.jpeg" alt="Logo" style={{height:"30px", padding:"1rem"}}/>
          React Developer
        </div>
          <div className="Profiles">
          <img src="/images/2.jpeg" alt="Logo" style={{height:"25px", padding:"1rem"}}/>
         MERN Stack
        </div>
          <div className="Profiles">
          <img src="/images/4.jpeg" alt="Logo" style={{height:"25px", padding:"1rem"}}/>
          Javascript
        </div>
         <div className="Profiles">
          <img src="/images/5.jpeg" alt="Logo" style={{height:"25px", padding:"1rem"}}/>
          Python Developer
        </div>
        <div className="Pross">
          <FaAngleDown color="black" fontSize="22px" />
          <span>See More</span>
       
        </div>

      </div>


      {/* MIDDLE */}
     <div className="MainArea">

  <div className="addStory">

  <div className="Story" style={{ backgroundImage: "url('/images/Travel.jpg')" }}>
    <span>Travel</span>
  </div>

  <div className="Story" style={{ backgroundImage: "url('/images/coffe.jpg')" }}>
    <span>Moments</span>
  </div>

  <div className="Story" style={{ backgroundImage: "url('/images/workspace.jpg')" }}>
    <span>Workspace</span>
  </div>

  <div className="Story" style={{ backgroundImage: "url('/images/city.jpg')" }}>
    <span>City</span>
  </div>

</div>
  {/* MESSAGE SECTION BELOW STORIES */}

  <div className="message">

    <div className="Post">
      <img src="/images/profilee.jpg" alt="dp" />
     <input placeholder="Search Connectify" />
    <h2 className="logo-text">Connectify</h2>
    </div>


    <div className="Call">
      <div className="ico">

        <div className="icone">
          <MdVideoCall fontSize="2rem" color="red"/>
          <div>Live Video</div>
        </div>

        <div className="icone">
          <AiFillFileImage fontSize="2rem" color="green"/>
          <div>Photos/Video</div>
        </div>

        <div className="icone">
          <FaGrin fontSize="2rem" color="orange"/>
          <div>Feeling/activity</div>
        </div>

      </div>
    </div>

  </div>
  <div className="Posted">
    <div className="poster">
      <div className="SimpliLearn">
        <img src="/images/SL.jpg" alt="SimpliLearn" style={{height:"50px", width:"50px",borderRadius:"50%"}}/>
        Connectify Official
        <div className="update">Updated his cover image</div>
      </div>
      <div className="edit"><MdMoreHoriz fontSize={"1.5rem"}/></div>
    </div>
    <div className="caption">
     Exploring new skills every day 🚀
      Consistency is the key to success!
    </div>
    <br></br>
    <div className="Facebook Image">
       <img src="/images/post.jpg" alt="SimpliLearn" style={{height:"auto", width:"100%"}}/>
    </div>
    <div className="Comment">
      <div className="Like">
        <FaRegThumbsUp color="grey"/>Like
      </div>
       <div className="Like">
        <FaCommentAlt color="grey"/>Comment
      </div>
       <div className="Like">
        <FaRegShareSquare color="grey"/>Share
      </div>
    </div>

  </div>

</div>

      {/* RIGHT */}
  <div className="Lside">

  <div className="Contact">
    <div className="Contacts">Contacts</div>

    <div className="Chaticon">
      <div className="icons">
        <MdVideoCall fontSize="1.8rem" />
      </div>
      <div className="icons">
        <FaSearch fontSize="1.6rem" />
      </div>
      <div className="icons">
        <MdMoreHoriz fontSize="1.6rem" />
      </div>
    </div>
  </div>


  <div className="Concise">

    <div className="Profilee">
      <img src="/images/profilee.jpg" alt="dp" />
      <span>Aarav Mehta</span>
    </div>

    <div className="Profilee">
      <img src="/images/user2.jpg" alt="dp" />
      <span>Riya Kapoor</span>
    </div>

    <div className="Profilee">
      <img src="/images/user3.jpg" alt="dp" />
      <span>Karan Verma</span>
    </div>

    <div className="Profilee">
      <img src="/images/user4.jpg" alt="dp" />
      <span>Neha Singh</span>
    </div>

    <div className="Profilee">
      <img src="/images/user5.jpg" alt="dp" />
      <span>Neha verma</span>
    </div>

  </div>

</div>
</div>
  );
  }
  

export default MainArea;