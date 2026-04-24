import React from 'react';
import Mainblog from './Mainblog';



const Blogs = ({Blog}) => {
    console.log(Blog)
    return (
        <div>
             {
               
               Blog.map(singel => <Mainblog Singel={singel}></Mainblog>)
               
             }
        </div>
    );
};

export default Blogs;