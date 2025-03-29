import React from "react";

const CandidateCard = ({ candidate, onVote }) => {
  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <img src={candidate.image} alt={candidate.name} width="150" />
      <h3>{candidate.name} ({candidate.party})</h3>
      <p>{candidate.description}</p>
      <button onClick={() => onVote(candidate)}>Vote</button>
    </div>
  );
};

export default CandidateCard;
