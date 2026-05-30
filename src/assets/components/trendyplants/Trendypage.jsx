import React from 'react'
import Leftimage from './Leftimage';
import Rightimage from './Rightimage';
import rose from "../../images/rose.png";
import rose2 from "../../images/rose2.png";
function trendypage() {
    return (  
        <>
      <h1
  className="text-center"
  style={{
    color: "white",
    marginTop: "120px"   // 👈 move downward
  }}
>
  Our Trendy Plants
</h1>
   <Leftimage 
   imageURL={rose}          
        productName="For Small Decs Ai Plat"
        productDesription="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua"
        rupees="Rs. 599/-"
        explore=""
        lock=""
      />

         <Rightimage
      imageURL={rose2}  
        productName="Console"
        productDesription="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
       rupees="Rs. 599/-"
        explore=""
        lock=""

     />
     </>
    );
}

export default trendypage;