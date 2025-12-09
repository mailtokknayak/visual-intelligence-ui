import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import ImageUploadPage from './pages/ImageUpload'
import ToolsGrid from './pages/ToolsGrid';

export default function AppRouter() {
return (
<Routes>
<Route path="/" element={<Home />} />
<Route path="/home" element={<Home />} />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/image-analysis" element={<ImageUploadPage />} />
<Route path="/about" element={<About />} />
<Route path="/tools" element={<ToolsGrid />} />
</Routes>
);
}