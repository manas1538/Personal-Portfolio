import React from 'react'
import { FaInstagram } from "react-icons/fa6";
import { FaSquareWhatsapp } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaRegEnvelope } from "react-icons/fa6";
const footer = () => {
    const handleScroll = (selector) => (event) => {
        event.preventDefault();
        const target = document.querySelector(selector);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <>
            <div className='w-full h-full flex justify-center items-center flex-col text-white  '>

                <div className='w-full h-full flex flex-col justify-center items-center gap-5 p-2'>

                    <h1 className='w-fit h-fit p-3 text-4xl text-center '>
                        Every great project starts with a conversation.
                        <br />Let’s create something amazing together!
                    </h1>

                    <a href="mailto:manaskumar1400@gmail.com">
                        <button className='h-fit w-fit py-2 px-6 m-4 mt-2 bg-green-600 rounded-full hover:scale-110 transition-transform duration-300 hover:bg-green-700 cursor-pointer' >
                            Get in Touch
                        </button>
                    </a>

                </div>

                <div className='w-full h-full  flex flex-col justify-center items-center gap-5 p-3 text-white bg-black/20 border-b-2 border-b-mist-200 rounded-xl rounded-b-none md:flex-row lg:flex-row md:items-start md:justify-between lg:itmes-start lg:justify-between  lg:px-20' >

                    <div className=' w-fit h-fit  flex flex-col items-center justify-center p-3 text-justify md:items-start md:justify-start lg:items-start lg:justify-start '>
                        <h2 className='text-3xl'>MANAS</h2>
                        <p className='text-sm'>Your creative partner for digital excellence.</p>
                        <div className='icons flex justify-center items-center gap-4 text-3xl mt-3 md:text-2xl lg:text-2xl md:gap-4 lg:gap-6'>

                            <a href="https://www.instagram.com/manas_1538?igsh=ejJ1dTJrZmNsa3lr" target="_blank" rel="noopener noreferrer">
                                <FaInstagram className='hover:scale-120  transition-transform duration-300 cursor-pointer' />
                            </a>

                            <a href="https://wa.me/918920124846" target="_blank" rel="noopener noreferrer">
                                <FaSquareWhatsapp className='hover:scale-120  transition-transform duration-300 cursor-pointer' />
                            </a>

                            <a href="https://www.linkedin.com/in/manas1538/" target="_blank" rel="noopener noreferrer">
                                <FaLinkedin className='hover:scale-120  transition-transform duration-300 cursor-pointer' />
                            </a>

                            <a href="https://x.com/manas_058" target="_blank" rel="noopener noreferrer">
                                <FaSquareXTwitter className='hover:scale-120  transition-transform duration-300 cursor-pointer' />
                            </a>

                            <a href="mailto:manaskumar1400@gmail.com" target="_blank" rel="noopener noreferrer">
                                <FaRegEnvelope className='hover:scale-120  transition-transform duration-300 cursor-pointer' />
                            </a>
                        </div>
                    </div>

                    <div className='w-fit h-fit flex justify-between items-center gap-10 p-2'>
                        <div className=' w-fit h-fit flex flex-col items-start justify-center p-4 text-justify '>
                            <h3 className='text-lg font-bold'>General</h3>
                            <ul>
                                <li><a href="#home" onClick={handleScroll('#home')} className='hover:scale-110 transition-transform duration-300 cursor-pointer block py-1'>Home</a></li>
                                <li><a href="#about" onClick={handleScroll('#about')} className='hover:scale-110 transition-transform duration-300 cursor-pointer block py-1'>About</a></li>
                                <li><a href="#projects" onClick={handleScroll('#projects')} className='hover:scale-110 transition-transform duration-300 cursor-pointer block py-1'>Projects</a></li>
                                <li><a href="#contact" onClick={handleScroll('#contact')} className='hover:scale-110 transition-transform duration-300 cursor-pointer block py-1'>Contact</a></li>
                            </ul>
                        </div>



                        <div className=' w-fit h-fit  gap-7 flex flex-col items-start justify-center p-4 text-justify '>
                            <h3 className='text-lg font-bold'>Projects</h3>
                            <ul >
                                <a href="https://video-dn.vercel.app/" target="_blank" > <li className='hover:scale-110 transition-transform duration-300 cursor-pointer'>VideoDN!</li> </a>

                                <a href="https://weather-app-lac-ten-13.vercel.app/" target="_blank"> <li className='hover:scale-110 transition-transform duration-300 cursor-pointer'>WeatherAPP</li> </a>

                                <a href="https://manas-portfolio.vercel.app/" target="_blank" > <li className='hover:scale-110 transition-transform duration-300 cursor-pointer'>Portfolio</li> </a>

                                <a href="https://bookhawk.vercel.app/" target="_blank"> <li className='hover:scale-110 transition-transform duration-300 cursor-pointer'>BookHawk</li> </a>
                            </ul>
                        </div>



                    </div>

                    <div className='w-fit h-fit p-4 gap-5 text-justify '>
                        <h3 className='text-lg font-bold'>Reach Out</h3>
                        <p>Have a project in mind? Let's discuss how we can bring your ideas to life!</p>
                        <a href="mailto:manaskumar1400@gmail.com " target='blank'></a> <div className='w-fit h-fit flex justify-center items-center gap-2 mt-4 '>
                            <FaRegEnvelope className='text-lg' />
                            <p className='text-blue-500 hover:cursor-pointer hover:text-blue-600'>manaskumar1400@gmail.com </p>
                        </div>
                    </div>


                </div >
                <div className="w-full h-fit bg-black/20  border-t-mist-200 text-white py-2 text-center">
                    <p>&copy; {new Date().getFullYear()} Manas. All rights reserved.</p>
                </div>


            </div>


        </>
    )
}

export default footer