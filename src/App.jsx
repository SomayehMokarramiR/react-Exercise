import Header from "./components/Header/Header.jsx";
import AboutLearning from "./components/AboutLearning/AboutLearning.jsx";
import ChangeLearning from "./components/ChangeLearning/ChangeLearning.jsx";
import ReinforceLearning from "./components/ReinforceLearning/ReinforceLearning.jsx";
import TitlesCourses from "./components/TitlesCourses/TitlesCourses.jsx";
import Dialect from "./components/Dialect/Dialect.jsx";
import Language from "./components/Language/Language.jsx";
import Resources from "./components/Resources/Resources.jsx";
import Newsletter from "./components/Newsletter/Newsletter.jsx";
import Footer from "./components/Footer/Footer.jsx";

import "./App.css";

function App() {
  return (
    <>
        <Header />
        <AboutLearning />
        <ChangeLearning />
        <ReinforceLearning />
        <TitlesCourses />
        <Dialect />
        <Language />
        <Resources />
        <Newsletter />
        <Footer />
    </>
  );
}

export default App;
