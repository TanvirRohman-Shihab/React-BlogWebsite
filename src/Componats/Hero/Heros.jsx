import React from 'react';
import Blogs from './Blogs';
import { useState } from 'react';
import { useEffect } from 'react';
import CetagoryBlogs from './CetagoryBlogs';
import Cetagoris from './Cetagoris';

const Heros = () => {
    const [Blog, setBlog] = useState([]);
    useEffect(()=>{
      fetch("Blog.json")
      .then(res=> res.json())
      .then(valu=>setBlog(valu))
    },[])

     const [Cetagorys, setCetagorys] = useState([]);
    useEffect(()=>{
      fetch("Cetagorys.json")
      .then(res=> res.json())
      .then(valu=>setCetagorys(valu))
    },[])
    const [Cetagoryid,setCetagoryid] = useState()
    console.log(Cetagoryid)
    const hendelClick = (id) => {
        setCetagoryid(id)
    }
    return (
        <div className='w-10/12 lg:w-11/12 px-24 mx-auto flex gap-4 mt-10'>
             <div className='w-[60%]'>
                 <Blogs Blog={Blog}></Blogs>
             </div>
            <div className='w-[40%] px-4 border border-gray-200 py-4'>
                  <Cetagoris hendelClick={hendelClick}  Cetagorys={Cetagorys}></Cetagoris>
                 <CetagoryBlogs Cetagoryid={Cetagoryid}  Blogdeta={Blog}></CetagoryBlogs>
            </div>
        </div>
    );
};

export default Heros;