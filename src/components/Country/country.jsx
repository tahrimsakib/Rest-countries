import React from "react";
import "./country.css";

const Country = ({ country }) => {
  const language = Object.values(country.languages.languages)[0];

  return (
    <div className="country">
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>Name : {country.name.common}</h3>
      <h3>Capital : {country.capital.capital[0]}</h3>
      <h5>languages : {language} </h5>
      <h4>
        area: {country.area.area}{" "}
        {country.area.area > 30000 ? "big country" : "small country"}{" "}
      </h4>
    </div>
  );
};

export default Country;
