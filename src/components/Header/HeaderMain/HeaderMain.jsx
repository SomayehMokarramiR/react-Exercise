import "./HeaderMain.css";
function HeaderMain() {
  return (
    <>
      <header className="header-main">
        <div className="container">
          <div className="header-main__wrapper">
            <div className="header-main__rigth">
              <div className="header-main__logoBox">
                <img
                  src="/src/assets/images/logo-white-2.png"
                  alt=""
                  className="header-main__logo"
                />
              </div>
              <nav className="header-main__nav">
                <a href="" className="header-main__navLink">
                  صفحه اصلی
                </a>
                <a href="" className="header-main__navLink">
                  صفحات
                </a>
                <a href="" className="header-main__navLink">
                  فروشگاه
                </a>
                <a href="" className="header-main__navLink">
                  بلاگ
                </a>
                <a href="" className="header-main__navLink">
                  تماس با ما
                </a>
              </nav>
            </div>
            <div className="header-main__left ">
              <div className="header-main__buyBtn">
                <svg
                  data-slot="icon"
                  aria-hidden="true"
                  fill="none"
                  // stroke-width="1.5"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  className="header-main__buySvg"
                >
                  <path
                    d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                    // stroke-linecap="round"
                    // stroke-linejoin="round"
                  ></path>
                </svg>
                <button>الان بخرید</button>
              </div>
              <div className="header-main__Btns">
                <button className="header-main__searchBtn">
                  <svg
                    data-slot="icon"
                    aria-hidden="true"
                    fill="none"
                    // stroke-width="1.5"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    className="header-main__searchSvg"
                  >
                    <path
                      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                      // stroke-linecap="round"
                      // stroke-linejoin="round"
                    ></path>
                  </svg>
                </button>
                <button className="header-main__circledBtn">
                  <img
                    src="/src/assets/images/circledImg.JPG"
                    alt=""
                    className="header-main__circleSvg"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default HeaderMain;
