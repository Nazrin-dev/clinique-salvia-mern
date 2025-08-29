import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightToBracket, faBell, faClock, faComment, faInfo, faStethoscope, faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import Button from './Button';
import { Fade } from "react-awesome-reveal";
import { motion } from 'framer-motion';
import HoverImage from './HoverImage';

function AboutUs() {
  return (
    <section
      className='overflow-visible flex space-x-50 mx-10 my-25
                 flex-col md:flex-row
                 space-x-0 md:space-x-50
                 mx-4 sm:mx-6 md:mx-10
                 my-10 md:my-25'
      style={{ fontFamily: '"DM Sans", sans-serif' }}
    >
      <div className='w-5/12 space-y-13 w-full md:w-5/12'>
        <div>
          <div className='flex space-x-2 text-[rgb(71,83,191)]'>
            <FontAwesomeIcon icon={faStethoscope} className=" text-[23px]" />
            <p className='text-[17px] '>About Us</p>
          </div>
          <div className='space-y-3'>
            <h1 className='text-[40px] font-bold text-[rgb(11, 16, 48)]'>
              Professionals dedicated to your health
            </h1>
            <p className='text-gray-500'>
              Our team of skilled professionals is committed to providing personalized , compassionate care. With a focus
            </p>
          </div>
        </div>

        <div>
          <ul className='space-y-10'>
            <li className='flex space-x-5 '>
              <div className="w-35 h-17 bg-[rgb(146,154,228)] rounded-full  flex justify-center items-center text-[25px]">
                <FontAwesomeIcon icon={faBell} className="text-white text-center" />
              </div>
              <div>
                <h4 className="font-semibold text-[20px] ">Patient-Centered Care</h4>
                <p className="text-gray-600 text-[20 px]">
                  Putting you at the heart of everything we do. Our patient-centered approach ensures personalized...
                </p>
              </div>
            </li>

            <li className='flex space-x-5'>
              <div className="w-35 h-17 bg-[rgb(146,154,228)] flex justify-center items-center text-[25px] rounded-full ">
                <FontAwesomeIcon icon={faThumbsUp} className=" text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-[20px]">Specialist Doctors</h4>
                <p className="text-gray-600 text-[20 px]">
                  Putting you at the heart of everything we do. Our patient-centered approach ensures personalized...
                </p>
              </div>
            </li>

            <li className='flex space-x-5'>
              <div className="w-35 h-17 bg-[rgb(146,154,228)] flex justify-center items-center text-[25px] rounded-full ">
                <FontAwesomeIcon icon={faComment} className="text-white text-center" />
              </div>
              <div>
                <h4 className="font-semibold text-[20px]">24 Hours Service</h4>
                <p className="text-gray-600 text-[20 px]">
                  Putting you at the heart of everything we do. Our patient-centered approach ensures personalized...
                </p>
              </div>
            </li>
          </ul>
        </div>

        <Button />
      </div>

      <div className="w-7/12 grid grid-cols-1 relative w-full md:w-7/12 mt-8 md:mt-0">

        <div className="w-[88%] md:w-[85%] mx-auto">
          <HoverImage
            src="https://html.awaikenthemes.com/dispnsary/images/about-img-1.jpg"
            alt="Clinique Nurse"
            imgClass="w-full h-[380px] object-cover rounded-3xl"
          />
        </div>

        <div
          className="
            w-[220px] sm:w-[260px] md:w-[300px]
            rounded-[40px] p-2 shadow-l bg-white overflow-hidden
            relative mt-4
            md:absolute md:top-10 md:left-[-100px] md:mt-0
          "
        >
          <div className='rounded-t-[40px] border-4 border-white'>
            <HoverImage
              src="https://html.awaikenthemes.com/dispnsary/images/about-img-2.jpg"
              alt="Video Call"
              imgClass="rounded-t-[40px] rounded-b-none"
            />
          </div>
          <div className="text-white bg-[#0d0b3d] mx-1 rounded-b-[40px] text-center py-5 text-[15px] font-bold tracking-wide">
            VIDEO CALL SUPPORT
          </div>
        </div>

        <Fade direction="left" triggerOnce>
          <motion.div
            initial={{ x: 2 }}
            animate={{ x: -20 }}
            transition={{
              repeat: Infinity,
              repeatType: "reverse",
              duration: 0.5,
              ease: "easeInOut",
            }}
            className="
              relative mt-6
              md:absolute md:bottom-10 md:right-2
              w-[92%] max-w-[340px]
              sm:w-[80%] sm:max-w-[360px]
              md:w-[320px] md:max-w-none
              h-auto md:h-[200px]
              bg-[#1e3a8a] text-white
              px-4 sm:px-6 py-4
              rounded-2xl shadow-lg
            "
          >
            <div className="absolute -top-7 -right-5 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black border-[6px] border-white flex items-center justify-center shadow-md">
              <FontAwesomeIcon icon={faClock} className="text-xl sm:text-3xl" />
            </div>

            <div className='flex items-center py-2'>
              <h4 className='font-bold text-lg sm:text-xl'>Opening Hours</h4>
            </div>

            <div className='text-[14px] sm:text-[16px] flex gap-8'>
              <ul className='space-y-2'>
                <li>Mon to Fri</li>
                <li>Saturday</li>
                <li>Sunday</li>
              </ul>
              <ul className='space-y-2'>
                <li>10:30 – 5:00</li>
                <li>10:30 - 07:30</li>
                <li>Closed</li>
              </ul>
            </div>
          </motion.div>
        </Fade>
      </div>
    </section>
  )
}

export default AboutUs
