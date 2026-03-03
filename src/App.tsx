import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { PluginDetail } from './pages/PluginDetail';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plugin/:login" element={<PluginDetail />} />
      </Routes>
    </Router>
  );
};

export default App;
