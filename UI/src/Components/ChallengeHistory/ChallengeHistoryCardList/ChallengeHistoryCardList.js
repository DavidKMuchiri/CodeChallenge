import ChallengeHistoryCard from '../ChallengeHistoryCard/ChallengeHistoryCard';
import './ChallengeHistoryCardList.css';

const ChallengeHistoryCardList = ({setShowOnIndex, setSolutionChosen, challengeIndex, solutions}) =>{
    
    const finalCardList = [...solutions].map((solution, index) =>{
        return <ChallengeHistoryCard key={index} 
        solution={solution}
        setShowOnIndex={setShowOnIndex} 
        setSolutionChosen={setSolutionChosen} solutionIndex={index} challengeIndex={challengeIndex} />
    })

    return(
        <div className='C_H_cardListContainer'>
            <div className='C_H_cardsContainer'>
                {finalCardList}
            </div>
        </div>
     
    )
}

export default ChallengeHistoryCardList;