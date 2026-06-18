import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListPage from './page/ListPage/ListPage';
import InfoPage from './page/InfoPage/InfoPage';
import About from './page/About/About';
import NotFound from './page/NotFound/NotFound';
import Layout from './layout/Layout';
import InputMainPage from './page/InputMainPage/InputMainPage';
import InputOtherPage from './page/InputOtherPage/InputOtherPage';
import LoadFiles from './page/LoadFiles/LoadFiles';
import InputControl from './components/InputControl/InputControl';
import DateRequest from './page/DateRequest/DateRequest';

function App() {
  return (
      <Routes>
        {/* <Route element={<Layout/>}>
        <Route path="/" element={<ListPage/>}/>
        <Route path="/about_us" element={<About/>}/>
        <Route path="/info" element={<InfoPage/>}/>
        </Route>
        <Route path='/input_main' element={<InputMainPage/>} />
        <Route path='/input_other/:name/:f_name/:l_name' element={<InputOtherPage/>} /> */}

        {/* <Route path='/' element={<LoadFiles/>} /> */}
        {/* <Route path='/' element={<InputControl/>} /> */}
        <Route path='/' element={<DateRequest/>} />

        {/* <Route path="*" element={<NotFound/>}/> */}
      </Routes>
  );
}

export default App
