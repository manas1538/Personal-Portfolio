import React from 'react'
import TiltedCard from './TiltedCard';
import { ArrowDownRight } from 'lucide-react';
import htmlIcon from '../../assets/html.svg';
import cssIcon from '../../assets/css.svg';
import jsIcon from '../../assets/javascript.svg';
import vercelIcon from '../../assets/vercel.svg';


const project = () => {


    return (
        <>
            <div className='project-section w-full h-full p-2 flex-col md:flex-col lg:flex-col flex items-center justify-center '>

                <div className=' project-section-heading w-fit h-fit flex items-center justify-center text-center py-0 px-3 bg-white/65 rounded-xl mt-5'>
                    <h1 className='text-3xl font-bold text-center italic p-2'>Projects</h1>
                </div>



                {/* PROJECT - 1 */}
                <div className='  w-full h-fit mt-5 flex flex-col justify-center items-center md:flex-row lg:flex-row gap-2 p-5 bg-black/40 rounded-xl '>

                    <div className=' w-full p-4 h-fit md:w-[35%] flex flex-col items-center justify-center md:mt-13 lg:mt-13 '>

                        <TiltedCard
                            imageSrc="https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58"
                            altText="Kendrick Lamar - GNX Album Cover"
                            captionText="Kendrick Lamar - GNX"
                            containerHeight="250px"
                            containerWidth="250px"
                            imageHeight="250px"
                            imageWidth="250px"
                            rotateAmplitude={12}
                            scaleOnHover={1.05}
                            showMobileWarning={false}
                            showTooltip
                            displayOverlayContent
                            overlayContent={
                                <p className="tilted-card-demo-text">
                                    Kendrick Lamar - GNX
                                </p>
                            }
                        />
                    </div>
                    <div className=' w-full h-fit flex flex-col items-start justify-center p-3 text-justify text-white'>
                        <div className='w-fit h-fit'>
                            <h1 className='text-2xl text-center m-3'>VideoDN!</h1>
                            <p>Developed a web-based video downloader application that enables users to download videos from online platforms by simply pasting a URL. The application processes the input link, fetches video data, and provides downloadable formats for users in a simple and user-friendly interface.</p>
                        </div>

                        <div className='w-fit h-fit mt-4 '>
                            <h2 className='text-left mb-2'>Key Features:</h2>
                            <ul className='flex flex-col items-start'>
                                <li className="flex items-start gap-2">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    URL-based video downloading.
                                </li>
                                <li className="flex items-start gap-2">
                                    <ArrowDownRight className="w-5 h-5  shrink-0" />
                                    Clean and responsive user interface.
                                </li>
                                <li className="flex items-start gap-2">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    Fast processing and optimized performance.
                                </li>

                            </ul>
                        </div>

                        <div className='w-fit h-fit mt-4'>
                            <h2 className='text-left mb-2'>Technologies Used:</h2>
                            <ul className='flex flex-col items-start gap-3'>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={htmlIcon} className="w-5 h-5" alt="HTML" /> HTML</li>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={cssIcon} className="w-5 h-5" alt="CSS" /> CSS</li>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={jsIcon} className="w-4 h-4" alt="JavaScript" /> JavaScript</li>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={vercelIcon} className="w-5 h-5" alt="Vercel" /> Vercel</li>
                            </ul>
                        </div>

                    </div>

                </div>



                {/* PROJECT - 2 */}
                <div className=' w-full h-fit mt-5 flex flex-col justify-center items-center md:flex-row lg:flex-row gap-2 p-5 bg-black/40 rounded-xl'>

                    <div className=' w-full p-4 h-fit md:w-[35%] flex flex-col items-center justify-center md:mt-13 lg:mt-13'>
                        <TiltedCard
                            imageSrc="https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58"
                            altText="Kendrick Lamar - GNX Album Cover"
                            captionText="Kendrick Lamar - GNX"
                            containerHeight="250px"
                            containerWidth="250px"
                            imageHeight="250px"
                            imageWidth="250px"
                            rotateAmplitude={12}
                            scaleOnHover={1.05}
                            showMobileWarning={false}
                            showTooltip
                            displayOverlayContent
                            overlayContent={
                                <p className="tilted-card-demo-text">
                                    Kendrick Lamar - GNX
                                </p>
                            }
                        />
                    </div>
                    <div className=' w-full h-fit flex flex-col items-start justify-center p-3 text-justify text-white'>
                        <div className='w-fit h-fit'>
                            <h1 className='text-2xl text-center m-3'>VideoDN!</h1>
                            <p>Developed a web-based video downloader application that enables users to download videos from online platforms by simply pasting a URL. The application processes the input link, fetches video data, and provides downloadable formats for users in a simple and user-friendly interface.</p>
                        </div>

                        <div className='w-fit h-fit mt-4 '>
                            <h2 className='text-left mb-2'>Key Features:</h2>
                            <ul className='flex flex-col items-start'>
                                <li className="flex items-start gap-2">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    URL-based video downloading.
                                </li>
                                <li className="flex items-start gap-2">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    Clean and responsive user interface.
                                </li>
                                <li className="flex items-start gap-2">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    Fast processing and optimized performance.
                                </li>

                            </ul>
                        </div>

                         <div className='w-fit h-fit mt-4'>
                            <h2 className='text-left mb-2'>Technologies Used:</h2>
                            <ul className='flex flex-col items-start gap-3'>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={htmlIcon} className="w-5 h-5" alt="HTML" /> HTML</li>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={cssIcon} className="w-5 h-5" alt="CSS" /> CSS</li>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={jsIcon} className="w-4 h-4" alt="JavaScript" /> JavaScript</li>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={vercelIcon} className="w-5 h-5" alt="Vercel" /> Vercel</li>
                            </ul>
                        </div>

                    </div>

                </div>





                {/* PROJECT - 3 */}
                <div className=' w-full h-fit mt-5 flex flex-col justify-center items-center md:flex-row lg:flex-row gap-2 p-5 bg-black/40 rounded-xl'>

                    <div className=' w-full p-4 h-fit md:w-[35%] flex flex-col items-center justify-center md:mt-13 lg:mt-13 '>
                        <TiltedCard
                            imageSrc="https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58"
                            altText="Kendrick Lamar - GNX Album Cover"
                            captionText="Kendrick Lamar - GNX"
                            containerHeight="250px"
                            containerWidth="250px"
                            imageHeight="250px"
                            imageWidth="250px"
                            rotateAmplitude={12}
                            scaleOnHover={1.05}
                            showMobileWarning={false}
                            showTooltip
                            displayOverlayContent
                            overlayContent={
                                <p className="tilted-card-demo-text">
                                    Kendrick Lamar - GNX
                                </p>
                            }
                        />
                    </div>
                    <div className=' w-full h-fit flex flex-col items-start justify-center p-3 text-justify text-white'>
                        <div className='w-fit h-fit'>
                            <h1 className='text-2xl text-center m-3'>VideoDN!</h1>
                            <p>Developed a web-based video downloader application that enables users to download videos from online platforms by simply pasting a URL. The application processes the input link, fetches video data, and provides downloadable formats for users in a simple and user-friendly interface.</p>
                        </div>

                        <div className='w-fit h-fit mt-4 '>
                            <h2 className='text-left mb-2'>Key Features:</h2>
                            <ul className='flex flex-col items-start'>
                                <li className="flex items-start gap-2">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    URL-based video downloading.
                                </li>
                                <li className="flex items-start gap-2">
                                    <ArrowDownRight className="w-5 h-5  shrink-0" />
                                    Clean and responsive user interface.
                                </li>
                                <li className="flex items-start gap-2">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    Fast processing and optimized performance.
                                </li>

                            </ul>
                        </div>

                            <div className='w-fit h-fit mt-4'>
                            <h2 className='text-left mb-2'>Technologies Used:</h2>
                            <ul className='flex flex-col items-start gap-3'>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={htmlIcon} className="w-5 h-5" alt="HTML" /> HTML</li>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={cssIcon} className="w-5 h-5" alt="CSS" /> CSS</li>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={jsIcon} className="w-4 h-4" alt="JavaScript" /> JavaScript</li>
                                <li className="flex items-start gap-2 justify-center">
                                    <ArrowDownRight className="w-5 h-5 shrink-0" />
                                    <img src={vercelIcon} className="w-5 h-5" alt="Vercel" /> Vercel</li>
                            </ul>
                        </div>

                    </div>

                </div>


            </div>



        </>
    )
}

export default project