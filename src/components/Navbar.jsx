import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../img/logo.png'
import { useContext } from 'react'
import { AuthContext } from '../context/authContext.jsx';

const Navbar = () => {
  const {currentUser,logout}=useContext(AuthContext);
  return (
    <div className='navbar'>
      <div className="container">
        <div className="logo">
          <img src={Logo} alt="Logo" />
        </div>
        <div className="links">
          <Link className='link' to="/?cat=art"><h5>Art</h5></Link>
          <Link className='link' to="/?cat=science"><h5>Science</h5></Link>
          <Link className='link' to="/?cat=technology"><h5>Technology</h5></Link>
          <Link className='link' to="/?cat=cinema"><h5>Cinema</h5></Link>
          <Link className='link' to="/?cat=design"><h5>Design</h5></Link>
          <Link className='link' to="/?cat=food"><h5>Food</h5></Link>
          <span>{currentUser?.username}</span>
          {currentUser ? <span onClick={logout}>Logout</span>:<Link className='link' to="/Login">Login</Link>}
          <span className='write'>
          <Link className='link' to="/Context">Write</Link>
          </span>
        </div>
      </div>
    </div>
  )
}

export default Navbar