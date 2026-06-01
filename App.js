import './App.css';
import Nav from './Components/Nav';
import Home from './Pages/Home' ;
import Animals from './Pages/Animals' ;
import Employees from './Pages/Employees';
import Test from './Pages/Test';

import {BrowserRouter as Router , Routes , Route } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Router>
        <Nav/>
        <Routes>
          <Route path= "/" exact Component={Home}/>
          <Route path= "/emp" exact Component={Employees}/>
          <Route path= "/anm" exact Component={Animals}/>
          <Route path= "/ts" exact Component={Test}/>

          


        </Routes>


      </Router>
      
      
      
    </div>
  );
}

export default App;
