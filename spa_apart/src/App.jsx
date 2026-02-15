import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from './components/MainPage/MainPage';
import AddApartPage from './page/AddAddressPage/AddAddressPage';
import DescriptionApart from './page/DescriptionApart/DescriptionApart';
import ViewApart from './page/ViewApart/ViewApart';

function App() {
  return (
      <Routes>
        <Route path="/" element={<MainPage />} />
        
        <Route path="/add_apart_address" element={<AddApartPage />} />

        <Route path="/add_description_apart" element={<DescriptionApart />} />

        <Route path="/view_apart" element={<ViewApart />} />
      </Routes>
  );
}

export default App
