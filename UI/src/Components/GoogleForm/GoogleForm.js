import './GoogleForm.css';
import GoogleLogo from '../../Resources/GoogleLogo.png'

const GoogleForm = ({onRouteChange, route}) =>{

    return(
        <div className="googleFormContainer">
            <div className='googleForm'>
            <button onClick={() => onRouteChange(route)} className='googleFormCancel'>X</button>
            <h3 className='googleFormIntro'>Welcome to code challenge.</h3>
            <div className='googleFormButton'>

                <p className='googleLogoBackground'>
                    <img src={GoogleLogo} alt="Google Logo" />
                </p>
                <p className='googleFormButtonText'>Continue with Google</p>
            </div>
            </div>
        </div>
    )
}

export default GoogleForm;