import React from 'react'
import LogoLoop from './LogoLoop';
import { SiReact, SiHtml5, SiCss, SiJavascript, SiTailwindcss, SiC, SiCplusplus, SiGithub, SiVercel } from 'react-icons/si';
import Magnet from './Magnet'


const skill = () => {

    const techLogos = [
        { node: <SiReact />, ariaLabel: "React" },
        { node: <SiJavascript />, ariaLabel: "JavaScript" },
        { node: <SiTailwindcss />, ariaLabel: "Tailwind CSS" },
        { node: <SiHtml5 />, ariaLabel: "HTML" },
        { node: <SiCss />, ariaLabel: "CSS" },
        { node: <SiC />, ariaLabel: "C" },
        { node: <SiCplusplus />, ariaLabel: "C++" },
        { node: <SiGithub />, ariaLabel: "GitHub" },
        { node: <SiVercel />, ariaLabel: "Vercel" },
    ];
    return (
        <>



            <div className='w-full h-full mt-10 flex-col md:flex-col lg:flex-col flex items-center justify-center' id='skills'>

                <div className=' project-section-heading w-fit h-fit flex items-center justify-center text-center py-0 px-3 rounded-xl mt-5'>
                    <h1 className='text-4xl font-bold text-center p-2 text-white md:text-5xl lg:text-5xl'>Tech <span className='text-blue-500 italic'>Stack</span></h1>
                </div>

                <div>
                    <p className='text-lg text-center text-white'>Here are the technologies I've been working with:</p>
                </div>


                <div className=' w-full h-fit flex flex-wrap  mt-10 gap-2  justify-center items-center text-white  p-3 '>

                    <Magnet padding={50} disabled={false} magnetStrength={5}  >
                        <p className='w-fit px-5 h-fit p-3 bg-black/60 text-center rounded-xl  border-2 border-blue-500 text-lg font-bold italic flex items-center justify-center gap-2 hover:cursor-pointer'><SiC />
                            C</p>
                    </Magnet>


                    <Magnet padding={50} disabled={false} magnetStrength={5}  >
                        <p className='w-fit px-5 h-fit p-3 bg-black/60 text-center rounded-xl  border-2 border-blue-500 text-lg font-bold italic flex items-center justify-center gap-2 hover:cursor-pointer'><SiCplusplus />C++</p>
                    </Magnet>

                    <Magnet padding={50} disabled={false} magnetStrength={5}  >
                        <p className='w-fit px-5 h-fit p-3 bg-black/60 text-center rounded-xl  border-2 border-blue-500 text-lg font-bold italic flex items-center justify-center gap-2 hover:cursor-pointer'><SiHtml5 />HTML</p>
                    </Magnet>



                    <Magnet padding={50} disabled={false} magnetStrength={5}  >
                        <p className='w-fit px-5 h-fit p-3 bg-black/60 text-center rounded-xl  border-2 border-blue-500 text-lg font-bold italic flex items-center justify-center gap-2 hover:cursor-pointer'><SiCss />CSS</p>
                    </Magnet>



                    <Magnet padding={50} disabled={false} magnetStrength={5}  >
                        <p className='w-fit px-5 h-fit p-3 bg-black/60 text-center rounded-xl  border-2 border-blue-500 text-lg font-bold italic flex items-center justify-center gap-2 hover:cursor-pointer'><SiJavascript />JavaScript</p>
                    </Magnet>



                    <Magnet padding={50} disabled={false} magnetStrength={5}  >
                        <p className='w-fit px-5 h-fit p-3 bg-black/60 text-center rounded-xl  border-2 border-blue-500 text-lg font-bold italic flex items-center justify-center gap-2 hover:cursor-pointer'> <SiReact />ReactJS</p>
                    </Magnet>




                    <Magnet padding={50} disabled={false} magnetStrength={5}  >
                        <p className='w-fit px-5 h-fit p-3 bg-black/60 text-center rounded-xl  border-2 border-blue-500 text-lg font-bold italic flex items-center justify-center gap-2 hover:cursor-pointer'> <SiTailwindcss />TailwindCSS</p>
                    </Magnet>




                    <Magnet padding={50} disabled={false} magnetStrength={5}  >
                        <p className='w-fit px-5 h-fit p-3 bg-black/60 text-center rounded-xl  border-2 border-blue-500 text-lg font-bold italic flex items-center justify-center gap-2 hover:cursor-pointer'> <SiGithub />Github</p>
                    </Magnet>




                    <Magnet padding={50} disabled={false} magnetStrength={5}  >
                        <p className='w-fit px-5 h-fit p-3 bg-black/60 text-center rounded-xl  border-2 border-blue-500 text-lg font-bold italic flex items-center justify-center gap-2 hover:cursor-pointer'> <SiVercel />Vercel</p>
                    </Magnet>



                </div>





                <div style={{ height: '98px', position: 'relative', overflow: 'hidden', width: '100%' }} className='mt-10 text-gray-100  bg-black/10  flex items-center justify-center '>
                    {/* Basic horizontal loop */}
                    <LogoLoop

                        logos={techLogos}
                        speed={100}
                        direction="left"
                        logoHeight={40}
                        gap={50}
                        hoverSpeed={0}
                        scaleOnHover
                        // fadeOut
                        // fadeOutColor="#ffffff"
                        ariaLabel="Technology partners"
                    />

                    {/* Vertical loop with deceleration on hover
                    <LogoLoop
                        logos={techLogos}
                        speed={100}
                        direction="left"
                        logoHeight={60}
                        gap={60}
                        hoverSpeed={0}
                        fadeOut
                        useCustomRender={false}
                    /> */}
                </div>

            </div>
        </>
    )
}

export default skill