import "./Footer.css";

function Footer() {
  return (
    <>
      <section className="footer">
        <div className="container">
          <div className="footer__wrapperTop">
            <div className="footer-content">
              <div className="footer-content__rigth">
                <div className="footer__logoBox">
                  <img
                    src="/src/assets/images/logo-dark-3.png"
                    alt=""
                    className="footer__logo"
                  />
                </div>
                <p className="footer__captinLogo">
                  با مجموعه راه حل های قدرتمند ما، عملیات تجاری خود را ساده
                  کنید. افزایش بهره وری و رشد با نیولند.
                </p>
                <div className="footer__socials">
                  <span>❤</span>
                  <span>❤</span>
                  <span>❤</span>
                  <span>❤</span>
                </div>
              </div>
              <div className="footer-content__center">
                <div className="footer-content__centerCol1">
                  <h3>صفحه ابزار</h3>
                  <ul>
                    <li>
                      <a href="">ثبت نام </a>
                    </li>
                    <li>
                      <a href="">حساب کاربری </a>
                    </li>
                    <li>
                      <a href="">فراموشی رمز عبور </a>
                    </li>
                    <li>
                      <a href=""> 404پیدا نشد</a>
                    </li>
                    <li>
                      <a href="">ورود به سیستم</a>
                    </li>
                  </ul>
                </div>
                <div className="footer-content__centerCol2">
                  <h3>صفحات</h3>
                  <ul>
                    <li>
                      <a href=""> امکانات </a>
                    </li>
                    <li>
                      <a href="">مرکز کمک </a>
                    </li>
                    <li>
                      <a href=""> پست بلاگ </a>
                    </li>
                    <li>
                      <a href=""> مشاغ</a>
                    </li>
                    <li>
                      <a href=""> تعرفه ها </a>
                    </li>
                  </ul>
                </div>
                <div className="footer-content__centerCol3">
                  <h3>صفحات</h3>
                  <ul>
                    <li>
                      <a href=""> درباره ما </a>
                    </li>
                    <li>
                      <a href="">بلاگ </a>
                    </li>
                    <li>
                      <a href=""> نظرات مشتریان </a>
                    </li>
                    <li>
                      <a href=""> تماس با ما</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="footer-content__left ">
                <div>
                  <h3>سایر صفحات</h3>
                  <ul>
                    <li>
                      <a href=""> ردیاب هزینه های تجاری </a>
                    </li>
                    <li>
                      <a href="">هزینه کسب و کار </a>
                    </li>
                    <li>
                      <a href=""> مدیریت کسب و کار </a>
                    </li>
                    <li>
                      <a href=""> آموزش زبان</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="footer__Separator"></div>

          <footer className="footer-bottom">
              <div className="footer-bottom__rigth">
                <p className="footer-bottom__copy">
                  © 2014 - 2023 <span>نیولند</span>. کلیه حقوق محفوظ است.
                </p>
              </div>
              <div className="footer-bottom__left ">
                <ul>
                  <li>همه حقوق</li>
                  <span className="footer-bottom__lineSperator"></span>
                  <li>شرایط و ضوابط</li>
                  <span className="footer-bottom__lineSperator"></span>
                  <li>حریم خصوصی</li>
                </ul>
              </div>
          </footer>
        </div>
      </section>
    </>
  );
}

export default Footer;
