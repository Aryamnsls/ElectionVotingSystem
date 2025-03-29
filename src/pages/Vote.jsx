// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import CandidateCard from "../components/CandidateCard";

// const candidates = [
//   {
//     name: "Narendra Modi",
//     party: "BJP",
//     image: "narendramodi.jpg",
//     description: "Prime Minister of India and leader of the Bharatiya Janata Party (BJP).",
//   },
//   {
//     name: "Rahul Gandhi",
//     party: "INC",
//     image: "rahulgandhi.jpg",
//     description: "Leader of the Indian National Congress (INC) and Member of Parliament.",
//   },
//   {
//     name: "Arvind Kejriwal",
//     party: "AAP",
//     image: "Arvind-Kejriwal.jpg",
//     description: "Chief Minister of Delhi and leader of the Aam Aadmi Party (AAP).",
//   },
// ];

// const Vote = () => {
//   const [voted, setVoted] = useState(false);
//   const [selectedCandidate, setSelectedCandidate] = useState("");
//   const navigate = useNavigate();

//   const handleVote = (candidate) => {
//     setVoted(true);
//     setSelectedCandidate(candidate.name);
//     setTimeout(() => {
//       setVoted(false);
//     }, 3000);
//   };

//   return (
//     <div>
//       <h2>Vote for Your Favorite Candidate 🗳️</h2>
//       {candidates.map((candidate) => (
//         <CandidateCard key={candidate.name} candidate={candidate} onVote={handleVote} />
//       ))}
//       {voted && <p>Your vote for {selectedCandidate} has been successfully recorded!</p>}
//       <button onClick={() => navigate("/")}>Logout</button>
//     </div>
//   );
// };

// export default Vote;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CandidateCard from "../components/CandidateCard";

const candidates = [
  {
    name: "Narendra Modi",
    party: "BJP",
    image: "narendramodi.jpg",
    description: "Prime Minister of India and leader of the Bharatiya Janata Party (BJP).",
  },
  {
    name: "Rahul Gandhi",
    party: "INC",
    image: "rahulgandhi.jpg",
    description: "Leader of the Indian National Congress (INC) and Member of Parliament.",
  },
  {
    name: "Arvind Kejriwal",
    party: "AAP",
    image: "Arvind-Kejriwal.jpg",
    description: "Chief Minister of Delhi and leader of the Aam Aadmi Party (AAP).",
  },
];

const Vote = () => {
  const [voted, setVoted] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState("");
  const navigate = useNavigate();

  const handleVote = (candidate) => {
    setVoted(true);
    setSelectedCandidate(candidate.name);
    setTimeout(() => {
      setVoted(false);
    }, 3000);
  };

  return (
    <div
      style={{
        backgroundImage: `url("/electionday.jpg")`, // Uses the public folder image
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <h2 style={{ color: "black", textShadow: "2px 2px 4px rgba(0,0,0,0.7)" }}>
        Vote for Your Favorite Candidate 🗳️
      </h2>
      {candidates.map((candidate) => (
        <CandidateCard key={candidate.name} candidate={candidate} onVote={handleVote} />
      ))}
      {voted && (
        <p style={{ color: "yellow", fontWeight: "bold" }}>
          Your vote for {selectedCandidate} has been successfully recorded!
        </p>
      )}
      <button onClick={() => navigate("/")}>Logout</button>
    </div>
  );
};

export default Vote;
