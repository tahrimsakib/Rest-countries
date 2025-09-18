import React from "react";

const Country = ({ country }) => {
  const language = (Object.values(country.languages.languages)[0]);
  const language2 = (Object.values(country.languages.languages)[1]);

  return (
    <div>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>Name : {country.name.common}</h3>
      <h3>Capital : {country.capital.capital[0]}</h3>
      <h5>languages : {language} </h5>
      <h5>languages2 : {language2} </h5>
    </div>
  );
};

export default Country;
