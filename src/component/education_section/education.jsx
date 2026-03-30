import React from 'react'
import manasImg from '../../assets/manas.png'
import DomeGallery from './DomeGallery';


const education = () => {





    
    return (
        <>
            <div className='w-full h-full p-2 flex-col md:flex-col lg:flex-col flex items-center justify-center '>

                <div className=' project-section-heading w-fit h-fit flex items-center justify-center text-center py-0 px-3 bg-white/65 rounded-xl mt-5 mb-15'>
                    <h1 className='text-3xl font-bold text-center italic p-2'>Education</h1>
                </div>

                <div className=' flex flex-col items-center justify-center w-full h-full p-2 mt-3 md:flex-row lg:flex-row gap-5  lg:w-[90%] rounded-xl'>

                    <div className='w-full h-90 flex justify-center items-center rounded-4xl overflow-hidden '>
                        <div style={{ width: '100vw', height: '100vh' }}>
                            <DomeGallery
                                fit={0.8}
                                minRadius={600}
                                maxVerticalRotationDeg={0}
                                segments={34}
                                dragDampening={2}
                                // grayscale
                            />
                        </div>
                    </div>

                    <div className='w-full h-fit p-3 m-2 flex justify-center items-center '>
                        <div className='w-full h-full p-5 bg-black/40 rounded-xl flex flex-col items-center justify-center gap-3 text-white'>
                            <h1 className='text-2xl font-bold text-center'>Bachelor of Computer Application</h1>
                            <p className='text-lg font-medium text-center'>MangalMay Institute of Management & Technology</p>
                            <p className='text-lg font-medium text-center'>2023 - 2026</p>
                        </div>
                    </div>
                </div>










                <div className=' flex flex-col items-center justify-center w-full h-full p-2 mt-3  gap-5  lg:w-[90%] rounded-xl md:flex-row-reverse lg:flex-row-reverse'>

                    <div className='w-full h-90 flex justify-center items-center rounded-4xl overflow-hidden '>
                        <div style={{ width: '100vw', height: '100vh' }}>
                            <DomeGallery
                                fit={0.8}
                                minRadius={600}
                                maxVerticalRotationDeg={0}
                                segments={34}
                                dragDampening={2}
                                // grayscale
                            />
                        </div>
                    </div>

                    <div className='w-full h-fit p-3 m-2 flex justify-center items-center '>
                        <div className='w-full h-full p-5 bg-black/40 rounded-xl flex flex-col items-center justify-center gap-3 text-white'>
                            <h1 className='text-2xl font-bold text-center'>Bachelor of Computer Application</h1>
                            <p className='text-lg font-medium text-center'>MangalMay Institute of Management & Technology</p>
                            <p className='text-lg font-medium text-center'>2023 - 2026</p>
                        </div>
                    </div>
                </div>











                <div className=' flex flex-col items-center justify-center w-full h-full p-2 mt-3 md:flex-row lg:flex-row gap-5  lg:w-[90%] rounded-xl'>

                    <div className='w-full h-90 flex justify-center items-center rounded-4xl overflow-hidden '>
                        <div style={{ width: '100vw', height: '100vh' }}>
                            <DomeGallery
                                fit={0.8}
                                minRadius={600}
                                maxVerticalRotationDeg={0}
                                segments={34}
                                dragDampening={2}
                                // grayscale
                            />
                        </div>
                    </div>

                    <div className='w-full h-fit p-3 m-2 flex justify-center items-center '>
                        <div className='w-full h-full p-5 bg-black/40 rounded-xl flex flex-col items-center justify-center gap-3 text-white'>
                            <h1 className='text-2xl font-bold text-center'>Bachelor of Computer Application</h1>
                            <p className='text-lg font-medium text-center'>MangalMay Institute of Management & Technology</p>
                            <p className='text-lg font-medium text-center'>2023 - 2026</p>
                        </div>
                    </div>
                </div>


            </div>
        </>
    )
}

export default education