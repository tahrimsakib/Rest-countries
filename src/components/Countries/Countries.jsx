import React, { use, useState } from "react";
import Country from "../Country/country";
import "./countries.css";

const Countries = ({ Countriespromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);

  const handlevisitedCountries = (country) => {
    const newVisited = [...visitedCountries, country]
    setVisitedCountries(newVisited)
  };

  const countriesData = use(Countriespromise);
  const countries = countriesData.countries;

  return (
    <div>
      <h1>In the countries:{countries.length}</h1>
      <h2>visited country : {visitedCountries.length} </h2>
      <div className="countries">
        {countries.map((country) => (
          <Country
            country={country}
            handlevisitedCountries={handlevisitedCountries}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
