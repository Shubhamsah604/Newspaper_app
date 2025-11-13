import './App.css';
import React, { useState } from 'react'
import Navbar from './component/Navbar';
import News from './component/News';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import LoadingBar from 'react-top-loading-bar';


const App = () => {
 const pageSize = 6;
 const apiKey = process.env.REACT_APP_NEWS_API

 const [progress, setProgress] = useState(0)

    return (
      <div>
      <Router>
        <LoadingBar
          color="#f11946"
          progress={progress}
          height={2}
          onLoaderFinished={() => setProgress(0)}
          />
        <Navbar/>
         <Routes>
              <Route exact path="/business" element={<News setProgress={setProgress} apiKey={apiKey} pageSize={pageSize} country="us" category="business" />} />
              <Route exact path="/entertainment" element={<News setProgress={setProgress} apiKey={apiKey} pageSize={pageSize} country="us" category="entertainment" />} />
              <Route exact path="/general" element={<News setProgress={setProgress} apiKey={apiKey} pageSize={pageSize} country="us" category="general" />} />
              <Route exact path="/health" element={<News setProgress={setProgress} apiKey={apiKey} pageSize={pageSize} country="us" category="health" />} />
              <Route exact path="/science" element={<News setProgress={setProgress} apiKey={apiKey} pageSize={pageSize} country="us" category="science" />} />
              <Route exact path="/sports" element={<News setProgress={setProgress} apiKey={apiKey} pageSize={pageSize} country="us" category="sports" />} />
              <Route exact path="/technology" element={<News setProgress={setProgress} apiKey={apiKey} pageSize={pageSize} country="us" category="technology" />} />
         </Routes>
      </Router>
      </div>
    )
}

export default App;