import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [users, setUsers] = useState([]);

  // Get users from backend
  const getUsers = async () => {

    try {

      const response = await axios.get(
        "http://localhost:3000/user"
      );

      setUsers(response.data.userData);

    } catch (error) {

      console.log(error);

    }

  };


  useEffect(() => {

    getUsers();

  }, []);


  return (

    <div>

      <h1>User Data</h1>

      <table border="1">

        <thead>

          <tr>

            <th>ID</th>

            <th>Name</th>

            <th>Email</th>

            <th>Upload</th>

            <th>Delete</th>

          </tr>

        </thead>


        <tbody>

          {users.map((user) => (

            <tr key={user.id}>

              <td>{user.id}</td>

              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>
                <button className="upload-btn">
                Upload
                </button>
              </td>

              <td>
                <button className="delete-btn">
                Delete
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default App;