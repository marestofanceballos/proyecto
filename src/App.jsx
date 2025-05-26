import React,{use, useEffect} from "react";
import NavBarApp from "./componentes/NavBarApp";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Footer from "./componentes/Footer";
import WhatsButton from "./componentes/WhatsButton";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import HomeScreen from "./pages/HomeScreen";
import ContactScreen from "./pages/ContactScreen";
import CarritoScreen from "./pages/CarritoScreen";
import AccyCalzadosScreen from "./pages/AccyCalzadosScreen";
import Ellos0a2Screen from "./pages/Ellos0a2Screen";
import Ellos2a12Screen from "./pages/Ellos2a12Screen";
import Ellas0a2Screen from "./pages/Ellas0a2Screen";
import Ellas2a12Screen from "./pages/Ellas2a12Screen";
import AjuaresScreen from "./pages/AjuaresScreen";
import ErrorScreen from "./pages/ErrorScreen";
import RegisterSreen from "./pages/RegisterSreen";
import LoginScreen from "./pages/LoginScreen";
import ellas0mesa2 from "./assets/info-ellas0mesa2";
import ellos0mesa2 from "./assets/info-ellos0mesa2";
import ellos2a12 from "./assets/info-ellos2a12";
import ellas2a12 from "./assets/info-ellas2a12";
import ajuares from "./assets/info-ajuares";
import accycalzados from "./assets/info-accycalzados";
import AdminScreen from "./pages/AdminScreen";




const App = () => {
useEffect(() => {
  localStorage.setItem("ellas0mesa2", JSON.stringify(ellas0mesa2));
  localStorage.setItem("ellos0mesa2", JSON.stringify(ellos0mesa2));
  localStorage.setItem("ellos2a12", JSON.stringify(ellos2a12));
  localStorage.setItem("ellas2a12", JSON.stringify(ellas2a12));
  localStorage.setItem("ajuares", JSON.stringify(ajuares));
  localStorage.setItem("accycalzados", JSON.stringify(accycalzados));
},[]);

  return (
    <BrowserRouter>
    <div className="vh-100 d-flex flex-column justify-content-between">
      <NavBarApp /> 
      <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/contacto" element={<ContactScreen />} />
      <Route path="/carrito" element={<CarritoScreen />} />
      <Route path="/ajuares" element={<AjuaresScreen />} />
      <Route path="/accycalzados" element={<AccyCalzadosScreen />} />
      <Route path="/ellos0a2" element={<Ellos0a2Screen />} />
      <Route path="/ellos2a12" element={<Ellos2a12Screen />} />
      <Route path="/ellas0a2" element={<Ellas0a2Screen />} />
      <Route path="/ellas2a12" element={<Ellas2a12Screen />} />
      <Route path="/registro" element={<RegisterSreen />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/admin" element={<AdminScreen />} />
      <Route path="*" element={<ErrorScreen/>} />
      </Routes>
      <Footer/>
      <WhatsButton/>
      </div>
    </BrowserRouter>
     
  );
};

export default App;