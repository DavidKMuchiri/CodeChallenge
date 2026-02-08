import { FaPlus, FaArrowUp } from 'react-icons/fa';
import ChallengeHistoryList from './ChallengeHistoryCardList/ChallengeHistoryCardList';
import {useState, useEffect, useCallback} from 'react';
import CodeScreen from '../CodeScreen/CodeScreen';
import './ChallengeHistory.css';
import NewChallenge from './NewChallenge/NewChallenge';
import ChallengeDescription from './ChallengeDescription/ChallengeDescription';
import Search from '../Search/Search';
import Loader from '../Loader/Loader';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useNavigate } from 'react-router-dom';
import { FaFrownOpen } from "react-icons/fa";

const ChallengeHistory = ({setShowLoader, showInfo, showSuccess, showFail}) =>{

    const [showOnIndex, setShowOnIndex] = useState(-1);
    const [solutionChosen, setSolutionChosen] = useState(0);
    const [showNewChallengeForm, setShowNewChallengeForm] = useState(false);
    const [showChallengeDesc, setShowChallengeDesc] = useState(-1);
    const [projectsArray, setProjectsArray] = useState([]);
    const [isNewChallenge, setIsNewChallenge] = useState(false);
    const [currentUser, setCurrentUser] = useState({});
    const [isThereMore, setIsThereMore] = useState(true);
    const [challengeCounter, setChallengeCounter] = useState(5);
    const allLanguages = ["JavaScript", "TypeScript", "HTML", "CSS", "Python", "Java", "C", "Assembly", "Any", "Binary", "Link"];
    const navigate = useNavigate();
    const [apkLink, setApkLink] = useState("#");
    
    const getChallenges = useCallback(() =>{
        // console.log("Getting some");
        fetch(`http://localhost:4000/challenges/${challengeCounter}`, {
            method: "GET",
            headers: {
              "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
            }
          }).then(response => response.json())
            .then(challenges =>{
            if(challenges){
                let tempArray = [].concat(projectsArray);
                tempArray = tempArray.concat(challenges);

                if(challenges.length < 5){
                    setIsThereMore(false);
                }
                setProjectsArray(tempArray);
                setChallengeCounter(challengeCounter + 5);
                return;
            }else{
                localStorage.removeItem("CodeChallengeAccessToken");
                console.log("I removed the token", 1);
                showInfo("Session has ended");
                navigate('/')
                return;
            }
        }).catch(error =>{
            localStorage.removeItem("CodeChallengeAccessToken");
            showInfo("An error has occured");
            console.log("I removed the token", 2);
            console.log(error, 2);
            navigate('/')
            return;
        })
    }, [challengeCounter, showInfo, projectsArray, navigate])

    useEffect(() =>{
        if(!localStorage.getItem("CodeChallengeAccessToken")){
            showInfo("Login to view challenges");
            navigate('/');
        }else if(projectsArray.length < 1){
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
                console.log(error, 1);
                navigate('/')
                return;
            })
        }
    }, [navigate, showInfo, setShowLoader, getChallenges, projectsArray])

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

    return(
        <div className='C_H_Parent'>
            {currentUser && currentUser["type"] && currentUser["type"][0] !== "guest" ? <div className='C_H_Button'>
                <button onClick={() => setShowNewChallengeForm(!showNewChallengeForm)}>New Challenge</button>
            </div> : <></>}
            {showNewChallengeForm ? <NewChallenge allLanguages={allLanguages} 
            setShowNewChallengeForm={setShowNewChallengeForm} currentUser={currentUser}
            showSuccess={showSuccess} showFail={showFail} setShowLoader={setShowLoader} showInfo={showInfo} /> : <></>}
            <div className='C_H_Search'>
                <Search showInfo={showInfo}/>
            </div>
            <InfiniteScroll
                dataLength={projectsArray.length}
                next={getChallenges}
                style={{ display: 'flex', flexDirection: 'column' }} //To put endMessage and loader to the top.
                hasMore={isThereMore}
                loader={<Loader/>}
                endMessage={<p className='endMessage'>No more challenges <FaFrownOpen className='endMessageEmoji'/></p>}
            >
               {finalChallengeHistory}
            </InfiniteScroll>

            <p className='backToTop' onClick={() =>{
                document.getElementById("navBar").scrollIntoView();    
            }}><FaArrowUp /></p>
            
        </div>
    )
}


export default ChallengeHistory;