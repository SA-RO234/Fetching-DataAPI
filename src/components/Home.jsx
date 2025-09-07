import React, { useEffect, useState } from 'react'
import CardItem from './Card/CardItem';


const Staff = [
    {
        id : 101,
        fullname : "Sok Visal",
        age : 20,
        gender : "Male",
        address : {
             province : "Phnom Penh",
             country : "Cambodia"
        },
        position : "Web Developer",
        img : "https://res.cloudinary.com/dnfahcxo3/image/upload/v1746976911/5af481a6-0bd7-4184-91ee-99e554fe4e0f.png"
    },
    {
        id : 102,
        fullname : "Nong Chanda",
        age : 25,
        gender : "Female",
        address : {
             province : "Phnom Penh",
             country : "Cambodia"
        },
        position : "Mobile App Developer",
        img : "https://res.cloudinary.com/dnfahcxo3/image/upload/v1747001923/5455609c-3e1b-468b-adc6-a254b2a18de3.png"
    }

];


const Home = () => {
    const[staff , setStaff] = useState(JSON.parse(localStorage.getItem("Staff")) || []);
    useEffect(()=>{
        localStorage.setItem("Staff", JSON.stringify(Staff));
    },[]);

  return (
    <div className='w-[90%] flex flex-wrap gap-10 mx-auto'>
       {
         staff.map((item)=> (
               <CardItem key={item.id} id={item.id} fullname={item.fullname} position={item.position} img={item.img} />
         ))
       }
    </div>
  )
}
export default Home; 