import React, { useState } from 'react'

import "../../index.css"
// import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
// const data = [
//   { month: "Jan", revenue: 10 },
//   { month: "Feb", revenue: 20 },
//   { month: "Mar", revenue: 15 },
//   { month: "Apr", revenue: 25 },
//   { month: "May", revenue: 40 },
//   { month: "Jun", revenue: 35 },
//   { month: "Jul", revenue: 30 },
//   { month: "Aug", revenue: 45 },
//   { month: "Sep", revenue: 30 },
//   { month: "Oct", revenue: 20 },
//   { month: "Nov", revenue: 25 },
//   { month: "Dec", revenue: 15 },
// ];
// Photo

import phone from "../../assets/phone.svg"
import mail from "../../assets/mail.svg"

import TextField from '@mui/material/TextField';
import { useTranslation } from 'react-i18next';

const Concat = () => {

   const { t, i18n } = useTranslation()
      const [lng, setLng] = useState("en")
  
      const changeLanguage = (language) => {
          i18n.changeLanguage(language)
      }
    
  
  return (
    <>

      <div className="dark:bg-[#282861] pt-[15%] pb-[15%]">


        <section className="w-[85%] h-[500px] sm:h-[1130px] sm:mt-[15%] m-auto  flex justify-between sm:flex-wrap  " >

          <div className='w-[30%] h-[450px] rounded-lg shadow-xl sm:w-[100%] sm:shadow-2xl '>

            <div className='w-[80%] h-[155px] m-auto border-b-2 border-[#dddddd] mt-[15%]' >

              <div className="w-[55%] flex items-center   " >

                <img src={phone} alt="" />

                <h1 className="text-[20px] font-semibold pl-[12%] ">
                  {t("contact.ctu")}
                </h1>

              </div>

              <h1 className='text-[15px] pt-[20px] font-medium'>{t("contact.p1")}</h1>

              <p className="text-[15px] font-medium pt-[10px]" >{t("contact.p2")}</p>


            </div>



            <div className='w-[80%] h-[180px] m-auto  mt-[10%]' >

              <div className="w-[60%] flex items-center   " >

                <img src={mail} alt="" />

                <h1 className="text-[20px] font-semibold pl-[10%] ">
                  {t("contact.wtu")}
                </h1>

              </div>

              <h1 className='text-[15px] pt-[20px] font-medium'>{t("contact.p3")}</h1>

              <p className="text-[15px] font-medium pt-[10px]" >{t("contact.p4")}</p>

              <p className="text-[15px] font-medium pt-[10px]" >{t("contact.p5")}</p>



            </div>


          </div>


          <div className="w-[67%] h-[450px] rounded-lg shadow-xl sm:w-[100%] sm:h-[550px] sm:shadow-2xl" >

            <div className='w-[90%] flex justify-between  m-auto  sm:flex-wrap mt-[8%] sm:mt-[2%] ' >

              <div className='w-[31%] sm:mt-[20px] sm:w-[100%]'>

                <TextField fullWidth id="outlined-basic" label={t("contact.name")} variant="outlined" />
              </div>

              <div className='w-[31%] sm:mt-[20px] sm:w-[100%]'>

                <TextField fullWidth id="outlined-basic" label={t("contact.email")} variant="outlined" />
              </div>

              <div className='w-[31%] sm:mt-[20px] sm:w-[100%]'>

                <TextField fullWidth id="outlined-basic" label={t("contact.phone")} variant="outlined" />
              </div>

            </div>

            <div className='w-[90%] m-auto mt-[5%] sm:mt-[10%]'>
              <TextField
                id="outlined-multiline-static"
                sx={{ width: "100%" }}
                multiline
                rows={6}
                defaultValue={t("contact.yourMas")}
              />

            </div>


            <div className='w-[90%] m-auto  flex justify-end  mt-[5%]  sm:mt-[10%]  '>

              <button className='w-[30%] tracking-[1px] sm:w-[60%] h-[55px] bg-[#DB4444] text-[15px] font-normal   text-[white] rounded-[5px] btnMes'>

                {t("contact.btn")}
              </button>

            </div>




          </div>

        </section>


      </div>

{/* 
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="revenue" stroke="#007bff" strokeWidth={2} dot={{ r: 5 }} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer> */}



    </>
  )
}

export default Concat