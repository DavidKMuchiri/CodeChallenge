import { useNavigate } from 'react-router-dom';
import { AiFillGithub } from 'react-icons/ai';
import './GithubForm.css';

const CLIENT_ID = "5dafc9d9bdcef01aa6e6";

const GithubForm = () =>{
    const navigate = useNavigate();

    function loginWithGithub() {
        window.location.assign("https://github.com/login/oauth/authorize?client_id=" + CLIENT_ID);
    }
    
    return(
        <div className="githubFormContainer">
            <div className='githubForm'>
                <button onClick={() => navigate(-1)} className='githubFormCancel'>X</button>
                <h3 className='githubFormIntro'>Welcome to code challenge.</h3>
                <div>
                    <p onClick={loginWithGithub}><AiFillGithub className='githubFormButtonIcon'/> Continue with GitHub</p>
                </div>
            </div>
        </div>
    )
}

export default GithubForm;