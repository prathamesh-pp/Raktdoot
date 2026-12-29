import { useState } from 'react'
import {useSignup} from '../../hooks/useSignup'
import thumbnail from "./profile.png" 


export default function Signup() {


  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [isPending,setIsPending] = useState(false);
  const {signup,error} = useSignup();
  
  
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsPending(true);
  
    try {
      await signup(name, email, password);
  
      // Check if there's no error
      if (!error) {
        setIsPending(false);
      }
    } catch (error) {
      // Handle any errors from the signup function
      setIsPending(false);
      // Display the error using toast or any other error handling mechanism
    }
  };
  
  return (
    <form className="donate-blood" onSubmit={handleSubmit}>
      <h3>Signup</h3>
      
      <label>Full Name:</label>
      <input 
        required
        type="text" 
        onChange={(e) => setName(e.target.value)} 
        value={name} 
      />

      
      <label>Email ID:</label>
      <input 
        required
        type="email" 
        onChange={(e) => setEmail(e.target.value)} 
        value={email} 
      />
      <label>Password:</label>
      <input 
        required
        type="password" 
        onChange={(e) => setPassword(e.target.value)} 
        value={password} 
      />

      {!isPending && <button>Sign up</button>}
      {isPending && <button disabled>Signing up</button>}
      {error && <div className="error">{error}</div>}
    </form>
  )
}
