import './Person.css';

const Person = ({person, personImage}) =>{
    return(
        <div className="aboutPerson">
            <div className='aboutPersonImage'>
                <img src={personImage} alt="" />
            </div>
            <div className='aboutPersonDetailsCont'>
                <div className='aboutPersonDetails'>
                    <h1 className='aboutPersonName'>{person.name}</h1>
                    <p className='aboutPersonLineBreak'></p>
                    <p className='aboutPersonLead'>{person.role}</p>
                    <p className='aboutPersonContribution'>Co Founder</p>
                </div>
            </div>
        </div>
    )
}

export default Person;