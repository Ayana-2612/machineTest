import React, { useState } from 'react'

const UserForm = ({addUser}) => {
    const [name,setName] =useState("");
    const [email,setEmail] =useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(!name || !email) return alert("Please fill in all fields");
        addUser({name,email});
        setName("");
        setEmail("");   
    }

  return (
  <div className='container justify-content-center'> 
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm"> 
        <input className='form-control mb-3' placeholder="Name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
        <input className='form-control mb-3' type="email"  placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className='mb-3 text-center btn btn-primary w-100'>Add User</button>
    </form>
    </div>

  )
}

export default UserForm