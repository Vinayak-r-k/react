import { Link } from 'react-router-dom'
function Navbar()
{
  return(<nav>
    <h2>my website</h2>
    <ul>
       <li><Link to="/home">home</Link></li>
       <li><Link to="/about">about</Link></li>
       <li><Link to="/service">services</Link></li>
       <li><Link to="/contact">contact</Link></li>
       <button>logout button</button>
    </ul>

  </nav>)
}
export default Navbar