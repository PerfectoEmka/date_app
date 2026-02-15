import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from './components/MainPage/MainPage';
import AddApartPage from './page/AddAddressPage/AddAddressPage';

function App() {
  return (
      <Routes>
        <Route path="/" element={<MainPage />} />
        
        <Route path="/add_apart_address" element={<AddApartPage />} />
      </Routes>
  );
}

export default App
