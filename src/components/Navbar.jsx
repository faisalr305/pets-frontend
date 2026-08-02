import { useState } from "react";
import { Link } from "react-router";
function Navbar() {
  return (
    <div className="nav">
      <h1>Pets App</h1>
      <Link to="/">Home -</Link>
      <Link to="/all-pets">All Pets -</Link>
      <Link to="/create-pet">Create Pet</Link>
    </div>
  );
}

export default Navbar;
