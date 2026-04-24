import React from 'react';
import logo from './.././/assets/Blogger-Logo.png';
import { FaTelegramPlane } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { FaCartShopping } from "react-icons/fa6";
import { motion } from "motion/react"

const Header = () => {

    const manu = ["Home","About","Pages","Blog"]
    return (
        // prent div 
        <div className='w-full shadow-2xl'>
            <div className='flex items-center justify-between w-10/12 lg:w-11/12 mx-auto px-24'>
                  {/* right site  */}
                    <div>
                        <img width={150} src={logo} alt="" />
                    </div>

            {/* left site  */}
                <div className='flex gap-10'>
                    <ul className='flex items-center gap-6 text-lg font-medium'>
                        {
                        manu.map(valu => <li className='hover:text-[#e57f9d] transition duration-300 hover:border-b'>{valu}</li>)
                        }   
                    </ul>
                 {/* butoon div  */}
                     <motion.div 
                       whileHover={{ scale: 1.1 }}
                       whileTap={{ scale: 0.95 }}
                       className='bg-[#E5678D] flex items-center justify-center py-1
                       rounded-md px-4 hover:bg-[#e57f9d]'>
                           <FaTelegramPlane />
                           <p>View now</p>

                     </motion.div>
                     {/* icon div  */}
                     <div className='flex items-center text-2xl gap-4'>
                        <div className='bg-[#E5678D] py-2 px-2 rounded-full hover:bg-white'>
                              <CiSearch />
                        </div>
                         <motion.div  
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }} 
                          className='bg-[#E5678D] py-2 px-2 rounded-full hover:bg-white'>
                         <FaCartShopping />
                         </motion.div>
                     </div>
                      
                </div>

            </div>

        </div>
    );
};

export default Header;