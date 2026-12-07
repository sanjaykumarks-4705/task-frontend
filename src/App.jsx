import './App.css'
import { useState, useEffect } from 'react';
import axios from 'axios'

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [editId, setEditId] = useState("");
  const [users, setUsers] = useState([]);
    
  async function handleSubmit(e){
    try {
      // e.preventDefault();
      const newUser = {
        name: name,
        email: email,
        phone: phone
      };
      if(editId){
        await axios.put(`http://localhost:5005/api/task/update/${editId}`,newUser);
        setEditId(null);
      }
      else{
        await axios.post("http://localhost:5005/api/task/register",newUser);
      }
      setName('');
      setEmail('');
      setPhone('');
      handleGetUsers();

    } catch (error) {
      console.log(error);
      
    }
  };

  async function handleGetUsers() {
    try {
      let usersList =await axios.get("http://localhost:5005/api/task/users");
      // console.log(usersList);
      console.log(usersList.data.data);
      setUsers(usersList.data.data);
    } catch (error) {
      console.log(error);
      
    }
  }
  function handleEdit(user){
    setEditId(user._id);
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
  }
  async function handleDelete(id){
    try {
      await axios.delete(`http://localhost:5005/api/task/delete/${id}`);
      handleGetUsers();
      alert("user Deleted");
    } catch (error) {
      console.log(error);
      
    }
  }

  useEffect(() => {
    handleGetUsers();
  }, []);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className='box'>
          <h2>User Registration</h2>
          <label>Name : <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
          /></label>
          <label>Email : <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
          /></label>
          <label>Phone : <input
              type="tel"
              placeholder="Enter Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
          /></label>
          <button type="submit">{editId ? "Update" : "Submit"}</button>
        </div>
      </form>
      <h2>User Details</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
          </tr>
       </thead>
        <tbody>
            {users.map((user,index) => (
                <tr key={index}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td><button onClick={()=> handleEdit(user)}>Edit</button>
                    <button onClick={()=> handleDelete(user._id)}>Delete</button></td>
                </tr>
            ))}
        </tbody>
      </table>
    </div>
    );
}

export default App


// const [users, setUsers] = useState(() => {
//     const savedUsers = localStorage.getItem("users");
//     return savedUsers ? JSON.parse(savedUsers) : [];
//   });

// useEffect(() => {
//   localStorage.setItem("users", JSON.stringify(users));
// }, [users]);