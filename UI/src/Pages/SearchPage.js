import { FaPlus, FaArrowUp } from 'react-icons/fa';
import ChallengeHistoryList from '../Components/ChallengeHistory/ChallengeHistoryCardList/ChallengeHistoryCardList';
import {useState, useEffect, useCallback} from 'react';
import CodeScreen from '../Components/CodeScreen/CodeScreen';
import ChallengeDescription from '../Components/ChallengeHistory/ChallengeDescription/ChallengeDescription';
import Search from '../Components/Search/Search';
import Loader from '../Components/Loader/Loader';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useNavigate, useParams } from 'react-router-dom';
// import { FaFrownOpen } from "react-icons/fa";

const SearchPage = ({setShowLoader, showInfo, showSuccess, showFail}) =>{
    const { challengeName } = useParams();

    // console.log(challengeName);

    const [showOnIndex, setShowOnIndex] = useState(-1);
    const [solutionChosen, setSolutionChosen] = useState(0);
    const [showChallengeDesc, setShowChallengeDesc] = useState(-1);
    const [projectsArray, setProjectsArray] = useState([]);
    const [isNewChallenge, setIsNewChallenge] = useState(false);
    const [currentUser, setCurrentUser] = useState({});
    const [isThereMore, setIsThereMore] = useState(true);
    const [alreadyFetched, setAlreadyFetched]  = useState(false);

    const allLanguages = ["JavaScript", "TypeScript", "HTML", "CSS", "Python", "Java", "C", "Assembly", "Any", "Binary", "Link"];
    const navigate = useNavigate();
    
    const getChallenges = useCallback(() =>{
        // console.log("Getting some");
        setAlreadyFetched(true);
        fetch(`http://localhost:4000/challenges/details/${challengeName}`, {
            method: "GET",
            headers: {
              "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
            }
          }).then(response => response.json())
            .then(challenges =>{
                // console.log(challenges);
            setIsThereMore(false);
            if(challenges){
                setProjectsArray(challenges);
                return;
            }else{
                console.log("hello 1")
                localStorage.removeItem("CodeChallengeAccessToken");
                showInfo("Session has ended");
                navigate('/')
                return;
            }
        }).catch(error =>{
            localStorage.removeItem("CodeChallengeAccessToken");
            showInfo("Session has ended");
            console.log(error);
            navigate('/')
            return;
        })
    }, [showInfo, navigate, challengeName])

    useEffect(() =>{
        if(!localStorage.getItem("CodeChallengeAccessToken")){
            showInfo("Login to view challenges");
            navigate('/');
        }else if(!alreadyFetched){
            getChallenges()

            fetch(`http://localhost:4000/users/${localStorage.getItem("CodeChallengeUserID")}`, {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
                }
              }).then(response => {
                return response.json() 
                // console.log(response);
                })
                .then(user =>{
                // console.log(user);
                if(user.username){
                    setCurrentUser(user);
                }else{
                    localStorage.removeItem("CodeChallengeAccessToken");
                    localStorage.removeItem("CodeChallengeUserID");
                    showInfo("An error has occured");
                    navigate('/')
                    return;
                }
                //   localStorage.setItem("CodeChallengeAccessToken", CCdata.access_token);
            }).catch(error =>{
                localStorage.removeItem("CodeChallengeAccessToken");
                localStorage.removeItem("CodeChallengeUserID");
                showInfo("An error has occured");
                console.log(error);
                navigate('/')
                return;
            })
        }
    }, [navigate, showInfo, projectsArray, getChallenges, alreadyFetched])

    const finalChallengeHistory = [...projectsArray].map((project, index) =>{
        return(
            <div className='C_H_container' key={index}>
                {/* {console.log(project["solutions"])} */}

                {showOnIndex === index ? <CodeScreen languages={project["languages"]}
                 isNewChallenge={isNewChallenge} setIsNewChallenge={setIsNewChallenge}
                 solution={project["solutions"][solutionChosen]} allLanguages={allLanguages}
                 setShowOnIndex={setShowOnIndex} setShowLoader={setShowLoader} challengeName={project["name"]}
                //  contributer={project["contributers"][project["solutions"][solutionChosen]["contributer"]]}
                currentUser={currentUser}
                 showSuccess={showSuccess} showFail={showFail} showInfo={showInfo}
                 /> : <></>}
                {showChallengeDesc === index ? <ChallengeDescription 
                setShowChallengeDesc={setShowChallengeDesc} description={project["description"]} challengeName={project["name"]}
                /> : <></>}

                <h1 className='C_H_title' onClick={() => setShowChallengeDesc(index)}>
                    {project["name"]}
                </h1>
                <h4>
                    Contributers
                </h4>
                <div className='C_H_contributers'>
                    {[...Object.values(project["contributers"])].map((imageUrl, index) =>{
                        return <img src={imageUrl} alt="contributer" key={index} />
                    })}
                </div>
                <h4>
                    Solutions
                    <FaPlus className='C_H_containerAdd' onClick={() => {
                        setShowOnIndex(index)
                        setIsNewChallenge(true);
                    }}/>
                </h4>
                <ChallengeHistoryList 
                setShowOnIndex={setShowOnIndex} 
                challengeIndex={index}
                 setSolutionChosen={setSolutionChosen}
                 solutions={project["solutions"]} />
            </div>
        )
    })

    // console.log(isThereMore)
    return(
        <div className='C_H_Parent'>
            <div className='C_H_Search'>
                <Search showInfo={showInfo}/>
            </div>

            <InfiniteScroll
                dataLength={projectsArray.length}
                next={getChallenges}
                style={{ display: 'flex', flexDirection: 'column' }} //To put endMessage and loader to the top.
                hasMore={isThereMore}
                loader={<Loader/>}
                endMessage={<p className='endMessage'> </p>}
            >
               {finalChallengeHistory}
            </InfiniteScroll>

            <p className='backToTop' onClick={() =>{
                document.getElementById("navBar").scrollIntoView();    
            }}><FaArrowUp /></p>
            
        </div>
    )
}


export default SearchPage;