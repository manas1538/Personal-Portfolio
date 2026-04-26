import React from 'react'
import TiltedCard from './TiltedCard';
import { ArrowDownRight, Home } from 'lucide-react';
import htmlIcon from '../../assets/html.svg';
import cssIcon from '../../assets/css.svg';
import jsIcon from '../../assets/javascript.svg';
import vercelIcon from '../../assets/vercel.svg';
import VideoDNHome from '../../assets/VideoDN.jpg';
import WeatherAppHome from '../../assets/WeatherApphome.jpg';
import PortfolioHome from '../../assets/PortfolioHome.jpg';
import { href } from 'react-router';

const projectsCard = () => {
    return (
        <>

            {/* PROJECT - 1 */}
            <div className='  w-full h-fit mt-5 flex flex-col justify-center items-center md:flex-row lg:flex-row gap-2 p-5 bg-black/40 rounded-xl '>

                <div className='w-full max-w-[280px] sm:max-w-[320px] md:max-w-[380px] aspect-square p-4 flex items-center justify-center md:mt-13 lg:mt-13' 
                onClick={() => window.open("https://video-dn.vercel.app/", "_blank")}>

                    <TiltedCard

                        imageSrc={VideoDNHome}
                        altText="VideoDN!"
                        captionText="Open Website"
                        containerHeight="100%"
                        containerWidth="100%"
                        imageHeight="100%"
                        imageWidth="100%"
                        rotateAmplitude={12}
                        scaleOnHover={1.05}
                        showMobileWarning={false}
                        showTooltip
                        displayOverlayContent
                        overlayContent={
                            <p className="tilted-card-demo-text">
                                VideoDN!
                            </p>
                        }
                    />
                </div>
                <div className=' w-full h-fit  flex flex-col items-start justify-center p-3 text-justify text-white'>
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

                <div className='w-full max-w-[280px] sm:max-w-[320px] md:max-w-[380px] aspect-square p-4 flex items-center justify-center md:mt-13 lg:mt-13' onClick={() => window.open("https://weather-app-lac-ten-13.vercel.app/", "_blank")}>
                    <TiltedCard
                        imageSrc={WeatherAppHome}
                        altText="WeatherApp"
                        captionText="Open Website"
                        containerHeight="100%"
                        containerWidth="100%"
                        imageHeight="100%"
                        imageWidth="100%"
                        rotateAmplitude={12}
                        scaleOnHover={1.05}
                        showMobileWarning={false}
                        showTooltip
                        displayOverlayContent
                        overlayContent={
                            <p className="tilted-card-demo-text">
                                WeatherApp
                            </p>
                        }
                    />
                </div>
                <div className=' w-full h-fit flex flex-col items-start justify-center p-3 text-justify text-white'>
                    <div className='w-fit h-fit'>
                        <h1 className='text-2xl text-center m-3'>WeatherApp</h1>
                        <p>Developed a web-based weather application that allows users to check real-time weather conditions of any city. The application fetches live data from a weather API and displays key information such as temperature, humidity, and weather conditions in a simple and user-friendly interface.</p>
                    </div>

                    <div className='w-fit h-fit mt-4 '>
                        <h2 className='text-left mb-2'>Key Features:</h2>
                        <ul className='flex flex-col items-start'>
                            <li className="flex items-start gap-2">
                                <ArrowDownRight className="w-5 h-5 shrink-0" />
                               Real-time weather data fetching using API.
                            </li>
                            <li className="flex items-start gap-2">
                                <ArrowDownRight className="w-5 h-5 shrink-0" />
                                Search functionality for any city worldwide.
                            </li>
                            <li className="flex items-start gap-2">
                                <ArrowDownRight className="w-5 h-5 shrink-0" />
                                Clean and responsive user interface.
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

                <div className='w-full max-w-[280px] sm:max-w-[320px] md:max-w-[380px] aspect-square p-4 flex items-center justify-center md:mt-13 lg:mt-13' onClick={() => window.open("https://manasportfolio-manas.vercel.app/", "_blank")}>
                    <TiltedCard
                        imageSrc={PortfolioHome}
                        altText="Personal Portfolio"
                        captionText="Open Website"
                        containerHeight="100%"
                        containerWidth="100%"
                        imageHeight="100%"
                        imageWidth="100%"
                        rotateAmplitude={12}
                        scaleOnHover={1.05}
                        showMobileWarning={false}
                        showTooltip
                        displayOverlayContent
                        overlayContent={
                            <p className="tilted-card-demo-text">
                                Manas-Portfolio
                            </p>
                        }
                    />
                </div>
                <div className=' w-full h-fit flex flex-col items-start justify-center p-3 text-justify text-white'>
                    <div className='w-fit h-fit'>
                        <h1 className='text-2xl text-center m-3'>Personal Portfolio</h1>
                        <p>Developed a modern and responsive personal portfolio website to showcase projects, skills, and professional experience. The application is built using React for dynamic component-based architecture and Tailwind CSS for efficient and scalable UI design, ensuring a smooth and engaging user experience.</p>
                    </div>

                    <div className='w-fit h-fit mt-4 '>
                        <h2 className='text-left mb-2'>Key Features:</h2>
                        <ul className='flex flex-col items-start'>
                            <li className="flex items-start gap-2">
                                <ArrowDownRight className="w-5 h-5 shrink-0" />
                               Interactive and fully responsive design across all devices.
                            </li>
                            <li className="flex items-start gap-2">
                                <ArrowDownRight className="w-5 h-5  shrink-0" />
                               Component-based architecture using React.
                            </li>
                            <li className="flex items-start gap-2">
                                <ArrowDownRight className="w-5 h-5 shrink-0" />
                               Project showcase with detailed descriptions and links.
                            </li>

                        </ul>
                    </div>

                    <div className='w-fit h-fit mt-4'>
                        <h2 className='text-left mb-2'>Technologies Used:</h2>
                        <ul className='flex flex-col items-start gap-3'>
                            <li className="flex items-start gap-2 justify-center">
                                <ArrowDownRight className="w-5 h-5 shrink-0" />
                                <img src={htmlIcon} className="w-5 h-5" alt="HTML" /> React</li>
                            <li className="flex items-start gap-2 justify-center">
                                <ArrowDownRight className="w-5 h-5 shrink-0" />
                                <img src={cssIcon} className="w-5 h-5" alt="CSS" /> Tailwind CSS</li>
                            {/* <li className="flex items-start gap-2 justify-center">
                                <ArrowDownRight className="w-5 h-5 shrink-0" />
                                <img src={jsIcon} className="w-4 h-4" alt="JavaScript" /> JavaScript</li> */}
                            <li className="flex items-start gap-2 justify-center">
                                <ArrowDownRight className="w-5 h-5 shrink-0" />
                                <img src={vercelIcon} className="w-5 h-5" alt="Vercel" /> Vercel</li>
                        </ul>
                    </div>

                </div>

            </div>

        </>
    )
}

export default projectsCard