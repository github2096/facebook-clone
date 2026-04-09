import React, { useState, useEffect } from 'react';
import './HeaderArea.css';
import { AiFillHome, AiOutlineSearch, AiOutlineWallet } from 'react-icons/ai';
import { FaBell, FaFacebookMessenger, FaPlusCircle, FaRegFlag, FaUsers } from 'react-icons/fa';
import { MdOndemandVideo } from 'react-icons/md';
import MainArea from '../MainArea/MainArea';

function HeaderArea() {

  // 🔥 DARK MODE STATE
  const [darkMode, setDarkMode] = useState(false);

  // 🔥 SAVE IN LOCAL STORAGE
  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode === "true") {
      setDarkMode(true);
    }
  }, []);

  // 🔥 UPDATE LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return (
    <div className={darkMode ? "HomePage dark" : "HomePage"}>

      <div className="header">

        {/* LEFT */}
        <div className="first-header">
          <img src="/images/logo.png" alt="logo" className="logo" />

          <div className="Search">
            <AiOutlineSearch />
            <input placeholder="Search Facebook" />
          </div>
        </div>

        {/* MIDDLE */}
        <div className="middle-header">
          <div className="Icon active"><AiFillHome /></div>
          <div className="Icon"><FaRegFlag /></div>
          <div className="Icon"><MdOndemandVideo /></div>
          <div className="Icon"><FaUsers /></div>
          <div className="Icon"><AiOutlineWallet /></div>
        </div>

        {/* RIGHT */}
        <div className="third-header">

          <div className="pluse"><FaPlusCircle /></div>
          <div className="pluse"><FaFacebookMessenger /></div>

          <div className="pluse notification">
            <FaBell />
            <span className="badge">3</span>
          </div>

          {/* 🌙 DARK MODE BUTTON */}
          <div className="pluse" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </div>

          <img src="/images/1.jpeg" alt="dp" className="profile" />
        </div>

      </div>

      <MainArea />
    </div>
  );
}

export default HeaderArea;