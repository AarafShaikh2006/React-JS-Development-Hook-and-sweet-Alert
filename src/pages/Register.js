import React, { useState } from 'react'
import Swal from 'sweetalert2'

let Register=()=>{
  // 1 Hook Variable Area
  // every Component can have its own data
  // const [Variable,setVariable] = useState('initialValue');

  const [username,setUsername]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  // 2 function definition Area 
  const submitData=()=>{
    console.log(username,email,password);

    let payload={
      "username":username,
      "email":email,
      "password":password
    }
    console.log(payload);

    fetch(`http://localhost:1337/api/auth/local/register`,{
      method:"POST",
      headers:{
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    }).then(res=>res.json()).then((data)=>{
      console.log(data);
      if(data.jwt){
        Swal.fire({
          title:'Registered!',
          text: 'You have registered successfully!',
          icon: 'success',
          confirmButtonText: 'Continue',
          confirmButtonColor: '#333',
          timer: 3000,
          timerProgressBar:true
        })
      }
    }).catch(err=>console.log("error",err))
  }
  // 3 Return statement
  return (
     <form className='container form-box mt-5 p-4 w-25'>

  <h2 className='text-center mb-4'>
    Register Form
  </h2>


  <div className="mb-3">

    <label htmlFor="username" className="form-label">
      Username
    </label>

    <input
      type="text"
      className="form-control"
      id="username"
      value={username}
      onChange={(e)=>{setUsername(e.target.value)}}
      placeholder="Enter your username"
    />

  </div>

  <div className="mb-3">

    <label htmlFor="email" className="form-label">
      Email
    </label>

    <input
      type="email"
      className="form-control"
      value={email}
      onChange={(e)=>{setEmail(e.target.value)}}
      id="email"
      placeholder="Enter your email"
    />

  </div>

  <div className="mb-3">

    <label htmlFor="password" className="form-label">
      Password
    </label>

    <input
      type="password"
      className="form-control"
      value={password}
      onChange={(e)=>{setPassword(e.target.value)}}
      id="password"
      placeholder="Enter password"
    />

  </div>

  <button
    type="button"
    onClick={submitData}
    className="btn btn-dark w-100"
  >
    Register
  </button>

</form>
  )
}

export default Register
