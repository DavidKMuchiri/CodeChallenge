import Colorful from '../../Pictures/colorful.jpg';
import Mission from './Mission/Mission';
import Word from './Word/Word';
import Person from './Person/Person';
import "./About.css";

const About = () =>{

    let aboutUs = [
        ["David Kamau", "Front End Lead", "Escape the ordinary"], 
    ["Mbuthi Mungai", "Back End Lead", "Tukiwa wote pamoja twaweza"], 
    ["Igadwa Brian", "Design Lead", "Leave a postive impact"]];

    let founders = [
        {
            name: "David Kamau",
            role: "Front End Lead",
            quote: "Escape the ordinary",
            image: "https://res.cloudinary.com/dvpmrlfnu/image/upload/v1679516251/David_ergadm.jpg"
        },
        {
            name: "Igadwa Brian",
            role: "Design Lead",
            quote: "Leave a postive impact",
            image: "https://res.cloudinary.com/dvpmrlfnu/image/upload/v1679516227/Igadwa_kd5fmb.jpg"
        },
        {
            name: "Mbuthi Mungai",
            role: "Back End Lead",
            quote: "Tukiwa wote pamoja twaweza",
            image: "https://res.cloudinary.com/dvpmrlfnu/image/upload/v1679516248/Mbuthi_nlhcat.jpg"
        }
    ]
    
    const personCards = founders.map(person =>{
        return(
            <Person key={person.name} person={person} personImage={person.image} />
        )
    })

    return(
        <div className="about">
            <h1 className="personTitle">About Us</h1>
            {personCards}
            <h1 className="missionTitle">Our Mission</h1>
            <Mission />

            <h1 className="wordTitle">A word from our Co founders</h1>
            <Word Colorful={Colorful} founders={founders}/>
            
        </div>
    )
}


export default About;