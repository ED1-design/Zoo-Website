import '../Styles/Home.css';
import zoo from '../Pictures/zoo.jpg';
import {Link} from 'react-router-dom';


const Home = () => {
    const DisplayYourNameandID = () =>
    {
        alert("Name: Dalaa ID: 92430329");
    }
    return (
        
        <div class="home">
            <h1>Welcome to Happy Zoo 🐾</h1>

           <img src={zoo}/>
      
      
        <div class="homeBtns">
        <Link to= "/anm">
            <button>View Animals</button>
            </Link>
        
          <Link to= "/emp">
              <button>View Employees</button>
              </Link>
              <button onClick={DisplayYourNameandID}>Display Your Name and ID</button>

              <Link to= "/ts">
            <button>Test</button>
            </Link>
        </div>
      </div>
    )
}

export default Home
