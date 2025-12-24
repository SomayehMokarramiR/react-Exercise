import "./Newsletter.css"
function Newsletter() {
  return (
    <>
      <section className="Newsletter">
        <div className="container">
          <div className="Newsletter__mainWrapper">
            <div className="Newsletter__wrapper">
              <h2 className="Newsletter__title">
                اکنون یک آزمایش رایگان نیولند را شروع کنید!
              </h2>
              <p className="Newsletter__caption">
                این یک مهارت ارزشمند است که به افراد امکان می دهد با افراد از
                پیشینه ها و فرهنگ های مختلف ارتباط برقرار کنند و با آنها تعامل
                داشته باشند. یادگیری یک زبان جدید هم چالش برانگیز و هم ارزشمند
                است، زیرا برای تسلط بر آن نیاز به زمان، صبر و فداکاری دارد.
              </p>
              <form action="" className="Newsletter-form">
                <div className="Newsletter-field">
                  <input
                    type="text"
                    placeholder="آدرس ایمیل شما"
                    className="Newsletter-form__input"
                    dir="ltr"
                  />
                  <button className="Newsletter-form__btn">اشتراک</button>
                </div>
              </form>
              <div className="Newsletter-menu">
                <ul className="Newsletter-menu__list">
                  <span className="Newsletter-menu__icon">
                    <svg
                      data-slot="icon"
                      aria-hidden="true"
                      fill="none"
                      // stroke-width="1.5"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                        // stroke-linecap="round"
                        // stroke-linejoin="round"
                      ></path>
                    </svg>
                  </span>
                  <li className="Newsletter-menu__item">آزمایشی 14 روزه رایگان</li>
                  <span className="Newsletter-menu__icon">
                    <svg
                      data-slot="icon"
                      aria-hidden="true"
                      fill="none"
                      // stroke-width="1.5"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                        // stroke-linecap="round"
                        // stroke-linejoin="round"
                      ></path>
                    </svg>
                  </span>
                  <li className="Newsletter-menu__item">اعضای نامحدود</li>
                  <span className="Newsletter-menu__icon">
                    <svg
                      data-slot="icon"
                      aria-hidden="true"
                      fill="none"
                      // stroke-width="1.5"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                        // stroke-linecap="round"
                        // stroke-linejoin="round"
                      ></path>
                    </svg>
                  </span>
                  <li className="Newsletter-menu__item">ورود آسان</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Newsletter