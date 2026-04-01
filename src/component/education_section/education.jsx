import React from 'react'
import manasImg from '../../assets/manas.png'
import DomeGallery from './DomeGallery';
import ManasProfileCard from '../about_section/ManasProfileCard';
import ProjectsCard from '../project_section/projectsCard';
import Footer from '../footer_section/footer';
import Header from '../../component/header_section/Header';


const education = () => {






    return (
        <>
            <div className='w-full h-full flex-col md:flex-col lg:flex-col flex items-center justify-center '>
                <Header />

                <div className=' project-section-heading w-fit h-fit flex items-center justify-center  text-center py-2 px-3  rounded-xl mt-27'>
                    <h2 className='text-2xl font-bold italic text-white'>A Little More About Me...</h2>
                </div>

                <div className=' project-section-heading w-fit h-fit flex items-center justify-center text-center py-0 px-3 rounded-xl '>
                    <ManasProfileCard
                        buttonHeading="Download CV"
                        onClick={() => window.open('/ManasResume.pdf', '_blank')}



                    />





                </div>




                <div className=' project-section-heading w-fit h-fit flex items-center justify-center text-center py-0 px-3 rounded-xl mt-5'>
                    <h1 className='text-4xl font-bold text-center p-2 text-white md:text-5xl lg:text-5xl'>Educational  <span className='text-blue-500 italic'>Journey</span></h1>
                </div>

                <div className=' flex flex-col items-center justify-center w-full h-full p-2 mt-15 md:flex-row lg:flex-row gap-5  lg:w-[90%] rounded-xl'>

                    <div className='w-full h-90 flex justify-center items-center rounded-4xl overflow-hidden  lg:w-[70%]'>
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

                    <div className='w-full h-90 flex justify-center items-center rounded-4xl overflow-hidden lg:w-[70%]'>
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

                    <div className='w-full h-90 flex justify-center items-center rounded-4xl overflow-hidden lg:w-[70%]'>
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


                <div className=' project-section-heading w-fit h-fit flex items-center justify-center text-center py-0 px-3 rounded-xl mt-5'>
                    <h1 className='text-4xl font-bold text-center p-2 text-white md:text-5xl lg:text-5xl'>Recent <span className='text-blue-500 italic'>Works</span></h1>
                </div>
                <div className='p-6'>
                    <ProjectsCard />
                </div>

                <div className='w-full h-full mt-15'>
                    <Footer />
                </div>





            </div>
        </>
    )
}

export default education