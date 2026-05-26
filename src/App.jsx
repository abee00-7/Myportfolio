import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Reviews from "./components/Reviews/Reviews";
import ReviewForm from "./components/ReviewForm/ReviewForm";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
      <Reviews />
      <ReviewForm />
    </>
  );
}

export default App;