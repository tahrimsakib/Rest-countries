import { Suspense } from "react";
import "./App.css";
import Countries from "./components/Countries/Countries";

const Countriespromise = fetch(
  "https://openapi.programming-hero.com/api/all"
).then((res) => res.json());

function App() {
  return (
    <>
      <Suspense fallback={<h1>hara bhai...</h1>}>
        <Countries Countriespromise={Countriespromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
