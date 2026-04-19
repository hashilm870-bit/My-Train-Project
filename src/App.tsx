import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./componemt/Homepage";

import Login from "./componemt/Login";
import Register from "./componemt/Register";
import About from "./componemt/Aboutpage";
import TicketBooking from "./componemt/TicketBooking";
import Payment from "./componemt/Payment";
import GeneratePDF from "./componemt/GeneratePDF";
import Contact from "./componemt/Contactpage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/Register" element={<Register />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Homepage" element={<Home />} />
        <Route path="/Aboutpage" element={<About />} />
        <Route path="/TicketBooking" element={<TicketBooking />} />
        <Route path="/Payment" element={<Payment />} />
        <Route path="/GeneratePDF" element={<GeneratePDF />} />
        <Route path="/Contactpage" element={<Contact />} />
        <Route path="*" element={<Navigate to="/Homepage" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;