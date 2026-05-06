import React, { useState } from "react";
import "./App.css";

function App() {

  const [city, setCity] = useState("");
  const [locality, setLocality] = useState("");
  const [area, setArea] = useState("");

  const [landId, setLandId] = useState("");
  const [newOwner, setNewOwner] = useState("");

  const [result, setResult] = useState("");

  const [lands, setLands] = useState([]);

  function generateHash() {
    return (
      Math.random().toString(36).substring(2) +
      Date.now().toString(36)
    );
  }

  function registerLand() {

    if (!city || !locality || !area) {
      alert("Please fill all fields");
      return;
    }

    const newLand = {
      id: lands.length,
      owner: "0x123456789ABCDEF",
      city,
      locality,
      area,
      timestamp: new Date().toLocaleString(),
      hash: generateHash(),
    };

    setLands([...lands, newLand]);

    alert("Land Registered Successfully!");

    setCity("");
    setLocality("");
    setArea("");
  }

  function transferOwnership() {

    const updatedLands = lands.map((land) => {

      if (land.id == landId) {

        return {
          ...land,
          owner: newOwner,
          timestamp: new Date().toLocaleString(),
          hash: generateHash(),
        };

      }

      return land;

    });

    setLands(updatedLands);

    alert("Ownership Transferred Successfully!");
  }

  function getLand() {

    const land = lands.find((l) => l.id == landId);

    if (!land) {
      setResult("Land not found");
      return;
    }

    setResult(`

Land ID: ${land.id}

Owner: ${land.owner}

City: ${land.city}

Locality: ${land.locality}

Area: ${land.area}

Timestamp: ${land.timestamp}

Hash: ${land.hash}

    `);

  }

  return (

    <div className="container">

      {/* HOMEPAGE */}

      <div className="homepage">

        <h1>LandLedger</h1>

        <p className="subtitle">
          A Blockchain-Based Land Ownership Verification and Fraud Prevention System for India
        </p>

      </div>

      {/* REGISTER LAND */}

      <div className="card">

        <h2>Register Land</h2>

        <input
          type="text"
          placeholder="Enter City (Example: Hyderabad)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Locality (Example: Banjara Hills)"
          value={locality}
          onChange={(e) => setLocality(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Land Area (Example: 5 acres)"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />

        <button onClick={registerLand}>
          Register Land
        </button>

      </div>

      {/* TRANSFER OWNERSHIP */}

      <div className="card">

        <h2>Transfer Ownership</h2>

        <input
          type="number"
          placeholder="Enter Land ID"
          value={landId}
          onChange={(e) => setLandId(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter New Owner Address"
          value={newOwner}
          onChange={(e) => setNewOwner(e.target.value)}
        />

        <button onClick={transferOwnership}>
          Transfer Ownership
        </button>

      </div>

      {/* GET LAND DETAILS */}

      <div className="card">

        <h2>Get Land Details</h2>

        <input
          type="number"
          placeholder="Enter Land ID"
          value={landId}
          onChange={(e) => setLandId(e.target.value)}
        />

        <button onClick={getLand}>
          View Details
        </button>

        <div className="result">
          <pre>{result}</pre>
        </div>

      </div>

      {/* BLOCKCHAIN VIEWER */}

      <div className="card">

        <h2>Blockchain Viewer</h2>

        <table>

          <thead>

            <tr>
              <th>Timestamp</th>
              <th>Owner</th>
              <th>Land ID</th>
              <th>City</th>
              <th>Locality</th>
              <th>Area</th>
              <th>Hash</th>
            </tr>

          </thead>

          <tbody>

            {lands.map((land) => (

              <tr key={land.id}>

                <td>{land.timestamp}</td>
                <td>{land.owner}</td>
                <td>{land.id}</td>
                <td>{land.city}</td>
                <td>{land.locality}</td>
                <td>{land.area}</td>
                <td>{land.hash}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default App;