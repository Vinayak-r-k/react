import './login.css'
import { Link } from 'react-router-dom'
function Login (){
    return(
        <div className="login">
                <form action="">
                    <label htmlFor="">Email</label>
                    <input type="text" placeholder="enter your email" required />
                    <label htmlFor="">password</label>
                    <input type="password" placeholder="enter your password" required/>
                    <a href=""><Link to="/home">login</Link></a>
                </form>
        </div>
    )
}
export default Login