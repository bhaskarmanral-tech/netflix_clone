import React, { useState } from 'react'
import "./Login.css"
import logo from "../../assets/logo.png"
import background from "../../assets/backgroung_login.png"
import {login,signup} from "../../firebase"
import login_spinner from "../../assets/netflix_spinner.gif"


const Login = () => {

  const[state,setstate]=useState("Sign In")
  const[email,setemail]=useState("");
  const[password,setpassword]=useState("");
  const [loading,setloading]=useState(false);

  const auth=async(event)=>{
    event.preventDefault();
    setloading(true);
    if(state==="Sign In"){
       await login(email,password);
    }else{
       await signup(email,password);
    }
    setloading(false);
  }

  return (
    loading?
      <div className="spinner">
       <img src={login_spinner}/>
      </div>
      :
      <div className='login'>
      <img src={logo} alt="" />
      <img src={background} alt="" />
      <div className="login_box">
      <h2 className='heading'>{state}</h2>
      <form>
         <input type="text" value={email} onChange={(e)=>{setemail(e.target.value)}} placeholder='Email or Phone number' className='name'/>
         <input type="password" value={password} onChange={(e)=>{setpassword(e.target.value)}} placeholder='Password' className='passwords'/>
         <button onClick={auth} type='submit'>{state}</button>
         <div className='collect'>
           <div className='remember'>
           <input type="checkbox" name="" id="" />
           <label htmlFor="">Remember me</label>
           </div>
           <p>Need Help?</p>
         </div>
      </form>
       <div className="form_switch">
        {state==="Sign In"?
          <p>New to Netflix?<span onClick={()=>{setstate("Sign Up")}}>Sign Up Now</span></p>:
          <p>Already have account?<span onClick={()=>{setstate("Sign In")}}>Sign In Now</span></p>
        }
       </div>
      </div>    
    </div>
  )
}

export default Login
