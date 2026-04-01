import React from 'react'
import CircularGallery from './CircularGallery'

const certfication = () => {
    return (
        <>
            <div className='w-full h-full p-2 flex-col md:flex-col lg:flex-col flex items-center justify-center mt-15 '>

                <div className=' project-section-heading w-fit h-fit flex items-center justify-center text-center py-0 px-3 rounded-xl mt-5'>
                    <h1 className='text-4xl font-bold text-center p-2 text-white md:text-5xl lg:text-5xl'>Certified <span className='text-blue-500 italic'>Experties</span></h1>
                </div>

                <div className='w-full h-full'>

                    <div style={{ height: '400px',width: '100%', position: 'relative' }}>
                        <CircularGallery 
                            bend={0}
                            borderRadius={0.05}
                            scrollSpeed={1.3}
                            scrollEase={0.08}
                        />
                    </div>

                </div>
            </div>
        </>
    )
}

export default certfication