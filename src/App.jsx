import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import Board from './components/Board';
import Landing from './pages/Landing';
import AnimatedUI from './components/AnimatedUI';
import Canvas3D from './components/Canvas3D';
import './animations-3d.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route 
            path="/boards" 
            element={
              <div className="App">
                {/* 3D Canvas Background */}
                <Canvas3D />
                
                {/* Animated UI Wrapper */}
                <AnimatedUI>
                  <Board />
                </AnimatedUI>
              </div>
            } 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
