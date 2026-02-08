import { useState, useEffect } from 'react';
import { BiSolidPencil } from 'react-icons/bi';
import noImage from '../../Pictures/no-image.jpg';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierCaveDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import { useNavigate } from 'react-router-dom';
import './CodeScreen.css';


const CodeScreen = ({setShowOnIndex, 
  setShowLoader, languages, solution, allLanguages,
  challengeName, isNewChallenge, showFail, currentUser,
  setIsNewChallenge, showSuccess, showInfo}) => {

   const [isEditing, setIsEditing] = useState(false);
   const [selectedImage, setSelectedImage] = useState("");
   const [tabChosen, setTabChosen] = useState(languages[0]);
   const [code, setCode] = useState({})
   const [imageHasChanged, setImageHasChanged] = useState(false);
   const [solutionContributer, setSolutionContributer] = useState({})
   const [anyLanguage, setAnyLanguage] = useState("");
  //  const [anyCode, setAnyCode] = useState(``);

   const navigate = useNavigate();

  //  console.log(code);

     useEffect(() =>{
      if(!localStorage.getItem("CodeChallengeAccessToken")){
        showInfo("Login to view challenges");
        navigate('/');
      }

      if(isNewChallenge){
        let obj = {}

        for (const language of languages) {
          obj[language] = "";
        }

        setSelectedImage("");
        setCode(obj);
        setSolutionContributer(currentUser);
        
      }else{
          setSelectedImage(solution["imageURL"]);
          setCode(solution["code"]);
          fetch(`http://localhost:4000/users/${solution["contributer"]}`, {
            method: "GET",
            headers: {
              "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
            }
          }).then(response => response.json())
            .then(contributer =>{
            if(contributer.username){
                setSolutionContributer(contributer);
                // setSelectedImage()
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
            navigate('/')
            return;
        })
      }

      
     }, [isNewChallenge, languages, showInfo, navigate, currentUser, solution])

    const handleAnyLanguage = (codeObj) =>{
      let tempObj = {...codeObj};

      if(codeObj["Any"] && codeObj["Any"].length > 0){

        tempObj[`${anyLanguage}`] = tempObj["Any"];
  
        delete tempObj["Any"];

      }else{
        delete tempObj["Any"];
      }
      
      return tempObj;
    }

   const handleImageChange = (e) => {
     const file = e.target.files[0];
 
     if(file){
       const reader = new FileReader();
       reader.onload = (e) => {
         setSelectedImage(e.target.result);
         setImageHasChanged(true);
       };
       reader.readAsDataURL(file);
     } else {
       setSelectedImage(null);
     }
   };


   const handleUpload = () =>{
    // console.log("click")
    setShowLoader(true);

    if(!localStorage.getItem("CodeChallengeAccessToken")){
      showInfo("Login to access solutions");
      navigate('/');
    }

    if(isNewChallenge){
      if(languages.includes("Any") && code["Any"].length > 0){
        showInfo("Please choose a language");
        return;
      }
      if(imageHasChanged){
        fetch("http://localhost:4000/challenges/uploadImage", {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
          },
          body: JSON.stringify({ image: selectedImage }),
        }).then(response => {
          return response.json();
        }).then(cloudinaryData => {
          // console.log(cloudinaryData);
          fetch("http://localhost:4000/challenges/addSolution", {
            method: "POST",
            headers: {
              'Content-Type': 'application/json',
              "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
            },
            body: JSON.stringify(
              { 
                imageURL: cloudinaryData.url,
                contributer: solutionContributer["userID"],
                challengeName: challengeName,
                code: handleAnyLanguage(code)
              }
              ),
          }).then(response => {
            return response.json();
          }).then(data =>{
              if(data.contributer){
                showSuccess("Solution uploaded successfully");
              }else{
                showFail(`Error! ${data.message}`);
                navigate("/challenges");
              }
          }).catch(error =>{
              showFail("An error occured");
              navigate("/challenges");

          })

          // {url: 'https://res.cloudinary.com/dvpmrlfnu/image/upload/v1698539240/se4bg9pcypbehe3sqvyc.jpg'}
          // console.log(data);
        })
      }else{
      fetch("http://localhost:4000/challenges/addSolution", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
        },
        body: JSON.stringify(
          { 
            contributer: solutionContributer["userID"],
            challengeName: challengeName,
            code: handleAnyLanguage(code)
          }
          ),
      }).then(response => {
        return response.json();
      }).then(data =>{
          if(data.contributer){
            showSuccess("Solution uploaded successfully");
          }else{
            showFail(`Error! ${data.message}`);
            navigate("/challenges");
          }
      }).catch(error =>{
          showFail("An error occured");
          navigate("/challenges");
      })
    }
  }else{
      if(imageHasChanged){
        fetch("http://localhost:4000/challenges/uploadImage", {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
          },
          body: JSON.stringify({ image: selectedImage }),
        }).then(response => {
          return response.json();
        }).then(cloudinaryData => {
          fetch(`http://localhost:4000/challenges/updateSolution/${solution["id"]}`, {
            method: "PUT",
            headers: {
              'Content-Type': 'application/json',
              "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
            },
            body: JSON.stringify(
              { 
                imageURL: cloudinaryData.url,
                contributer: solutionContributer["userID"],
                challengeName: challengeName,
                code: code
              }
              ),
          }).then(response => {
            return response.json();
          }).then(data =>{
              if(data.contributer){
                showSuccess("Solution updated successfully");
              }else{
                showFail(`Error! ${data.message}`);
                navigate("/challenges");
              }
          }).catch(error =>{
              showFail("An error occured");
              navigate("/challenges");
          })

          // {url: 'https://res.cloudinary.com/dvpmrlfnu/image/upload/v1698539240/se4bg9pcypbehe3sqvyc.jpg'}
          // console.log(data);
        })
      }else{
        fetch(`http://localhost:4000/challenges/updateSolution/${solution["id"]}`, {
        method: "PUT",
        headers: {
          'Content-Type': 'application/json',
          "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
        },
        body: JSON.stringify(
          { 
            contributer: solutionContributer["userID"],
            challengeName: challengeName,
            code: code
          }
          ),
      }).then(response => {
        return response.json();
      }).then(data =>{
          if(data.contributer){
            showSuccess("Solution updated successfully");
          }else{
            showFail(`Error! ${data.message}`);
            navigate("/challenges");
          }
      }).catch(error =>{
          showFail("An error occured");
          navigate("/challenges");
      })
    }
  }
    setShowOnIndex(-1)

   }

   return(
    <div className='codeScreenContainer'>
         <div className='codeScreen'>
            <div className='codeScreenHeading'>
               <h2>{challengeName}</h2>
               {solutionContributer["userID"] === currentUser["userID"] ? <p onClick={() => setIsEditing(!isEditing)}><BiSolidPencil /> Edit</p> : <p> </p>}
               <p className='codeScreenCancel' onClick={() =>{
                setShowOnIndex(-1)
                setIsNewChallenge(false);
               }}>X</p>
               </div>
               <div className='codeScreenPerson'>
                  <div>
                     <h3>Contributer</h3>
                     <p>{solutionContributer["username"]}</p>
                  </div>   
                  <img src={solutionContributer["imageUrl"]} alt="Contributer" />
               </div>
               {isEditing ?
               <div className='codeScreenUpload'>
                  <div>
                     <label htmlFor="file-input">
                        <img src={selectedImage ? selectedImage : noImage} alt="screenshot uploaded" />
                        <input type="file" id="file-input" accept="image/*" onChange={handleImageChange} />
                        <p>click to upload screenshot <br />(optional)</p>
                     </label>
                  </div>
                  <div className='codeScreenUploadButton'>
                     <button onClick={handleUpload}>Upload</button>
                  </div>
              </div>
              : <></>}
            <div className='codeScreenTab'>

              {isNewChallenge ? [...languages].map((language, index) =>{
                  if(language === "Any" && isEditing){
                    return <select key={index} name="cars" id="cars" defaultValue={'DEFAULT'} onClick={() =>{
                      setTabChosen("Any")
                    }} onChange={(event) => {
                      setAnyLanguage(event.target.value);
                    }}
                    className={tabChosen === "Any" ? "selectChosen" : ""}
                    >
                        <option value="DEFAULT" disabled>Select your option</option>
                      {[...allLanguages].map((language, index) =>{
                          if(language !== "Any"){
                            return <option key={index} value={`${language}`}>{language}</option>
                          }else{
                            return null
                          }
                      })}
                    </select>
                  }else{
                    return <p key={index} className={tabChosen === language ? "codeScreenTabChosen" : ""} 
                    onClick={() => setTabChosen(language)}>{language}</p>
                  }
              })
              : [...Object.keys(solution["code"])].map((language, index) =>{
                return <p key={index} className={tabChosen === language ? "codeScreenTabChosen" : ""} 
                onClick={() => setTabChosen(language)}>{language}</p>
              })}

            </div>
            <div className='codeScreenCode'>
              {isEditing ? <textarea name="" id="" cols="30" rows="10" value={code[tabChosen] ? code[tabChosen] : ``} 
                onChange={(event) => {
                  let temporary = {...code};
                  temporary[tabChosen] = event.target.value
                  setCode(temporary);
                }}
              ></textarea>
              :
               <SyntaxHighlighter className='codeScreenSyntax' language="javascript" style={atelierCaveDark}>
                  {code[tabChosen] ? code[tabChosen] : ``}
               </SyntaxHighlighter>
              }
            </div>
         </div>
    </div>
   )
}


export default CodeScreen;