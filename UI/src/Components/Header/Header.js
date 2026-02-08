import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { AiOutlineClose, AiOutlineMenu } from 'react-icons/ai';
import Logo from './Logo.png';
import './Header.css';


const Header = () =>{

    const [showMobileNav, setShowMobileNav] = useState(false);
    const navigate = useNavigate();
    return(
        <div className='headerContainer' id='navBar'>
            <nav className='header'>

                <Link to={'/'} reloadDocument>
                    <img className='headerLogo' src={Logo} alt="Logo" />
                </Link>
                
                <div className='navbarIcons'>
                    { showMobileNav ? <AiOutlineClose onClick={() => setShowMobileNav(!showMobileNav)} className='navbarIcon'/> : <AiOutlineMenu onClick={() => setShowMobileNav(!showMobileNav)} className='navbarIcon'/>}
                </div>

                <div className={showMobileNav ? "mobileNav showNav": "mobileNav hideNav"}>
                <div className='headerLinks'>
                    <p onClick={() =>{setShowMobileNav(!showMobileNav)}}><NavLink to={'/'}>Home</NavLink></p>
                    <p onClick={() =>{setShowMobileNav(!showMobileNav)}}><NavLink to={'/about'}>About</NavLink></p>
                </div>
                <div className='headerIcons'>
                    <p onClick={() =>{setShowMobileNav(!showMobileNav)}}>
                        <Link to={'/challenges'}>
                            <b>Challenges</b>
                            <svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_637_164)">
                            <path fillRule="evenodd" clipRule="evenodd" d="M19.7407 39.2899L7.63135 32.3742L10.1716 28.0206L22.2809 34.9363L19.7407 39.2899ZM34.0214 3.35082C30.4475 1.27994 27.3723 0.310243 24.8321 0.450858C21.0099 0.664521 17.6497 2.70253 18.2195 9.38084C17.5 5.24091 14.9013 1.75109 11.8279 2.31538C7.74822 3.06411 8.81653 8.3454 9.20733 12.7355C9.55613 16.6709 9.95241 21.1323 7.92901 24.6093L2.60938 33.7237L21.072 44.2662L26.3807 35.1646C28.9903 30.7178 31.9596 28.5337 34.8358 26.419C36.7862 24.9818 42.7852 20.9442 42.7852 15.1095C42.7852 10.2793 38.6744 6.04808 34.0214 3.35082Z" fill="white"/>
                            </g>
                            <defs>
                            <clipPath id="clip0_637_164">
                            <rect width="43.8281" height="43.8281" fill="white" transform="translate(0.785156 0.4375)"/>
                            </clipPath>
                            </defs>
                            </svg>
                        </Link>
                    </p>
                    <p className='loginlogout' onClick={() =>{
                        setShowMobileNav(!showMobileNav);
                        if(localStorage.getItem("CodeChallengeAccessToken")){
                            localStorage.removeItem("CodeChallengeAccessToken");
                            navigate('/');
                        }else{
                            navigate("/join");
                        }
                    }}>
                        {/* <Link to={'/join'}> */}
                            <b>{localStorage.getItem("CodeChallengeAccessToken") ? "Log out" : "Log in"}</b>
                            <svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M35.0056 13.4704C35.0056 20.4411 29.3533 26.0952 22.3808 26.0952C15.4083 26.0952 9.75601 20.4411 9.75601 13.4704C9.75601 6.49606 15.4083 0.84375 22.3808 0.84375C29.3533 0.84375 35.0056 6.49606 35.0056 13.4704V13.4704ZM32.1236 26.4198C29.4074 28.4705 26.0384 29.7023 22.3808 29.7023C18.7196 29.7023 15.3488 28.4669 12.6291 26.4162C5.28502 29.65 0.738281 39.7192 0.738281 44.1288H44.0234C44.0234 39.7588 39.3342 29.6897 32.1236 26.4198V26.4198Z" fill="white"/>
                            </svg>
                        {/* </Link> */}
                    </p>
                </div>
                </div>
            </nav>
        </div>
    )
}

export default Header;