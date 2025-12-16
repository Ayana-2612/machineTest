import { useState } from 'react';
import Navbar from './components/Navbar';
import UserCard from './components/UserCard';
import UserForm from './components/UserForm';
function App() {
  const [users,setUser]=useState([]);
  const addUser=(newUser)=>{
    setUser([...users,newUser]);
  };
  
  return (
  <>
      <Navbar />

      <div className='container-fluid mt-4'>
        {/* form section */}
        <div className='row justify-content-center m-5'>
          <div className='col-md-8 col-lg-6'>
              <UserForm addUser={addUser} />
          </div>
        </div>

        {/* user card section */}
        <div className='row justify-content-center'>
          {users.map((usr,index)=>(
                <div className='col-sm-12 col-md-6 col-lg-4 col-xl-3 mb-4'
                 key={index}>
              <UserCard user={usr} />
            </div>
          ))}
        </div>
      </div>  
</>
  )
}

export default App
