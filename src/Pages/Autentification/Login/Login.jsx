import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { axiosRequest } from '../../../utils/axiosRequest';
import { ACCOUNT_LOGIN } from '../../../config/api-routes';
import { saveToken } from '../../../utils/token';





// MUI

import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useTranslation } from 'react-i18next';




import logo from '../../../assets/logo.svg'

import sosial from "../../../assets/sosial.svg"



// MUI

import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import MenuIcon from '@mui/icons-material/Menu';
import toast from 'react-hot-toast';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,


  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(1),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',

  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    [theme.breakpoints.up('sm')]: {
      width: '16ch',
      '&:focus': {
        width: '22ch',
      },
    },
  },
}));



const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    right: -3,
    top: 13,
    border: `2px solid ${theme.palette.background.paper}`,
    padding: '0 4px',
  },
}));


const Login = () => {


    const { t, i18n } = useTranslation()
      const [lng, setLng] = useState("en")
  
      const changeLanguage = (language) => {
          i18n.changeLanguage(language)
      }
    
  
  
  
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };



  const navigate = useNavigate()

  async function logIn(e) {
    e.preventDefault()
    
    let user = {
      userName: e.target["userName"].value,
      password: e.target["password"].value
    }

    try {   
      const { data } = await axiosRequest.post(ACCOUNT_LOGIN, user)
      console.log(data);
    
      if (data.statusCode === 200) {
        saveToken(data.data);
        navigate("/");
        toast.success("Logged in successfully");
      }
      
    } catch (error) {
      console.log(error);
      toast.error("Incorrect login or password")
      
    }
}


  return (
    <>
      
      <header className='w-[100%] h-[80px]  border-b-[1.5px] border-[#ccc] flex justify-center items-center  backdrop-filter backdrop-blur bg-opacity-50 fixed '>

        <div className='w-[85%] sm:w-[90%] m-auto  flex justify-between items-center'>

          <div className='hidden sm:flex sm:items-center '>
            <IconButton>
              <MenuIcon />
            </IconButton>


            <h1 className='text-[24px] font-semibold pl-[10px]' >
              {t("footer.exclusive")}
            </h1>

          </div>
          <img className='sm:hidden' src={logo} alt="" />

          <div className='hidden sm:flex items-center'>

            <Link to={'/cart'}>

              <IconButton aria-label="cart">
                <StyledBadge badgeContent={4} color="secondary">
                  <ShoppingCartIcon />
                </StyledBadge>
              </IconButton>

            </Link>

            <Link to={"/profile"}>

              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                sx={{ marginLeft: "10px" }}

                color="inherit"
              >
                <AccountCircle />
              </IconButton>

            </Link>
          </div>

          <div className='w-[25%] flex justify-between  sm:hidden items-center '>

            <NavLink to="/" className="text-[16px] font-medium  ">
              {t("navbar.home")}
            </NavLink>

            <NavLink to="/contact" className="text-[16px] font-medium ">
              {t("navbar.contact")}
            </NavLink>

            <NavLink to="/about" className="text-[16px] font-medium ">
              {t("navbar.about")}
            </NavLink>

            <NavLink to="/registration" className="text-[16px] font-medium ">
              {t("navbar.registration")}
            </NavLink>

          </div>


          <div className='w-[36%] flex justify-between sm:hidden items-center '>
            <Search sx={{ backgroundColor: "whitesmoke" }}>
              <SearchIconWrapper >
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase

                placeholder="Search…"
                inputProps={{ 'aria-label': 'search' }}
              />
            </Search>



            <IconButton>
              <FavoriteBorderIcon />
            </IconButton>



            <IconButton aria-label="cart">
              <StyledBadge badgeContent={4} color="secondary">
                <ShoppingCartIcon />
              </StyledBadge>
            </IconButton>


            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"

              color="inherit"
            >
              <AccountCircle />
            </IconButton>
          </div>

        </div>
      </header>

      
      <div className="w-[100%] h-[100%] pt-[150px] pb-[150px] ">

        <section className='w-[30%]  m-auto   mt-[100px] sm:mt-[15%]  sm:w-[85%]  '>

          <h1 className='text-[35px] tracking-[1px] font-medium'>{t("logIn.logIn")}</h1>

          <p className='text-[16px] pt-[7px] font-medium'>{t("logIn.p1")}</p>



          <form onSubmit={logIn} className='w-[100%]  '>



            <TextField
              sx={{ marginTop: 5 }}
              id="userName"
              fullWidth
              label="Name"
              name="userName"  
            />
            <FormControl sx={{ width: '100%', marginTop: 3 }} variant="outlined" id="password">
              <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
              <OutlinedInput
                id="password"
                name="password"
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
                label="Password"
              />
            </FormControl>



            <p className='text-[17px] font-medium text-center pt-[40px] text-[#DB4444] cursor-pointer'>{t("logIn.p2")}</p>
            <button className="w-[100%] h-[55px] mt-[25px] bg-[#DB4444] rounded-[5px] text-[white] outline-none font-medium text-[16px] " type="submit">{t("logIn.login") }</button>


          </form>






        </section>

      </div>



      <footer className='w-[100%] h-[370px] sm:h-[945px] bg-[black]'>


        <div className='w-[100%] h-[300px] sm:h-[850px] flex justify-center sm:justify-start items-center sm:items-start '>


          <div className='w-[85%]  m-auto flex justify-between sm:flex-wrap '>


            <div className='w-[20%] sm:w-[100%]'>
              <h1 className='text-[27px] text-white font-medium  tracking-[1px]' >{t('footer.exclusive')}</h1>

              <p className='text-[22px] pt-[15px] font-medium text-white'>{t('footer.subscribe')}</p>

              <p className='text-[17px] text-[#FAFAFA] pt-[15px]'> {t('footer.get')}</p>

              <div className='w-[100%] mt-[15px] flex justify-between items-center px-5 h-[50px] rounded-[4px] border-2 border-[white]'>

                <input className='w-[60%] h-[50px] bg-transparent outline-none border-none text-[#FAFAFA]' type="email" placeholder='Enter your email' />

                <SendIcon sx={{ color: "white" }} />
              </div>
            </div>


            <div className='w-[20%] sm:w-[100%] sm:mt-[40px]'>
              <h1 className='text-[22px] text-white font-medium ' >{t('footer.support')}</h1>

              <p className='text-[16px] pt-[20px] font-medium text-[#FAFAFA]'>111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.</p>

              <p className='text-[16px] text-[#FAFAFA] pt-[15px]'>exclusive@gmail.com</p>

              <p className='text-[16px] text-[#FAFAFA] pt-[15px] font-normal'>+88015-88888-9999</p>


            </div>


            <div className='w-[15%] sm:w-[45%] sm:mt-[40px]'>
              <h1 className='text-[22px] text-white font-medium ' >{t('footer.account')}</h1>

              <p className='text-[16px] pt-[20px]  text-[#FAFAFA]'>{t('footer.mayAccount')}</p>

              <p className='text-[16px] text-[#FAFAFA] pt-[15px]'>{t('footer.cart')}</p>

              <p className='text-[16px] text-[#FAFAFA] pt-[15px] font-normal'>{t('footer.wishlist')}</p>

              <p className='text-[16px] text-[#FAFAFA] pt-[15px] font-normal'>{t('footer.shop')}</p>


            </div>


            <div className='w-[15%] sm:w-[45%] sm:mt-[40px]'>
              <h1 className='text-[22px] text-white font-medium ' >{t('footer.qk')}</h1>

              <p className='text-[16px] pt-[20px]  text-[#FAFAFA]'>{t('footer.pp')}</p>

              <p className='text-[16px] text-[#FAFAFA] pt-[15px]'>{t('footer.tou')}</p>

              <p className='text-[16px] text-[#FAFAFA] pt-[15px] font-normal'>{t('footer.faq')}</p>
              <p className='text-[16px] text-[#FAFAFA] pt-[15px] font-normal'>{t('footer.contact')}</p>

            </div>

            <div className='w-[16%] sm:w-[100%] sm:mt-[40px]'>
              <h1 className='text-[22px] text-white font-medium ' >{t('footer.social')} </h1>

              <img className='mt-[20px]' src={sosial} alt="" />

            </div>

          </div>
        </div>


        <div className='border-t-[1.5px] h-[70px] border-[#2c2c2c] flex justify-center items-center '>

          <p className='text-[16px] font-normal text-[#4b4b4b] text-center sm:pt-[20px] w-[45%] '> {t("footer.copy")}</p>
        </div>
      </footer>



    
    
    </>
  )
}

export default Login