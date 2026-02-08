import CardList from './ProjectCardList/CardList';
import './Projects.css';

const Projects = ({someChallenges}) =>{

    return(
        <div className='projectsContainer'>
            <h1 className='projectsHeading'>
                What we've done so far<b>:</b>
                <p className='projectsLineBreak'></p>
            </h1>
            <CardList someChallenges={someChallenges}/>
        </div>
    )
}

export default Projects;