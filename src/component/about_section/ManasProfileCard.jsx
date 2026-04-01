import ProfileCard from './ProfileCard'
import manasDP from '../../assets/manas11.jpg'
import { MoveRight } from 'lucide-react';
import { Link } from "react-router-dom";



const ManasProfileCard = ({ buttonHeading="Learn More" }) => {
  return (
    <>

                <div className='w-full h-full md:flex-row lg:w-[90%] flex items-center justify-center md:items-center md:justify-center lg:items-center lg:justify-center flex-col lg:flex-row mt-10 p-10  gap-6  bg-black/20 rounded-xl '>


                    <div className='w-fit h-fit flex items-center justify-center p-5  rounded-xl'>

                        <ProfileCard

                            name="Manas"
                            title="Frontend Developer"
                            handle="manas_1538"
                            status="Available"
                            contactText="Contact Me"
                            avatarUrl={manasDP}
                            showUserInfo={true}
                            enableTilt={true}
                            enableMobileTilt={false}
                            onContactClick={() => window.location.href = "mailto:manaskumar1400@gmail.com"}
                            behindGlowColor="rgba(125, 190, 255, 0.67)"
                            iconUrl="/assets/demo/iconpattern.png"
                            behindGlowEnabled
                            innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
                        />
                    </div>


                    <div className='w-full h-full flex items-center justify-center
                      flex-col  p-5  lg:gap-10 gap-5 rounded-xl'>

                        <h1 className='text-5xl p-2 text-white text-center'>Frontend <span className='text-yellow-500'>Developer</span></h1>
                        <p className='p-2 text-center text-lg text-white'>I’m a passionate Frontend Developer focused on building clean, responsive, and user-friendly web interfaces. I enjoy transforming ideas into visually appealing digital experiences that not only look good but also perform smoothly across all devices.

                            I work with modern frontend technologies to create fast, accessible, and interactive applications. With a strong eye for design and attention to detail, I aim to deliver interfaces that are intuitive, engaging, and aligned with user needs.

                            Currently, I am pursuing a Bachelor of Computer Applications (BCA), where I am strengthening my technical foundation while actively building real-world projects and improving my practical skills.

                            I’m continuously learning, adapting to new tools and trends, and striving to create impactful user experiences that truly make a difference.</p>

                       <div className=' w-fit h-fit flex justify-center items-center'>
                            <Link to="/education" className='bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-xl hover:scale-105 transition-transform duration-300 cursor-pointer w-fit flex justify-center items-center gap-3'>
                                {buttonHeading} <MoveRight className='mt-1' />
                            </Link>
                        </div>

                    </div>



                </div>


    </>
  )
}

export default ManasProfileCard