import React, { use } from "react";

const Countries = ({ Countriespromise }) => {
  const countriesData = use(Countriespromise);
  const coun = countriesData.countries;
  console.log(coun);

  return (
    <div>
      <h1>In the countries</h1>
    </div>
  );
};

export default Countries;
