import './App.css';
import Home from "./Componenets/Home";
import About from "./Componenets/About";
import Contact from "./Componenets/Contact"; 
import { Route, Routes } from 'react-router-dom';
function App() {
  return (
    <div className="App">
        <h1>Router Practise</h1>
      
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Contact" element={<Contact/>}/>
      </Routes>


    </div>
  );
}

export default App;
