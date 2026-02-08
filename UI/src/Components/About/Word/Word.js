import './Word.css';

const Word = ({founders}) =>{

    const wordCards = founders.map(person =>{
        return(
            <div className='aboutWord' key={person.name}>
                <img className='aboutWordImage' src={person.image} alt="Founder"/>
                <div className='aboutWordDetails'>
                    <h2>{person.name}</h2>
                    <p className='aboutWordLineBreak'></p>
                    <p className='aboutWordStatement'>
                        "{person.quote}"
                    </p>
                </div>
            </div>
        )
    })

    return(
        <div className='aboutWordContainer'>
            {wordCards}
        </div>
    )
}

export default Word;