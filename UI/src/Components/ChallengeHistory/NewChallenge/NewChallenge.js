import { useState, useEffect } from 'react';
import './NewChallenge.css';
// import colorful from '../../../Pictures/colorful.jpg';
import { useNavigate } from 'react-router-dom';

const NewChallenge = ({setShowNewChallengeForm, setShowLoader, showInfo, showFail, currentUser, showSuccess, allLanguages}) =>{
    // const languages = ["JavaScript", "TypeScript", "HTML", "CSS", "Python", "Java", "C", "Assembly", "Any", "Binary", "Link"];
    const [chosenLanguages, setChosenLanguages] = useState([]);
    // const [challengeDate, setChallengeDate] = useState('');
    const [challengeDescription, setChallengeDescription] = useState('');
    const [challengeName, setChallengeName] = useState("");

   const navigate = useNavigate();

   useEffect(() =>{
        setChosenLanguages([allLanguages[0]])
   }, [allLanguages])

    const onclickLanguage = (language) =>{
        if(chosenLanguages.includes(language) && typeof chosenLanguages === 'object'){
            let tempArray = chosenLanguages.filter(item => item !== language);
            setChosenLanguages(tempArray);
        }else{
            setChosenLanguages([...chosenLanguages, language]);
        }
    }

    const handleUpload  = () =>{
        setShowLoader(true);

        if(!localStorage.getItem("CodeChallengeAccessToken")){
            showInfo("Login to view challenges");
            navigate('/');
        }

        if(challengeName.length < 1){
            showInfo("Challenge name is required");
            return;
        }else if(chosenLanguages.length < 1){
            showInfo("Choose languages for the challenge");
            return;
        }else if(challengeDescription.length < 1){
            showInfo("Challenge question is required");
            return;
        }

        fetch("http://localhost:4000/challenges/createChallenge", {
            method: "POST",
            headers: {
              'Content-Type': 'application/json',
              "Authorization": "Bearer " + localStorage.getItem("CodeChallengeAccessToken")
            },
            body: JSON.stringify(
              { 
                name: challengeName.replace(/\s+/g, ' ').trim(),
                description: challengeDescription.replace(/\s+/g, ' ').trim(),
                languages: chosenLanguages
              }
              ),
          }).then(response => {
            return response.json();
          }).then(data =>{
            // console.log(data)
              if(data.name){
                showSuccess("Challenge created successfully");
              }else{
                showFail(`Error! ${data.message}`);
                navigate("/challenges");
              }
          }).catch(error =>{
              showFail("An error occured");
              navigate("/challenges");
          })

          setShowNewChallengeForm(false)
    }
    // console.log(chosenLanguages);
    return(
        <div className='newChallengeContainer'>
            <div className='newChallenge'>
                <div className='newChallengeIntro'>
                    <div className='newChallengeIntroPerson'>
                        <div>
                            <h3>Admin</h3>
                            <p>David Kamau</p>
                        </div>   
                        <img src={currentUser["imageUrl"]} alt="Admin" />
                    </div>
                    <h2>New Challenge</h2>
                    <p onClick={() => setShowNewChallengeForm(false)} className='newChallengeCancel'>X</p>
                </div>
                <div className='newChallengeQuestion'>
                    <h3>Challenge Name</h3>
                    <input type="text" onChange={(event) => setChallengeName(event.target.value)} />
                </div>
                <div className='newChallengeDetails'>
                    <div className='newChallengeLanguages'>
                        <h3>Languages</h3>
                        {[...allLanguages].map(language =>{
                            if(chosenLanguages.includes(language)){
                                return <p key={language} className='newChallengeLanguagesChosen'
                                onClick={() => onclickLanguage(language)}>{language}</p>
                            }else{
                                return <p className='newChallengeLanguagesNormal' key={language} onClick={() => onclickLanguage(language)}>{language}</p>
                            }
                        })}
                    </div>
                    <div className='newChallengeDate'>
                        {/* <input type="date" value={challengeDate} onInput={(event) => setChallengeDate(event.target.value)}/> */}
                    </div>
                </div>
                <div className='newChallengeDescription'>
                    <h3>Question</h3>
                    <textarea onInput={(event) => setChallengeDescription(event.target.value)} name="" id="" cols="100" rows="5"></textarea>
                </div>
                <div className='newChallengeButton'>
                    <button onClick={handleUpload}>Upload Challenge</button>
                </div>
            </div>
        </div>
    )
}

export default NewChallenge;