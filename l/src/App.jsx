import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import ContactUs from "./components/ContactUs";
import AboutUs from "./components/AboutUs";
import { useState, useEffect } from "react";
import Card from "./components/Card";
import Apple from "./assets/images/apple.png";
import Banana from "./assets/images/banana.png";
import Apricot from "./assets/images/apricot.png";
import Grapes from "./assets/images/grapes.png";
import Guava from "./assets/images/guava.png";
import Kiwi from "./assets/images/kivi.png";
import Mango from "./assets/images/mango.png";
import Peach from "./assets/images/peach.png";
import PineApple from "./assets/images/pineapple.png";
import Plum from "./assets/images/plum.png";
import WaterMellon from "./assets/images/watermellon.png";
import Peer from "./assets/images/Peer.png";

import "./App.css";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route path="ContactUs" element={<ContactUs />} />
            <Route path="AboutUs" element={<AboutUs />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <div className="flex flex-wrap gap-10 justify-center items-center">
        <Card image={Apple} name={"Apple"} price={100} quantity={100} />
        <Card image={Banana} name={"Banana"} price={100} quantity={100} />
        <Card image={Apricot} name={"Apricot"} price={100} quantity={100} />
        <Card image={Kiwi} name={"Kiwi"} price={100} quantity={100} />
        <Card image={PineApple} name={"PineApple"} price={100} quantity={100} />
        <Card image={Peach} name={"Peach"} price={100} quantity={100} />
        <Card
          image={WaterMellon}
          name={"WaterMellon"}
          price={100}
          quantity={100}
        />
        <Card image={Plum} name={"Plum"} price={100} quantity={100} />
        <Card image={Grapes} name={"Grapes"} price={100} quantity={100} />
        <Card image={Guava} name={"Guava"} price={100} quantity={100} />
        <Card image={Mango} name={"Mango"} price={100} quantity={100} />
        <Card image={Peer} name={"Peer"} price={100} quantity={0} />
      </div>
    </>
  );
}

export default App;
