import React from 'react';


const CetagoryBlogs = ({Blogdeta,Cetagoryid}) => {

    const filterBlog = Cetagoryid ? Blogdeta.filter(singel=> singel.category_id == Cetagoryid) : Blogdeta
   
    return (
        <div className='mt-5'>
             {
                 filterBlog.map(singel=>(
                     <div
                     
                     className='flex space-x-5 border mb-4 py-4 border-gray-200 rounded-md px-3 items-center '>
                         <img className='rounded-md w-22 ' src={singel.image} alt="" />
                         <div>
                             <h5 className='text-[18px]'>{singel.title}</h5>
                             <p className='text-[14px] text-gray-500 mb-2'>{singel.short_description}</p>
                              <div className='flex items-end flex-col'>
                                      <div className='mb-2 px-2'>
                                      
                        
                        
                                   <button
                                     whileHover={{ scale: 1.1 }}
                       whileTap={{ scale: 0.95 }}
              className="btn bg-[#FB5875] text-white justify-center py-1 rounded-md px-3 cursor-pointer font-normal"
              onClick={() =>
                document.getElementById(`${singel.id}`).showModal()
              }
            >
              Read Blog
            </button>

            {/* Modal */}
            <dialog
              id={`${singel.id}`}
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
                    src={singel.image}
                    alt="Blog"
                  />
                  <div className="flex flex-col justify-between w-full">
                    <h2 className="card-title text-lg sm:text-xl mb-2">
                      {singel.title}
                    </h2>
                    <div className="flex flex-wrap gap-4 text-gray-500 text-sm mb-2">
                      <p>{singel.author}</p>
                      <p>{singel.date}</p>
                    </div>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      {singel.long_description}
                    </p>

                    <div className="flex flex-wrap justify-between items-center mt-4 text-xs sm:text-sm text-gray-500">
                      <p className=''>Read Time: {singel.read_time} Minutes</p>
                      <p>Total Views: {singel.views}</p>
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
                 ))
             }
        </div>
    );
};

export default CetagoryBlogs;