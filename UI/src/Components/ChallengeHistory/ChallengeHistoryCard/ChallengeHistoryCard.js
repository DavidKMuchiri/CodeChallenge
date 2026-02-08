import './ChallengeHistoryCard.css';
// import coding1 from '../../../Pictures/coding1.jpg';
// import winnerIcon from '../../../Resources/WinnerIcon.png';


const ChallengeHistoryCard = ({challengeIndex, solution, solutionIndex, setShowOnIndex, setSolutionChosen}) =>{


    return(
        <div className='C_H_cardMainContainer' onClick={() =>{
            setSolutionChosen(solutionIndex);
            setShowOnIndex(challengeIndex);

        }}>
            <div className='C_H_cardImageBorder'>
            </div>
            <div className='C_H_cardContainer'>
            
            <div className='C_H_cardImageContainer'>
                
                <img className='C_H_cardImage' src={solution["imageURL"]} alt="coding screen" />

            </div>
            <p className='C_H_cardDescription'>
                <b className='C_H_cardDesSolutions'>{solution["username"]}</b>  <br />
                {/* <b className='C_H_cardDesContributer'>by @contributer Y</b> */}
            </p>
            <div className='C_H_cardIconsContainer'>
                {/* <img className='C_H_cardWinnerIcon' src={winnerIcon} alt="winner" /> */}
            </div>
        </div>

        </div>
     
    )
}

export default ChallengeHistoryCard;