import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminPanel = () => {
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState({ question:"", options:["","","",""], answer:0 });
  const [editingId, setEditingId] = useState(null);

  const fetchQuestions = async () => {
    const res = await axios.get("https://mern-quiz-backend-1-fl26.onrender.com/questions");
    setQuestions(res.data);
  };

  useEffect(() => { fetchQuestions(); }, []);

  const handleAdd = async () => {
    if (editingId) {
      // update mode
      await axios.put(`https://mern-quiz-backend-1-fl26.onrender.com/questions/${editingId}`, form);
      setEditingId(null);
    } else {
      // add mode
      await axios.post("https://mern-quiz-backend-1-fl26.onrender.com/questions", form);
    }
    fetchQuestions();
    setForm({ question:"", options:["","","",""], answer:0 });
  };

  const handleEdit = (q) => {
    setForm({ question: q.question, options: q.options, answer: q.answer });
    setEditingId(q._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`https://mern-quiz-backend-1-fl26.onrender.com/questions/${id}`);
    fetchQuestions();
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg p-6 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Admin Panel</h2>
      <input 
        type="text" placeholder="Question" value={form.question}
        onChange={(e)=>setForm({...form, question:e.target.value})}
        className="border px-3 py-2 rounded w-full mb-2"/>
      
      {form.options.map((opt,i)=>(
        <input 
          key={i} type="text" placeholder={`Option ${i+1}`} value={form.options[i]}
          onChange={(e)=>{
            const newOpts=[...form.options]; newOpts[i]=e.target.value;
            setForm({...form, options:newOpts});
          }}
          className="border px-3 py-2 rounded w-full mb-2"/>
      ))}

      <input 
        type="number" min="0" max="3" value={form.answer}
        onChange={(e)=>setForm({...form, answer:Number(e.target.value)})}
        className="border px-3 py-2 rounded w-full mb-2"/>

      <button 
        onClick={handleAdd} 
        className={`px-4 py-2 rounded text-white ${editingId ? "bg-yellow-500" : "bg-green-500"}`}>
        {editingId ? "Update Question" : "Add Question"}
      </button>

      <h3 className="text-xl font-bold mt-6 mb-2">Existing Questions</h3>
      <ul className="space-y-2">
        {questions.map(q=>(
          <li key={q._id} className="border px-3 py-2 rounded flex justify-between">
            <span>{q.question}</span>
            <div className="space-x-2">
              <button onClick={()=>handleEdit(q)} className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
              <button onClick={()=>handleDelete(q._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminPanel;
