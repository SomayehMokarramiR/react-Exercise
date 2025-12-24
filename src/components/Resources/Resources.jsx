import "./Resources.css";
function Resources() {
  return (
    <>
      <section className="Resources">
        <div className="container">
          <div className="Resources__wrpperTitle">
            <h2 className="Resources__title">
              مرکز <span>منابع</span>
            </h2>
            <p className="Resources__desc">
              این منابع می‌تواند شامل کتاب‌ها، رایانه‌ها، ابزارهای آموزشی و سایر
              موادی باشد که می‌تواند به یادگیری و تحقیق کمک کند.
            </p>
          </div>
          <div className="Resources-slider">
            <div className="Resources-slider__box">
              <img
                src="/src/assets/images/blog-1-2.jpeg"
                alt=""
                className="Resources-slider__img"
              />
              <button className="Resources-slider__btn">رشد</button>
              <a href="" className="Resources-slider__titleLink">
                چرا حفظ مشتری استراتژی رشد نهایی است؟
              </a>
              <p className="Resources-slider__caption">
                حفظ مشتری بهترین راه برای بهینه سازی ماشین درآمد شماست. حفظ
                مشتری
              </p>
              <div className="Resources-slider__infoUsers">
                <div>
                  <img
                    src="/src/assets/images/avatar.jpg"
                    alt=""
                    className="Resources-slider__userImg"
                  />
                </div>
                <div className="Resources-slider__info">
                  <div className="Resources-slider__userTitle">مدیریت</div>
                  <span className="Resources-slider__userDate">
                    {" "}
                    آذر-1404.5
                  </span>
                  <a href="" className="Resources-slider__userBtn">
                    ارسال نظر
                  </a>
                </div>
              </div>
            </div>

            <div className="Resources-slider__box">
              <img
                src="/src/assets/images/blog-1-2.jpeg"
                alt=""
                className="Resources-slider__img"
              />
              <button className="Resources-slider__btn">رشد</button>
              <a href="" className="Resources-slider__titleLink">
                چرا حفظ مشتری استراتژی رشد نهایی است؟
              </a>
              <p className="Resources-slider__caption">
                حفظ مشتری بهترین راه برای بهینه سازی ماشین درآمد شماست. حفظ
                مشتری
              </p>
              <div className="Resources-slider__infoUsers">
                <div>
                  <img
                    src="/src/assets/images/avatar.jpg"
                    alt=""
                    className="Resources-slider__userImg"
                  />
                </div>
                <div className="Resources-slider__info">
                  <div className="Resources-slider__userTitle">مدیریت</div>
                  <span className="Resources-slider__userDate">
                    {" "}
                    آذر-1404.5
                  </span>
                  <a href="" className="Resources-slider__userBtn">
                    ارسال نظر
                  </a>
                </div>
              </div>
            </div>
            <div className="Resources-slider__box">
              <img
                src="/src/assets/images/blog-1-2.jpeg"
                alt=""
                className="Resources-slider__img"
              />
              <button className="Resources-slider__btn">رشد</button>
              <a href="" className="Resources-slider__titleLink">
                چرا حفظ مشتری استراتژی رشد نهایی است؟
              </a>
              <p className="Resources-slider__caption">
                حفظ مشتری بهترین راه برای بهینه سازی ماشین درآمد شماست. حفظ
                مشتری
              </p>
              <div className="Resources-slider__infoUsers">
                <div>
                  <img
                    src="/src/assets/images/avatar.jpg"
                    alt=""
                    className="Resources-slider__userImg"
                  />
                </div>
                <div className="Resources-slider__info">
                  <div className="Resources-slider__userTitle">مدیریت</div>
                  <span className="Resources-slider__userDate">
                    {" "}
                    آذر-1404.5
                  </span>
                  <a href="" className="Resources-slider__userBtn">
                    ارسال نظر
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Resources;
