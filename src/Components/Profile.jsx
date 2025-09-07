import React ,{useState}from 'react'

function Profile() {
const aspects = ["Readability", "Performance", "Security", "Documentation", "Testing"];

  // One state object to track all votes
  const [votes, setVotes] = useState(
    aspects.map(() => ({ up: 0, down: 0 }))
  );
 console.log("votes",votes)
  const handleVote = (index, type) => {
    setVotes((prevVotes) =>
      prevVotes.map((vote, i) =>
        i === index ? { ...vote, [type]: vote[type] + 1 } : vote
      )
    );
  };

  return (
    <>

    <div className="my-0 mx-auto text-center w-mx-1200">
      <div className="flex wrap justify-content-center mt-30 gap-30">
        {aspects.map((aspect, index) => (
          <div key={aspect} className="pa-10 w-300 card">
            <h2>{aspect}</h2>
            <div className="flex my-30 mx-0 justify-content-around">
              <button
                className="py-10 px-15"
                data-testid={`upvote-btn-${index}`}
                onClick={() => handleVote(index, "up")}
              >
                👍 Upvote
              </button>
              <button
                className="py-10 px-15 danger"
                data-testid={`downvote-btn-${index}`}
                onClick={() => handleVote(index, "down")}
              >
                👎 Downvote
              </button>
            </div>
            <p
              className="my-10 mx-0 vote-count"
              data-testid={`upvote-count-${index}`}
            >
              Upvotes:{" "}
              <strong key={votes[index].up} className="animate-pulse">
                {votes[index].up}
              </strong>
            </p>
            <p
              className="my-10 mx-0 vote-count"
              data-testid={`downvote-count-${index}`}
            >
              Downvotes:{" "}
              <strong key={votes[index].down} className="animate-pulse">
                {votes[index].down}
              </strong>
            </p>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default Profile