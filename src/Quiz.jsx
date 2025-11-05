import React, { useState, useEffect } from "react";
import axios from "axios";

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [username, setUsername] = useState("");
  const [history, setHistory] = useState([]);
  const [extraname, setExtraname]=useState("")

  useEffect(() => {
    axios.get("https://mern-quiz-backend-1-fl26.onrender.com/questions")
      .then(res => setQuestions(res.data))
      .catch(err => console.log(err));
  }, []);

  const verifyAns = (i) => {
    if (i === questions[current].answer) setScore(score + 1);
    if (current < questions.length - 1) setCurrent(current + 1);
    else setFinished(true);
  };

  const saveScore = async () => {
    await axios.post("https://mern-quiz-backend-1-fl26.onrender.com/scores", {
      username,
      score,
      total: questions.length
    });
    const res = await axios.get(`https://mern-quiz-backend-1-fl26.onrender.com/scores/${username}`);
    setHistory(res.data);
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow-lg p-6 rounded-xl">
      {!username ? (
        <div className="text-center">
          <h2 className="text-xl font-bold mb-4">Enter your name</h2>
          <input 
            type="text" 
            value={extraname} 
            onChange={(e)=>setExtraname(e.target.value)}
            className="border px-3 py-2 rounded w-full mb-3"/>
          <button 
            onClick={()=>setUsername(extraname)} 
            className="bg-blue-500 text-white px-4 py-2 rounded">
            Start Quiz
          </button>
        </div>
      ) : !finished ? (
        <div>
{ questions.length>0 ? (
          <>
            <h2 className="text-xl font-bold mb-4">{questions[current].question}</h2>
            <div className="space-y-2">
              {questions[current].options.map((opt, i) => (
                <button key={i} onClick={()=>verifyAns(i)} 
                  className="block w-full py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                  {opt}
                </button>
              ))}
            </div>
          </>
        ):(
          <div>
          <p className="text-lg text-center">No questions present currently</p>
          </div>
        )}
        </div>
       
      ) : (
        <>
          <h2 className="text-xl font-bold mb-4 text-center">Quiz Finished</h2>
          <p className="text-lg text-center">Your score: {score}/{questions.length}</p>
          <button 
            onClick={saveScore} 
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded block mx-auto">
            Save Score
          </button>

          {history.length>0 && (
            <div className="mt-6">
              <h3 className="text-lg font-bold mb-2">Previous Scores</h3>
              <ul className="space-y-2">
                {history.map((h,i)=>(
                  <li key={i} className="border px-3 py-2 rounded">
                    {new Date(h.date).toLocaleString()} → {h.score}/{h.total}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Quiz;
