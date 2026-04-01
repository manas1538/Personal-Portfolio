import React from 'react'
import ProjectsCard from './projectsCard'



const project = () => {


    return (
        <>
            <div className='project-section w-full h-full p-2 flex-col md:flex-col lg:flex-col flex items-center justify-center '>

                <div className=' project-section-heading w-fit h-fit flex items-center justify-center text-center py-0 px-3 rounded-xl mt-5'>
                    <h1 className='text-4xl font-bold text-center p-2 text-white md:text-5xl lg:text-5xl'>Recent <span className='text-blue-500 italic'>Works</span></h1>
                </div>


                <ProjectsCard />


                


            </div>



        </>
    )
}

export default project