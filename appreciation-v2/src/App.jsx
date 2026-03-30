// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import InboxPage from './pages/InboxPage';
import LetterPage from './pages/LetterPage';

function NotFound() {
  return (
    <div className="min-h-screen bg-ink-900 flex items-center justify-center">
      <div className="text-center">
        <p style={{fontFamily:"'Cinzel Decorative',serif",fontSize:64,color:'rgba(212,175,106,0.15)',marginBottom:16}}>404</p>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:22,color:'rgba(249,244,235,0.5)',marginBottom:8}}>Letter Not Found</p>
        <a href="/" style={{fontFamily:"'Jost',sans-serif",fontSize:12,
          letterSpacing:'0.2em',textTransform:'uppercase',color:'rgba(212,175,106,0.5)',
          textDecoration:'none'}}>← Return to Login</a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                   element={<LoginPage/>}/>
        <Route path="/letter/:teacherId"  element={<LetterPage/>}/>
        <Route path="/inbox"              element={<InboxPage/>}/>
        <Route path="*"                   element={<NotFound/>}/>
      </Routes>
    </BrowserRouter>
  );
}
