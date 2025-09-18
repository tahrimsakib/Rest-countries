import React, { use } from "react";
import Country from "../Country/country";

const Countries = ({ Countriespromise }) => {
  const countriesData = use(Countriespromise);
  const countries = countriesData.countries;

  return (
    <div>
      <h1>In the countries:{countries.length}</h1>
      {countries.map((country) => (
        <Country country={country}></Country>
      ))}
    </div>
  );
};

export default Countries;
