import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { NavBar } from "./components/NavBar";
import { HowIWork } from "./components/HowIWork";
import { Banner } from "./components/Banner";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Freelance } from "./components/Freelance";
import { Footer } from "./components/Footer";
import { Contact } from './components/Contact';
import { FaCalendarAlt } from "react-icons/fa";

function App() {
  return (
    <div className="App">
      <NavBar />
      <Banner />
      <HowIWork />
      <Education />
      <Experience />
      <Skills />
      <Projects />
      <Freelance />
      <Contact />
      <Footer />
 <a
  href="mailto:anandbhawna40@gmail.com?subject=Let's%20book%20a%20call"
  className="book-call-fab"
>
  <FaCalendarAlt />
  <span>Book a Call</span>
</a>
    </div>
  );
  
}

export default App;