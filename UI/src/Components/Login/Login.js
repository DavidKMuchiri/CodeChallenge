import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import './Login.css';

const Login = () =>{

    const navigate = useNavigate();

    return(
        <div className="loginContainer" >
            <div className='loginForm'>
            <button onClick={() => navigate(-1)} className='loginCancel'>X</button>
            <h3 className='loginIntro'>Become a legend today! Join code challenge</h3>
            <Link className='loginButton' to={'github'}>Log In</Link>
            <Link className='signUpButton' to={'github'}>Sign Up</Link>
            </div>
        </div>
    )
}

export default Login;