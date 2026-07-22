import React from "react";
import { useState } from "react";
import "./App.css";
import Button from "./components/Button";
import Navbar from "./components/Navbar";
import Formm from "./components/Formm";

const Train = () => {
  let owner = "Ayomide";

  const [no, setno] = useState(0);

  const increase = () => {
    setno(no + 1);
  };

  const shout = () => {
    alert("HI");
  };

  return (
    <>
      <Navbar />
      <h1>We are in class learning React JS</h1>
      <h1>{owner}</h1>
      <Button title="delete" color="btn-outline-success" func={shout} />
      <Button title="danger" color="btn-outline-danger" />
      <Button title="run o" color="btn-outline-primary" />

      <h1>{no}</h1>
      <button onClick={increase}>Increase</button>

      <Formm />
    </>
  );
};

export default Train;
