import "./AboutLearning.css"

function AboutLearning() {
  return (
    <>
      <section className="about-learning">
        <div className="container">
          <div className="about-learning__wrapper">
            <div className="about-learning__wrapperImg">
              <img
                src="/src/assets/images/home-5-image-1.png"
                alt=""
                className="about-learning__img"
              />
            </div>
            <div className="about-learning__content">
              <h2>
                {" "}
                <span>روش شماره 1 </span> برای یادگیری زبان
              </h2>
              <p>
                یادگیری با ما سرگرم کننده است، و تحقیقات نشان می دهد که کار می
                کند! با درس‌های سریع و کوچک، امتیاز کسب می‌کنید و سطوح جدیدی را
                باز می‌کنید و در عین حال مهارت‌های ارتباطی در دنیای واقعی را به
                دست می‌آورید. در اینجا با صدها درس رایگان آموزش زبان، یک زبان
                بیاموزید. به دروس فشرده از کارشناسان دسترسی پیدا کنید.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutLearning