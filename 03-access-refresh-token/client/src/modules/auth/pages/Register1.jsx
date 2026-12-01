import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../AuthContext";
import useApi from "../shared/api";


const Register=()=>{
  const auth = useAuth()
  const navigate = useNavigate()
  const api = useApi()
  const [form,setForm] = useState({name:"", email:"",password:""})

  const handlerChange =(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const handleSubmit = async (e)=>{
    e.preventDefault()
    setError(null)
    try{
      const response = await api.post("/auth/register",form)

      console.log(response.data)
    }
    catch(error){

    }
    return(
      <div>
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Enter the name" value={form.name} onChange={handlerChange} />
          <input type="email" name="email" placeholder="Enter the email" value={form.email} onChange={handlerChange}/>
          <input type="password" name="password" placeholder="Enter the password" value={form.password} onChange={handlerChange} />
          <button type="Submit">Register</button>
        </form>
      </div>
    )
  }
 
}
 export default Register;