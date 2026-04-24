import React, {} from 'react';
import { motion } from "motion/react"

const Cetagoris = ({Cetagorys,hendelClick}) => {
    return (
        <motion.div className='flex flex-wrap gap-4 '>
             {
                Cetagorys.map(singel=> (
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                       whileTap={{ scale: 0.95 }}
                    className='border border-gray-300 px-7 py-1 rounded-md cursor-pointer
                    hover:bg-pink-600'>
                         <p onClick={()=>hendelClick(singel.id)}>{singel.name}</p>
                    </motion.div>
                ))
             }
        </motion.div>
    );
};

export default Cetagoris;