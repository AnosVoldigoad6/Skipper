import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { axiosRequest } from '../../../utils/axiosRequest';
import { ACCOUNT_REGISTER } from '../../../config/api-routes';
import { saveToken } from '../../../utils/token';
import toast from 'react-hot-toast';


import "../../../index.css"

// MUI


import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';


// Photo

import google from '../../../assets/google.svg'

const SignUp = () => {

  const { t, i18n } = useTranslation()
      const [lng, setLng] = useState("en")
  
      const changeLanguage = (language) => {
          i18n.changeLanguage(language)
      }
    

  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    userName: "",
    phoneNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };


  async function register(e) {
    e.preventDefault();

  
   
    try {
      const response = await axiosRequest.post(ACCOUNT_REGISTER, formData);
      const { data, statusCode } = response.data;

      if (statusCode === 200) {
        saveToken(data);
        toast.success("Account created successfully");
        navigate('/');
      } else {
        console.error('Registration failed:', data);
      }
    } catch (error) {
      console.error('Error during registration:', error);
      toast.error("Error during registration:")
    }
  }



  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };


  return (
    <>

      <div className='dark:bg-[#282861] pb-[15%] pt-[15%]'>

        <section className='w-[28%]  m-auto sm:mt-[15%]  sm:w-[85%]  '>

          <h1 className='text-[35px] tracking-[1px] font-medium'>{t("singUp.caan")}</h1>

          <p className='text-[16px] font-medium pt-[5px]'>{t("singUp.p1")}</p>


          <form
            onSubmit={register}
            className='w-[100%]   '>



            <TextField
              sx={{ marginTop: 6 }}
              id="userName"
              value={formData.userName}
              onChange={handleInputChange}
              fullWidth label={t("singUp.name")} />

            <TextField sx={{ marginTop: 3 }}
              value={formData.phoneNumber }
              id="phoneNumber"
              onChange={handleInputChange}
              fullWidth label={t("singUp.emailOrPhone")}
            />


            <TextField sx={{ marginTop: 3 }}
              value={formData.email}
              id="email"
              onChange={handleInputChange}
              fullWidth label="Email"
            />


            <FormControl sx={{ width: '100%', marginTop: 3 }} variant="outlined">
              <InputLabel htmlFor="outlined-adornment-password">Confirm Password</InputLabel>
              <OutlinedInput

                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}

                type={showPassword ? 'text' : 'password'}
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
                label="confirmPassword"
              />
            </FormControl>


            <FormControl sx={{ width: '100%', marginTop: 3 }} variant="outlined">
              <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
              <OutlinedInput
              
                id="password"
                value={formData.password}
                onChange={handleInputChange}

                type={showPassword ? 'text' : 'password'}
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
                label={t("singUp.password")}
              />
            </FormControl>


            <button

              type='submit'
              
              className='w-[100%] h-[55px] btnMes bg-[#DB4444] rounded-[5px] mt-[50px] text-[15px] font-normal tracking-[0.5px] text-[white]'>

              {t("singUp.ca")}

            </button>


            <div className='w-[100%] h-[55px] rounded-[5px] border border-[gray] mt-[20px] flex items-center justify-center '>

              <img src={google} alt="" />

              <p className='text-[15px] pl-[20px]'>{t("singUp.singUp")}</p>

            </div>



          </form>


          <div className='w-[100%] h-[40px] rounded-[5px]  mt-[10px] flex items-center justify-center '>

            <p className='text-[16px] font-medium tracking-[0.5px]'>{t("singUp.aha")}?</p>

            <NavLink to="/login" style={{marginLeft:"20px"}}>

              <p className='text-[15px] font-medium  border-b-1 border-[#cfcece] '> {t("singUp.login")}</p>

            </NavLink>



          </div>



        </section>

      </div>



    </>
  )
}

export default SignUp