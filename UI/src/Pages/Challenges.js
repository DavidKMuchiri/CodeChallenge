import ChallengeHistory from "../Components/ChallengeHistory/ChallengeHistory";


const Challenges = ({setShowLoader, showInfo, showSuccess, showFail}) =>{
    return(
        <div>
            <ChallengeHistory showFail={showFail} setShowLoader={setShowLoader} showInfo={showInfo} showSuccess={showSuccess}/>
        </div>
    )
}

export default Challenges;