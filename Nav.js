import React from 'react'
import '../Styles/nav.css';
import { Link } from 'react-router-dom';

const Nav = () => {
    return (
        <nav>
          <Link to ="/">Home</Link>
          <Link to= "/emp">Employees</Link>
          <Link to="/anm">Animals</Link>
          <Link to="/ts">Test</Link>
          
          
       </nav>
    )
}

export default Nav
