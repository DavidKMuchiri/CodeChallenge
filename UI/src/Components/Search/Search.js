import { useState } from 'react';
import { AiOutlineSearch } from 'react-icons/ai'
import { useNavigate, Link } from 'react-router-dom';
import './Search.css';

const Search = ({showInfo}) =>{
    const navigate = useNavigate();

    const [searchInput, setSearchInput] = useState("");
    const [challengesFound, setChallengesFound] = useState([]);
    let controller = new AbortController();
    // const signal = controller.signal;

    const fetchData = async (input) => {
        try {
              // Cancel the previous fetch request
            controller.abort();
          
              // Create a new AbortController for the new fetch request
              controller = new AbortController();
              const newSignal = controller.signal;
          
              const response = await fetch(`http://localhost:4000/challenges/search/${input}`, {
                method: 'GET', // or 'POST' or other HTTP method
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${localStorage.getItem("CodeChallengeAccessToken")}`, // Include your authorization token here
                },
                signal: newSignal,
              });
          
              const data = await response.json();
          
              // Process the data as needed
            //   console.log(data);
              return data;
            } catch (error) {
              if (error.name === 'AbortError') {
                // console.log('Fetch aborted');
              } else {
                localStorage.removeItem("CodeChallengeAccessToken");
                showInfo("Session has ended");
                console.log(error);
                navigate('/')
                console.error('Error during fetch:', error);
              }
            }
          };

    const onSearch = async (event) =>{
        let inputString = event.target.value.trim();
        // if(inputString.length < 1){
        //   inputString = "a";
        // }
        setSearchInput(inputString);
        // console.log(inputString.trim());

        if(inputString){

        try {
            // Assuming fetchData returns a promise that resolves to the data
            const data = await fetchData(inputString);
            // console.log("data 2", data);
        
            // Set the state with the resolved data
            setChallengesFound(data);
          } catch (error) {
            localStorage.removeItem("CodeChallengeAccessToken");
            showInfo("Error fetching data");
            console.log(error);
            navigate('/')
            console.error('Error fetching data:', error);
          }
        }
    }

    // console.log(searchInput,challengesFound);

    return(
        <div className="searchContainer">
            <div className="search">
                <div className='searchInput'>
                    <input type="text" onChange={onSearch} placeholder='Type a search keyword' />
                    <AiOutlineSearch className='searchIcon'/>
                </div>
                <div>
                    {searchInput.length > 0 ? [...challengesFound].map((challenge, index) =>{
                        
                        return <p key={index}><Link to={`${challenge["name"]}`}>{challenge["name"]}</Link></p>
                    }).slice(0, 6) : <></>}
                </div>
            </div>
        </div>
    )
}

export default Search;