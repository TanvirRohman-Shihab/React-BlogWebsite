import React from 'react';
import { RiInstagramFill } from "react-icons/ri";
import { PiFacebookLogo } from "react-icons/pi";
import { RiTiktokLine } from "react-icons/ri";
import { SiYoutubemusic } from "react-icons/si";


const Heads = () => {
    
    return (
        // prent div 
        <div className=' bg-linear-to-r from-[#6484F6] to-[#ED6386] py-2'>
            {/* left site  */}
            <div className='flex items-center justify-between w-10/12 lg:w-11/12 mx-auto px-24'>
                  <div className='flex gap-4 text-2xl '>
                        <RiInstagramFill />
                        <PiFacebookLogo />
                        <RiTiktokLine />
                        <SiYoutubemusic />
                  </div>
                  <div className='flex gap-4 text-lg font-bold text-white'>
                        <h1>about us </h1>
                        <h1>Contact</h1>
                        <h1>Sussecs Story</h1>
                  </div>

            </div>
            {/* right site  */}
            <div>

            </div>
        </div>
    );
};

export default Heads;