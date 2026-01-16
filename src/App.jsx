import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import React from "react";

import Header from './components/common/Header';
import Footer from './components/common/Footer';

import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

export default function App() {
    return (
        <BrowserRouter>
            <Header />

            {/* 페이지 바뀌는 자리 */}
            <main className='main'>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/projects' element={<Projects />} />
                    <Route path='/contact' element={<Contact />} /> 
                </Routes>
            </main>

            <Footer />
        </BrowserRouter>
    )
}