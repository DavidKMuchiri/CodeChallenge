import Card from '../ProjectCard/Card';
import './CardList.css';



const CardList = ({someChallenges}) =>{

    let projectArray = [{name: "challenge 1"}, {name: "challenge 2"}, {name: "challenge 3"}];
    let tempArray = [];
    
    if(!someChallenges || someChallenges.length < 1){
        tempArray = projectArray;
    }else{
        tempArray = someChallenges;
    }
    const finalCardList = [...tempArray].map((project, index) =>{
        if(index < 3){
            return <Card key={index} challengeName={project["name"]}/>
        }else{
            return ""
        }
    })

    return(
        <div className='cardListContainer'>
            <div className='cardsContainer'>
                {finalCardList}
            </div>
        </div>
     
    )
}

export default CardList;