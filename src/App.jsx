// import './App.css';
// import FormComponent from './FormComponent.jsx';

// function App() {
//   return (
//     <div className="App">
//       <FormComponent />
//     </div>
//   );
// }

// export default App;


import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FormComponent from "./FormComponent";
import DownloadPDF from "./Download";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FormComponent />} />
        <Route path="/DownloadPDF" element={<DownloadPDF />} />
      </Routes>
    </Router>
  );
}

export default App;
