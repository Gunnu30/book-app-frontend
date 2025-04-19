import React,{useState} from 'react'
import {Link } from 'react-router-dom'
import { RiMenu2Fill } from "react-icons/ri";
import { FaSearch } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { FaOpencart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import avatarImg from "../assets/avatar.png";
import { useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';

const navigation = [
  {name : 'Dashboard' , href:'/dashboard'},
  {name : 'Orders',href :'/orders'},
  {name : 'Cart Page' ,href : '/cart'},
  {name : 'Check Out',href : '/checkout'}

]
const Navbar = () => {
  const [isDropdownOpen , setDropdownOpen] = useState(false)
  const cartItems = useSelector(state => state.cart.cartItems)
  const {currentUser,logOut} = useAuth()
  const handleLogOut =()=>{
    logOut();
  }
  return (
    <header className='max-w-screen-2xl mx-auto px-4 py-6'>
        <nav className='shadow-md bg-white flex justify-between py-5'>
            <div className='relavent flex flex-row w-1/2'>
               <div className='flex items-center md:gap-10 gap04'>
              <Link className='ml-3' to="/"> 
                <RiMenu2Fill className='size-6' /> 
              </Link>
              </div>
              <div className='sm:w-72 rounded-lg shadow-lg px-2 items-center py-2 bg-[#EAEAEA] flex ml-4 relavent w-40 space-x-3 md:gap-16 gap-4'>
                <FaSearch className='absolute size-6 inline-block' />
                <input type='search' placeholder='Search here' className="w-full md:px-6 px-4 bg-transparent focus:outline-none" />
              </div>
            </div>
           <div className='relavent flex justify-end items-center space-x-3'>
            <div className='flex'>
            {currentUser ? 
              ( <div className='items-center h-full flex flex-col justify-between '>
                <button onClick = {() => setDropdownOpen(!isDropdownOpen)}>
                  <img src={avatarImg} alt='avatar' className={`size-6 rounded-full ${currentUser ? 'ring-2 ring-blue-500' : ""}`} />
                </button> 
                {isDropdownOpen && (
                  <ul className='absolute right-0  my-10 bg-white shadow-lg rounded-md z-40 py-2 px-4 '>
                    {navigation.map(item => (
                      <li key={item.name} >
                        <Link to={item.href} className=' w-full hover:bg-gray-100 block px-4 py-2 text-left'>{item.name}</Link>
                      </li>
                    ))}
                    <li>
                      <button onClick={handleLogOut} className='hover:bg-gray-100 w-full block px-4 py-2 text-left'>Logout</button>
                    </li>
                  </ul>
                )
                }
                </div>
              ):
             (
              <Link to='/login' className=''><FaRegUser className=' size-6' />
              </Link>
            )}
            </div>
            <div className='flex fustify-center items-center space-x-2'>
            <FaRegHeart className='hidden sm:block size-6' />
            <Link to='/cart' type='button' className='bg-primary px-2 py-1'>
              <FaOpencart  />
              {
                cartItems.length > 0 ? (<span className='text-sm font-semibold sm:ml-1'>{cartItems.length}</span> ) :(<span>0</span>)

              }

            </Link>
            </div>
           </div>
        </nav>
    </header>
  )
}
export default Navbar