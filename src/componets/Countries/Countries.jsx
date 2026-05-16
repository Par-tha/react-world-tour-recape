import { useEffect, useState } from "react";
import Country from "../Country/Country";
import './Countries.css'

const Countries = () => {
    const [countries, setCountries] = useState([])
    const [vistedCountries, setVisitedCountries] = useState([])
    const [visitedFlags, setVisitedFlags] = useState([])

    useEffect(() => {
        fetch('https://studies.cs.helsinki.fi/restcountries/api/all')
            .then(res => res.json())
            .then(data => setCountries(data))
            
    }, [])

    const handleVisitedCountries = country =>{
        const newVisitedCountries = [...vistedCountries, country];
        setVisitedCountries(newVisitedCountries)
    }

    const handleVisitedFlags = flag =>{
        const newVisitedFlags = [...visitedFlags, flag]
        setVisitedFlags(newVisitedFlags)
    }

    return (
        <div>
            <h3>Countries : {countries.length}</h3>
            {/* visted countries */}
            <div>
                <h5>Visited Countries: {vistedCountries.length}</h5>
                <ul>
                    {
                        vistedCountries.map(country => <li key={country.cca3}>{country.name.common}</li>)
                    }
                </ul>
                <div className="flag-container">
                    {
                        visitedFlags.map(flag => <img src={flag}></img>)
                    }
                </div>
            </div>
            {/* display countries */}
            <div className="country-container">
                {
                    countries.map(country => <Country 
                        key={country.cca3} 
                        handleVisitedCountries = {handleVisitedCountries}
                        handleVisitedFlags ={handleVisitedFlags}
                        country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;