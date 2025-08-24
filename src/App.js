import Header from "./Components/Header";
import About from "./Components/About";
import Hero from "./Components/Hero";
import Projects from "./Components/Projects";
import Footer from "./Components/Footer";
import appCss from "./Styles/Styles.css"

function App() {
  return (
    <div className="App">
      <Header/>
      <Hero/>
      <About/>
      <Projects/>
      <Footer/>
    </div>
  );
}

export default App;
