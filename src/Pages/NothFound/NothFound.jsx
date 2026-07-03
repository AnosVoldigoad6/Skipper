import React, { useState } from 'react'
import { NavLink } from "react-router-dom"
import "../../App.css"
import { useTranslation } from 'react-i18next'


const NotFound = () => {

   const { t, i18n } = useTranslation()
      const [lng, setLng] = useState("en")
  
      const changeLanguage = (language) => {
          i18n.changeLanguage(language)
      }



  return (

    <div className=''>
      <section className='w-[65%] h-[350px]   m-auto mt-[12%]  sm:w-[90%] '>

        <h1 className='text-center font-medium text-[100px] dark:text-[white] sm:text-[50px] sm:pt-[50px]'>{t("notFound.notFound") }</h1>

        <p className='text-center  text-[15px] pt-[20px] font-medium dark:text-[white] sm:text-[17px] sm:pt-[10px] '>Your visited page not found. You may go home page.</p>

        <div className='flex items-center justify-center  m-auto mt-[50px] '>


          <button className='w-[26%] h-[55px] rounded-[3px] bg-[#DB4444] sm:w-[70%]'>
            <NavLink to="/" >

              <p className='text-[15px] font-medium text-white'>
                {t("notFound.btn")}

              </p>


            </NavLink>
          </button>



        </div>


      </section>

    </div>














  )
}

export default NotFound