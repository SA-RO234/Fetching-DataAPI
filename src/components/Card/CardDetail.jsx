import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const CardDetail = () => {
    const { id } = useParams();
    const [staff, setStaff] = useState(JSON.parse(localStorage.getItem("Staff")) || []);
    const [detail, setDetail] = useState();

    useEffect(() => {
        const found = staff.find((item) => String(item.id) === String(id));
        setDetail(found);
    }, [staff, id]);

    if (!detail) {
        return <div className='text-white text-2xl'>Loading...</div>;
    }

    return (
        <div className='w-[70%] mx-auto'>
            <h1 className='text-4xl font-bold pb-10'>Personal Detail:</h1>
            <div className='flex gap-10 w-full h-[500px] border-2 border-white p-5 justify-between rounded-3xl'>
                <img className='w-[50%] object-cover' src={detail.img} alt="" />
                <div className='w-[50%] flex flex-col gap-5'>
                    <h1 className='text-4xl font-bold text-red-700'>ID: <span className='text-white'> {detail.id}</span></h1>
                    <h1 className='text-3xl font-bold text-red-700'>Fullname: <span className='text-white'> {detail.fullname}</span></h1>
                    <h1 className='text-3xl font-bold text-red-700'>Age: <span className='text-white'> {detail.age}</span></h1>
                    <h1 className='text-3xl font-bold text-red-700'>Gender: <span className='text-white'> {detail.gender}</span></h1>
                    <h1 className='text-3xl font-bold text-red-700'>Position: <span className='text-white'> {detail.position}</span></h1>
                    <h1 className='text-3xl font-bold flex flex-wrap text-red-700'>Address: <span className='text-white'> {detail.address.province}, 
                          {detail.address.country}</span></h1>
                </div>
            </div>
        </div>
    )
}

export default CardDetail;