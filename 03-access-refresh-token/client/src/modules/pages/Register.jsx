import React, { useState } from "react";
import useAPi from "../shared/useApi";
import { useAuthContext } from "../auth/context/useAuthContext";
import { useNavigate } from "react-router";


const Register = () => {
  const api = useAPi();
  const authContext = useAuthContext()

const navigate = useNavigate()

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();


  const response = await api.post('/auth/register',{
    name,
    email,
    password
  })
  console.log(response.data)

 
 authContext.setAccessToken(response.data.accessToken)
 authContext.setUser(response.data.data.user)

 navigate("/profile")
  }

  return (
    <main>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input
          className="border p-2 rounded-sm"
          type="text"
          name="name"
          placeholder="Enter the Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border p-2 rounded-sm"
          type="email"
          value={email}
          placeholder="Enter the Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border p-2 rounded-sm"
          type="password"
          value={password}
          placeholder="Enter the password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="border p-2 rounded-sm bg-blue-500 " type="submit">
          Register
        </button>
      </form>
    </main>
  );
};

export default Register;
