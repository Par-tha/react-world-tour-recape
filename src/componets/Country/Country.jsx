import { useState } from 'react';
import './Country.css'
const Country = ({country, handleVisitedCountries, handleVisitedFlags}) => {
    const {name, region, capital, flags, population} = country 

    const [visited, setVisited] = useState(false)

    const handleVisited = () =>{
        setVisited(!visited)
    }

    const passWithParams = () =>{
        handleVisitedCountries(country)
    }
    return (
        <div className={`box ${visited && 'visited'}`}>
            <h3>Name : {name?.common} </h3>
            <img src={flags.png} alt="" />
            <h4>Continental: {region}</h4>
            <p>Capital: {capital}</p>
            <p>Population: {population}</p>
            <button onClick={passWithParams}>Mark visited</button><br />
            <button onClick={()=> handleVisitedFlags(country.flags.png)}>Visted Flag</button> <br />
            <button onClick={handleVisited}>{visited ? 'Visited' : 'Going'}</button>
            {visited ? 'I have visited' : 'I want to visit'}
        </div>
    );
};

export default Country;