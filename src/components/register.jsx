import './register.css'
import { Link } from 'react-router-dom'
function Register(){
    return(<div className='register'>
    <form action="">
        <label htmlFor="">name</label>
        <input type="text" placeholder="Enter Your Name" />
        <label htmlFor="">email</label>
        <input type="mail" placeholder="Enter Your email" />
        <label htmlFor="">phone number</label>
        <input type="text" placeholder="Enter Your phone number" />
        <label htmlFor="">Message</label>
        <input type="textarea" placeholder="Enter Your message" />
        <p>already have an account?</p><Link to="/">login</Link>
    </form>
    </div>)
}
export default Register