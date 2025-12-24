import "./Language.css";
function Language() {
  return (
    <>
      <section className="Language">
        <div className="container">
          <div className="Language__wrapper">
            <div className="Language__rigth">
              <p className="Language__desc">
                اگر به یادگیری یک زبان جدید فکر می کنید، چند نکته وجود دارد که
                باید در نظر بگیرید. اولین نکته این است که انگیزه خود را برای
                یادگیری زبان شناسایی کنید. آیا برای رشد شخصی، مسافرت، پیشرفت
                شغلی یا برای ارتباط با دوستان و خانواده ای که به این زبان صحبت
                می کنند؟ زمانی که انگیزه خود را شناسایی کردید.
              </p>
              <div className="Language-flags">
                <div className="Language-flags__one">
                  <img
                    src="/src/assets/images/flag-1.png"
                    alt=""
                    className="Language-flag"
                  />
                </div>
                <div className="Language-flags__two">
                  <img
                    src="/src/assets/images/flag-2.png"
                    alt=""
                    className="Language-flag"
                  />
                </div>
                <div className="Language-flags__tree">
                  <img
                    src="/src/assets/images/flag-3.png"
                    alt=""
                    className="Language-flag"
                  />
                </div>
                <div className="Language-flags__four">
                  <img
                    src="/src/assets/images/flag-4.png"
                    alt=""
                    className="Language-flag"
                  />
                </div>
                <div className="Language-flags__five">
                  <img
                    src="/src/assets/images/flag-5.png"
                    alt=""
                    className="Language-flag"
                  />
                </div>
              </div>
              <div className="Language__wrapperStartBtn">
                <button className="Language__startBtn">شروع کنید</button>
              </div>
            </div>
            <div className="Language_center">
              <div className="Language_center__top">اندیشیدن درباره</div>
              <div className="Language_center__bottom">آموزش زبان؟</div>
            </div>
            <div className="Language__left">
              <img
                src="/src/assets/images/image-2-2.png"
                alt=""
                className="Language__leftImg"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Language;
