import './Card.css';
import coding1 from '../../../Pictures/coding1.jpg';
// import winnerIcon from '../../../Resources/WinnerIcon.png';
// import moreInfoIcon from '../../../Resources/MoreInfoIcon.png';


const Card = ({challengeName}) =>{

    return(
        <div className='cardMainContainer'>
            <div className='cardImageBorder'>
            </div>
            <div className='cardContainer'>
            
            <div className='cardImageContainer'>
                
                <img className='cardImage' src={coding1} alt="coding screen" />

            </div>
            <p className='cardDescription'>
                {challengeName}
            </p>
            {/* <div className='cardIconsContainer'>
                <img className='cardWinnerIcon' src={winnerIcon} alt="winner" />
                <img className='cardMoreInfoIcon' src={moreInfoIcon} alt="more info" />
            </div> */}
        </div>

        </div>
     
    )
}

export default Card;