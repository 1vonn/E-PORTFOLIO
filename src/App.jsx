import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Projects from "./pages/Projects/Project";
import Contact from "./pages/Contact/Contact";

function App (){
  return(
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
 <Route path="/" element={<Home/>} />
 <Route path="/About" element={<About/>} />
 <Route path="/Projects" element={<Projects/>} />
 <Route path="/Contact" element={<Contact/>} />
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}
export default App;