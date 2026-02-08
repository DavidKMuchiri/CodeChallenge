import './ChallengeDescription.css';

const ChallengeDescription = ({setShowChallengeDesc, description, challengeName}) =>{

    return(
        <div className='challengeDescriptionContainer'>
            <div className='challengeDescription'>
                <p onClick={() => setShowChallengeDesc(-1)}>X</p>
                <h2>{challengeName}</h2>
                <p>
                    {description}
                </p>
            </div>
        </div>
    )
}

export default ChallengeDescription;