import { useEffect, useState } from 'react';
import Footer from './Components/Footer/Footer';
import Header from './Components/Header/Header';
import { Route, Routes } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import Home from './Pages/Home';
import Challenges from './Pages/Challenges';
import AboutPage from './Pages/AboutPage';
import JoinPage from './Pages/JoinPage';
import Loader from './Components/Loader/Loader';
import './App.css';
import SearchPage from './Pages/SearchPage';


function App(){

  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [someChallenges, setSomeChallenges] = useState([]);
  // const [githubAccessToken, setGithubAccessToken] = useState("");

  const showSuccess = (message) =>{
    setShowLoader(false);
    toast.success(message , {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      });
  }

  const showInfo = (message) =>{
    setShowLoader(false);
    toast.info(message, {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  }

  const showFail = (message) =>{
    setShowLoader(false);
    toast.error(message, {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  }

  // console.log(decode(localStorage.getItem("githubAccessToken")))
  
  useEffect(() =>{
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const codeParam = urlParams.get("code");
    // console.log(codeParam);
    setShowLoader(true);

    fetch(`http://localhost:4000/challenges/some/5`, {
      method: "GET",
      // headers: {
      //   "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
      // }
    }).then(response => response.json())
      .then(challenges =>{
      if(challenges){
          setSomeChallenges(challenges);
          return;
      }
    }).catch(error =>{
        console.log(error);
        return;
    })
    if(codeParam && (localStorage.getItem("CodeChallengeAccessToken") === null)){
      // fetch("loca")
      async function getAccessToken(){
        // setIsLoggedIn(true);
        await fetch("http://localhost:4000/auth/getGithubToken?code=" + codeParam, {
          method: "GET"
        }).then(response => response.json())
        .then(data =>{
          // console.log(data);
          if(data.access_token){

            fetch("http://localhost:4000/auth/getUserData", {
              method: "GET",
              headers: {
                "Authorization": "Bearer " + data.access_token
              }
            }).then(response =>response.json())
            .then(CCdata =>{
                if(CCdata.access_token){
                  localStorage.setItem("CodeChallengeAccessToken", CCdata.access_token);
                  localStorage.setItem("CodeChallengeUserID", CCdata.userID);
                  showSuccess("Welcome")
                  setShowLoader(false);
                }else{
                  showFail("Error trying to login");
                  setShowLoader(false);

                }
            })
          }else{
            showFail("Try to login again")
            setShowLoader(false);
          }
        })
      }
      getAccessToken()
    }else{
      setShowLoader(false);
    }


  }, [])

  // console.log(showLoader);

  return(
      <div className='app'>
        {showLoader ? <Loader /> : <></>}
        {/* <button onClick={() => {
          setShowLoader(true);
          setTimeout(() => {
            setShowLoader(false);
          }, 3000);
        }}>Test</button> */}
        <ToastContainer />
        <Header />
        <Routes>
          <Route path='/' element={<Home someChallenges={someChallenges}/>} />
          <Route path="/join" element={<JoinPage />}>
              <Route path='github' element={<JoinPage />}/>
          </Route>
          <Route path='/challenges' element={<Challenges 
          showInfo={showInfo} showSuccess={showSuccess} setShowLoader={setShowLoader}
          showFail={showFail}/>} />
          <Route path='/challenges/:challengeName' element={<SearchPage setShowLoader={setShowLoader} showInfo={showInfo} showSuccess={showSuccess} showFail={showFail} />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='*' element={<></>} />
        </Routes>
        <Footer someChallenges={someChallenges}/>
      </div>
  )
}


export default App;
