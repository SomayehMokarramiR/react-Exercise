import "./HeaderTop.css";
function HeaderTop() {
  return (
    <>
      <section className="header-top">
        <div className="container">
          <div className="header-top__wrapperRL">
            <div className="header-top__rigth">
              <div className="header-top__phone">
                <svg
                  data-slot="icon"
                  aria-hidden="true"
                  fill="none"
                  // stroke-width="1.5"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  className="header-top__svgPhone"
                >
                  <path
                    d="M20.25 3.75v4.5m0-4.5h-4.5m4.5 0-6 6m3 12c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 0 1 4.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.054.902-.417 1.173l-1.293.97a1.062 1.062 0 0 0-.38 1.21 12.035 12.035 0 0 0 7.143 7.143c.441.162.928-.004 1.21-.38l.97-1.293a1.125 1.125 0 0 1 1.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 0 1-2.25 2.25h-2.25Z"
                    // stroke-linecap="round"
                    // stroke-linejoin="round"
                  ></path>
                </svg>
                <a href="" className="header-top__phoneInfo">
                  02188670000
                </a>
              </div>
              <div className="header-top__mail">
                <svg
                  data-slot="icon"
                  aria-hidden="true"
                  fill="none"
                  // stroke-width="1.5"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  className="header-top__mailSvg"
                >
                  <path
                    d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                    // stroke-linecap="round"
                    // stroke-linejoin="round"
                  ></path>
                </svg>
                <p className="header-top__mailInfo">info@nioland.com</p>
              </div>
            </div>
            <div className="header-top__left ">
              <div className="header-top__wrapperMenu">
                <ul className="header-top__list">
                  <div>
                    <li className="header-top__item">شرایط و ضوابط</li>
                    <svg
                      data-slot="icon"
                      aria-hidden="true"
                      fill="none"
                      // stroke-width="1.5"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      className="header-top__arrowSvg"
                    >
                      <path
                        d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                        // stroke-linecap="round"
                        // stroke-linejoin="round"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <li className="header-top__item">حریم خصوصی</li>
                    <svg
                      data-slot="icon"
                      aria-hidden="true"
                      fill="none"
                      // stroke-width="1.5"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      className="header-top__arrowSvg"
                    >
                      <path
                        d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                        // stroke-linecap="round"
                        // stroke-linejoin="round"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <li className="header-top__item">حساب کاربری</li>
                    <svg
                      data-slot="icon"
                      aria-hidden="true"
                      fill="none"
                      // stroke-width="1.5"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      className="header-top__arrowSvg"
                    >
                      <path
                        d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                        // stroke-linecap="round"
                        // stroke-linejoin="round"
                      ></path>
                    </svg>
                  </div>
                </ul>
              </div>
              <div className="header-top__wrapperBtn">
                <button className="header-top__registerBtn">
                  <svg
                    data-slot="icon"
                    aria-hidden="true"
                    fill="none"
                    // stroke-width="1.5"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    className="header-top__userSvg"
                  >
                    <path
                      d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                      // stroke-linecap="round"
                      // stroke-linejoin="round"
                    ></path>
                  </svg>

                  <p>عضویت</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HeaderTop;
