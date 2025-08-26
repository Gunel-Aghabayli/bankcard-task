import React from "react";

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="row header-row">
          <div className="logo">
            <a href="">
              <img src="/public/orange.webp" alt="" />
            </a>
          </div>
          <div className="navBar">
            <ul className="navList">
              <a href="">
                <li className="listItem">Service network</li>
              </a>
              <a href="">
                <li className="listItem">About bank</li>
              </a>
              <a href="">
                <li className="listItem">Sustainability</li>
              </a>
              <a href="">
                <li className="listItem">Cashback</li>
              </a>
              <a href="">
                <li className="listItem">Tariffs</li>
              </a>
              <a href="">
                <li className="listItem">Human Resources</li>
              </a>
              <a href="">
                <li className="listItem">Contact us</li>
              </a>
              <a href="">
                <li className="listItem">F.A.Q</li>
              </a>
            </ul>
          </div>
          <div className="header-right">
            <div className="account-switch">
              <button className="active">Private</button>
              <button>Corporate</button>
            </div>
            <div className="theme-toggle">
              <img src="/src/assets/images/moon.svg" alt="" />
            </div>
            <div className="langs">
              <button className="active">ENG</button>
              <button>RUS</button>
            </div>
            <div className="search-icon">
              <i class="fa-solid fa-magnifying-glass"></i>
            </div>
          </div>
        </div>
        <div className="header-menu">
          <ul>
            <li>Cards</li>
            <li>Loans</li>
            <li>Savings</li>
            <li>Money transfers</li>
            <li>Online services</li>
            <li>Other services</li>
            <li>Campaigns</li>
          </ul>
          <div className="phone">
            <i class="fa-solid fa-phone"></i>
            <a href="tel:117">117</a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
