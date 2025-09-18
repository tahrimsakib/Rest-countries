import React, { useState } from "react";
import "./country.css";

const Country = ({ country, handlevisitedCountries }) => {
  const language = Object.values(country.languages.languages)[0];
  // console.log(handlevisitedCountries);
  const [visited, setVisited] = useState(false);

  const clicked = () => {
    // if(visited){
    //   setVisited(false)
    // }else{
    //   setVisited(true)
    // }

    setVisited(visited ? false : true);
    handlevisitedCountries(country);
  };

  return (
    <div className={`country ${visited && "country-visited"}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>Name : {country.name.common}</h3>
      <h3>Capital : {country.capital.capital[0]}</h3>
      <h5>languages : {language} </h5>
      <h4>
        area: {country.area.area}{" "}
        {country.area.area > 30000 ? "big country" : "small country"}{" "}
      </h4>
      <button onClick={clicked}>{visited ? "Visited" : "Not Visited"}</button>
    </div>
  );
};

export default Country;
