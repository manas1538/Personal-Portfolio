import React from 'react'

import ManasProfileCard from './ManasProfileCard';


const about = () => {
    
    return (
        <>

            <div className='project-section w-full h-full p-2 flex-col  flex items-center justify-center'>

               <div className=' project-section-heading w-fit h-fit flex items-center justify-center text-center py-0 px-3 rounded-xl mt-5 b '>
                    <h1 className='text-4xl font-bold text-center p-2 text-white md:text-5xl lg:text-5xl'>About <span className='text-blue-500 italic'>Me</span></h1>
                </div>

                <ManasProfileCard />

            </div>


        </>
    )
}

export default about