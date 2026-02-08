import Intro from "../Components/Intro/Intro";
import Projects from "../Components/Projects/Projects";


const Home = ({someChallenges}) =>{
    return(
        <div>
            <Intro />
            <Projects someChallenges={someChallenges}/>
        </div>
    )
}

export default Home;