import GithubForm from "../Components/GithubForm/GithubForm";
import Login from "../Components/Login/Login";
import { useLocation } from "react-router-dom";


const JoinPage = () =>{
    const location = useLocation().pathname;

    const locationCheck = (currentLocation) =>{
        if(currentLocation === "/join"){
            return <Login />
        }else if(currentLocation === "/join/github"){
            return  <GithubForm />
        }
    }
    return(
        <div className="joinPage">
            {locationCheck(location)}
        </div>
    )
    
}

export default JoinPage;