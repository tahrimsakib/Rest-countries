import React, { use } from "react";
import Country from "../Country/country";
import "./countries.css"

const Countries = ({ Countriespromise }) => {
  const countriesData = use(Countriespromise);
  const countries = countriesData.countries;

  return (
    <div>
      <h1>In the countries:{countries.length}</h1>
      <div className="countries">
        {countries.map((country) => (
          <Country country={country}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
