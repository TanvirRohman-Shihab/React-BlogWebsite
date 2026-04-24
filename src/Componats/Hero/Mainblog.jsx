import React from 'react';
import { motion } from "motion/react"

const Mainblog = ({Singel}) => {
    return (
        <div className=''>
             <div className='flex  border  gap-10 mb-3 border-gray-200  items-center'>
                 <img width={200} className='rounded-md' src={Singel.image} alt="" />
                 <div>
                     <h1 className='text-2xl mb-3'>{Singel.title}</h1>
                     <div className='flex gap-10 text-gray-500 mb-3'>
                         <p  className='hover:scale-110 transition duration-500'>{Singel.author}</p>
                         <p  className='hover:scale-115 transition duration-500'>{Singel.date}</p>
                     </div>
                     <p className='text-xl text-gray-400 mb-6 hover:scale-105 transition duration-500'>{Singel.short_description}</p>
                     <div className='flex items-center w-full justify-between'>
                         <div className='flex gap-10'>
                               <p className='hover:scale-115 transition duration-500'>Read Time : {Singel.read_time}</p>
                                <p  className='hover:scale-115 transition duration-500'>Total Views : {Singel.views}</p>
                         </div>
                        <div className='mb-2 px-2'>
                                      
                        
                        
                                   <motion.button
                                     whileHover={{ scale: 1.1 }}
                       whileTap={{ scale: 0.95 }}
              className="btn bg-[#FB5875] text-white justify-center py-1 rounded-md px-3 cursor-pointer font-normal"
              onClick={() =>
                document.getElementById(`${Singel.id}`).showModal()
              }
            >
              Read Blog
            </motion.button>

            {/* Modal */}
            <dialog
              id={`${Singel.id}`}
              className="modal"
            >
              <div className="modal-box w-[95%] max-w-4xl h-fit p-4 sm:p-6 overflow-y-auto">
                <form method="dialog">
                  {/* Close Button */}
                  <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                    ✕
                  </button>
                </form>

                {/* Blog Content */}
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-6">
                  <img
                    className="w-full lg:w-64 rounded-md h-60 object-cover"
                    src={Singel.image}
                    alt="Blog"
                  />
                  <div className="flex flex-col justify-between w-full">
                    <h2 className="card-title text-lg sm:text-xl mb-2">
                      {Singel.title}
                    </h2>
                    <div className="flex flex-wrap gap-4 text-gray-500 text-sm mb-2">
                      <p>{Singel.author}</p>
                      <p>{Singel.date}</p>
                    </div>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      {Singel.long_description}
                    </p>

                    <div className="flex flex-wrap justify-between items-center mt-4 text-xs sm:text-sm text-gray-500">
                      <p className=''>Read Time: {Singel.read_time} Minutes</p>
                      <p>Total Views: {Singel.views}</p>
                    </div>
                  </div>
                </div>
              </div>
              <form method="dialog" className="modal-backdrop">
                <button>close</button>
              </form>
            </dialog>

                        </div>
                     </div>
                 </div>
             </div>
        </div>
    );
};

export default Mainblog;