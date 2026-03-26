// import { useState } from 'react'
// import { BrowserRouter , Route , Routes} from "react-router-dom";
// import Home from '../src/Pages/Home'
// import List from './Pages/List';
// import Hotels from './Pages/Hotels';
// import Login from './components/Login';
// import Reserved from "./components/Reserved"

// function App() {
  

//   return (
//     <BrowserRouter>
    
//      <Routes>
//        <Route path='/' element={<Home />} />
//        <Route path='/hotels' element={<List />} />
//        <Route path='/hotels/:id' element={<Hotels />} />
//        <Route path='/login' element={<Login />}/>
//        <Route  path='/reserved' element={<Reserved />}/>
        
//      </Routes>
//     </BrowserRouter>
   
//   )
// }

// export default App

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import List from "./Pages/List";
import Hotels from "./Pages/Hotels";
import Login from "./components/Login";
import Register from "./components/Register";
import Reserved from "./components/Reserved";
import Flight from "./components/Flight";
import CarRent from "./components/CarRent";
import AirportT from "./components/AirportT";
import Attractions from "./components/Attractions";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<List />} />
        <Route path="/hotels/:id" element={<Hotels />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reserved" element={<Reserved />} />
        <Route path="/Flight" element={<Flight/>} />
        <Route path="/cars" element={<CarRent/>} />
        <Route path="/taxis" element={<AirportT/>} />
        <Route path="/attractions" element={<Attractions/>} />
    

      </Routes>
    </BrowserRouter>
  );
}

export default App;