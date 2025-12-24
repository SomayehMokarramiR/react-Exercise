import "./HeaderContent.css";
function HeaderContent() {
  return (
    <>
      <section className="header-content">
        <div className="container">
          {/* <div className="header-content__wrapper"> */}
            <div className="header-content__top">
              <div className="header-content__wrappwrImg">
                <img
                  src="/src/assets/images/icon-globe.png"
                  alt=""
                  className="header-content__globeImg"
                />
              </div>
              <div className="header-content__titles">
                <div className="header-content__neoladTitle">قالب نیولند</div>
                <div className="header-content__educationTitle">آموزش</div>
                <div className="header-content__englishTitle">زبان انگلیسی</div>
              </div>
              <div className="header-content__wrappwrImg">
                <img
                  src="/src/assets/images/icon-love.png"
                  alt=""
                  className="header-content__loveImg"
                />
              </div>
            </div>
            <div className="header-content__bottom">
              <p className="header-content__caption">
                در اینجا با آموزش رایگان زبان، زبان بیاموزید. دروس فشرده را از
                کارشناسان دریافت کنید و با جامعه ای از زبان مادری ارتباط برقرار
                کنید تا به شما کمک کند سریعتر کلمات را تسلط دهید.
              </p>
              <div className="header-content__EnCn">
                <img
                  src="/src/assets/images/icon-en.png"
                  alt=""
                  className="header-content__En"
                />
                <img
                  src="/src/assets/images/icon-cn.png"
                  alt=""
                  className="header-content__Cn"
                />
              </div>
              <div className="header-content-flags">
                <div className="header-content-flags__five">
                  <img
                    src="/src/assets/images/flag-5.png"
                    alt=""
                    className="header-content-flag"
                  />
                </div>
                <div className="header-content-flags__one">
                  <img
                    src="/src/assets/images/flag-1.png"
                    alt=""
                    className="header-content-flag"
                  />
                </div>
                <div className="header-content-flags__two">
                  <img
                    src="/src/assets/images/flag-2.png"
                    alt=""
                    className="header-content-flag"
                  />
                </div>
                <div className="header-content-flags__tree">
                  <img
                    src="/src/assets/images/flag-3.png"
                    alt=""
                    className="header-content-flag"
                  />
                </div>
                <div className="header-content-flags__four">
                  <img
                    src="/src/assets/images/flag-4.png"
                    alt=""
                    className="header-content-flag"
                  />
                </div>
              </div>
              <div className="header-content__wrapperStartBtn">
                <button className="header-content__startLearnBtn">
                  شروع یادگیری
                </button>
              </div>
              <h3 className="header-content__desc">
                بیش از 32K+ تجارت نرم افزار در حال رشد با نیولند
              </h3>
              <div className="header-content__sliderImages">
                <img
                  src="/src/assets/images/client-w-1.png"
                  alt=""
                  className="header-content__slide"
                />
                <img
                  src="/src/assets/images/client-w-2.png"
                  alt=""
                  className="header-content__slide"
                />
                <img
                  src="/src/assets/images/client-w-3.png"
                  alt=""
                  className="header-content__slide"
                />
                <img
                  src="/src/assets/images/client-w-4.png"
                  alt=""
                  className="header-content__slide"
                />
              </div>
            </div>
          {/* </div> */}
        </div>
      </section>
    </>
  );
}

export default HeaderContent;
