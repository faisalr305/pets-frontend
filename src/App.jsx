import React from "react";
import Homepage from "./pages/Homepage";
import AllPetsPages from "./pages/AllPetsPages";
import CreatePetPage from "./pages/CreatePetPage";
import PetDetailsPage from "./pages/PetDetailsPage";
import EditPetPages from "./pages/EditPetPages";
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/all-pets" element={<AllPetsPages />} />
        <Route path="/create-pet" element={<CreatePetPage />} />
        <Route path="/pets-details/:id" element={<PetDetailsPage />} />
        <Route path="/edit-pet/:id/edit" element={<EditPetPages />} />
      </Routes>
    </div>
  );
}

export default App;
