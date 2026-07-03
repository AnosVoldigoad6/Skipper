// import React, { useEffect, useState } from 'react'
// import { useTranslation } from 'react-i18next'
// import { Link, NavLink, Outlet } from 'react-router-dom'
// import { useDispatch, useSelector } from 'react-redux'
// import { getCart } from '../api/Cart'
// import { destroyToken } from '../utils/token'





// // Photo

// import logo from '../assets/logo.svg'
// import sosial from "../assets/sosial.svg"


// // MUI

// import { styled, alpha } from '@mui/material/styles';
// import InputBase from '@mui/material/InputBase';
// import SearchIcon from '@mui/icons-material/Search';
// import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
// import IconButton from '@mui/material/IconButton';
// import Badge from '@mui/material/Badge';
// import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
// import AccountCircle from '@mui/icons-material/AccountCircle';
// import Button from '@mui/material/Button';
// import SendIcon from '@mui/icons-material/Send';
// import MenuIcon from '@mui/icons-material/Menu';
// import Dialog from '@mui/material/Dialog';
// import DialogTitle from '@mui/material/DialogTitle';
// import DialogContent from '@mui/material/DialogContent';
// import DialogActions from '@mui/material/DialogActions';
// import CloseIcon from '@mui/icons-material/Close';
// import Typography from '@mui/material/Typography';
// import Menu from '@mui/material/Menu';
// import MenuItem from '@mui/material/MenuItem';
// import LogoutIcon from '@mui/icons-material/Logout';
// import LanguageIcon from '@mui/icons-material/Language';


// const BootstrapDialog = styled(Dialog)(({ theme }) => ({
//     '& .MuiDialogContent-root': {
//         padding: theme.spacing(2),
//     },
//     '& .MuiDialogActions-root': {
//         padding: theme.spacing(1),
//     },
// }));

// const Search = styled('div')(({ theme }) => ({
//     position: 'relative',
//     borderRadius: theme.shape.borderRadius,


//     marginLeft: 0,
//     width: '100%',
//     [theme.breakpoints.up('sm')]: {
//         marginLeft: theme.spacing(1),
//         width: 'auto',
//     },
// }));

// const SearchIconWrapper = styled('div')(({ theme }) => ({
//     padding: theme.spacing(0, 2),
//     height: '100%',
//     position: 'absolute',
//     pointerEvents: 'none',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
// }));

// const StyledInputBase = styled(InputBase)(({ theme }) => ({
//     color: 'inherit',
//     width: '100%',

//     '& .MuiInputBase-input': {
//         padding: theme.spacing(1, 1, 1, 0),
//         // vertical padding + font size from searchIcon
//         paddingLeft: `calc(1em + ${theme.spacing(4)})`,
//         transition: theme.transitions.create('width'),
//         [theme.breakpoints.up('sm')]: {
//             width: '16ch',
//             '&:focus': {
//                 width: '22ch',
//             },
//         },
//     },
// }));



// const StyledBadge = styled(Badge)(({ theme }) => ({
//     '& .MuiBadge-badge': {
//         right: -3,
//         top: 13,
//         border: `2px solid ${theme.palette.background.paper}`,
//         padding: '0 4px',
//     },
// }));


// const Layout = () => {

//     const { t, i18n } = useTranslation()
//     const [lng, setLng] = useState("en")

//     const changeLanguage = (language) => {
//         i18n.changeLanguage(language)
//     }

//     const scrollToTop = () => {
//         const scrollStep = -window.scrollY / 30;
//         const scrollInterval = setInterval(() => {
//             if (window.scrollY !== 0) {
//                 window.scrollBy(0, scrollStep);
//             } else {
//                 clearInterval(scrollInterval);
//             }
//         }, 20);
//     };

//     const [open, setOpen] = useState(false);

//     const handleClickOpen = () => {
//         setOpen(true);
//     };
//     const handleClose = () => {
//         setOpen(false);
//     };


//     const [anchorEl, setAnchorEl] = useState(null);
//     const open1 = Boolean(anchorEl);
//     const handleClick = (event) => {
//         setAnchorEl(event.currentTarget);
//     };
//     const handleClose1 = () => {
//         setAnchorEl(null);
//     };


//     const [anchorEl1, setAnchorEl1] = useState(null);
//     const open2 = Boolean(anchorEl1);
//     const handleClick1 = (event) => {
//         setAnchorEl1(event.currentTarget);
//     };
//     const handleClose2 = () => {
//         setAnchorEl1(null);
//     };


//     const cartData = useSelector((state) => state?.cart?.cartData)
//     const dispatch = useDispatch()

//     useEffect(() => {
//         dispatch(getCart())
//     }, [dispatch])

//     return (
//         <>



//             <header className='w-[100%] h-[80px]  border-b-[1.5px] border-[#ccc] flex justify-center items-center  backdrop-filter backdrop-blur bg-opacity-50 fixed '>

//                 <div className='w-[85%] sm:w-[90%] m-auto  flex justify-between items-center'>

//                     <div className='hidden sm:flex sm:items-center '>
//                         <IconButton onClick={handleClickOpen}>
//                             <MenuIcon />
//                         </IconButton>

//                         <BootstrapDialog
//                             onClose={handleClose}
//                             aria-labelledby="customized-dialog-title"
//                             open={open}
//                         >
//                             <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
//                                 Pages
//                             </DialogTitle>
//                             <IconButton
//                                 aria-label="close"
//                                 onClick={handleClose}
//                                 sx={(theme) => ({
//                                     position: 'absolute',
//                                     right: 8,
//                                     top: 8,
//                                     color: theme.palette.grey[500],
//                                 })}
//                             >
//                                 <CloseIcon />
//                             </IconButton>
//                             <DialogContent dividers>

//                                 <Typography gutterBottom sx={{ width: "280px", textAlign: "center", marginTop: "10px" }}>
//                                     <NavLink onClick={handleClose} to="/" className="text-[20px]  font-medium  ">
//                                         {t("navbar.home")}
//                                     </NavLink>
//                                 </Typography>

//                                 <Typography gutterBottom sx={{ width: "280px", textAlign: "center", marginTop: "20px" }}>

//                                     <NavLink onClick={handleClose} to="/contact" className="text-[20px] font-medium ">
//                                         {t("navbar.contact")}
//                                     </NavLink>
//                                 </Typography>

//                                 <Typography gutterBottom sx={{ width: "280px", textAlign: "center", marginTop: "20px" }}>
//                                     <NavLink onClick={handleClose} to="/about" className="text-[20px] font-medium ">
//                                         {t("navbar.about")}
//                                     </NavLink>
//                                 </Typography>

//                                 <Typography gutterBottom sx={{ width: "280px", textAlign: "center", marginTop: "20px" }}>
//                                     <NavLink onClick={handleClose} to="/registration" className="text-[20px] font-medium ">
//                                         {t("navbar.registration")}
//                                     </NavLink>
//                                 </Typography>

//                             </DialogContent>

//                         </BootstrapDialog>



//                         <h1 className='text-[24px] font-semibold pl-[10px]' >
//                             {t("footer.exclusive")}
//                         </h1>

//                     </div>
//                     <img className='sm:hidden' src={logo} alt="" />

//                     <div className='hidden sm:flex items-center'>

//                         <Link to="/cart">
//                             <IconButton aria-label="cart">
//                                 <StyledBadge
//                                     badgeContent={cartData?.map((el) => el.totalProducts)}
//                                     color="secondary"
//                                 >
//                                     <ShoppingCartIcon />
//                                 </StyledBadge>
//                             </IconButton>
//                         </Link>


//                         <IconButton
//                             size="large"
//                             aria-label="account of current user"
//                             aria-controls="menu-appbar"
//                             aria-haspopup="true"
//                             onClick={handleClick}
//                             color="inherit"
//                         >
//                             <AccountCircle />
//                         </IconButton>

//                         <Menu

//                             id="basic-menu"
//                             anchorEl={anchorEl}
//                             open={open1}
//                             onClose={handleClose1}
//                             MenuListProps={{
//                                 'aria-labelledby': 'basic-button',
//                             }}
//                         >
//                             <MenuItem>
//                                 <Link to="/profile">
//                                     <div className='flex items-center justify-between'>

//                                         <AccountCircle />

//                                         <h1 className='text-[16px] font-medium pl-[20px]'>
//                                             {t("footer.account")}
//                                         </h1>

//                                     </div>
//                                 </Link>
//                             </MenuItem>


//                             <MenuItem onClick={handleClick1}>
//                                 <LanguageIcon />
//                                 <h1 className='text-[16px] font-medium pl-[20px]'>
//                                     {t("profile.languages")}
//                                 </h1>


//                             </MenuItem>



//                             <MenuItem onClick={destroyToken}>
//                                 <LogoutIcon />

//                                 <h1 className='text-[16px] font-medium pl-[20px]'>
//                                     {t("profile.logout")}
//                                 </h1>
//                             </MenuItem>
//                         </Menu>

//                         <Menu
//                             id="basic-menu"
//                             anchorEl={anchorEl1}
//                             open={open2}
//                             onClose={handleClose2}
//                             MenuListProps={{
//                                 'aria-labelledby': 'basic-button',
//                             }}
//                         >
//                             <MenuItem onClick={() => { changeLanguage('en'); handleClose1(); handleClose2(); }}>
//                                 <h1 className='text-[16px] font-medium'>
//                                     En
//                                 </h1>
//                             </MenuItem>
//                             <MenuItem onClick={() => { changeLanguage('ru'); handleClose1(); handleClose2(); }}>
//                                 <h1 className='text-[16px] font-medium'>
//                                     Ru
//                                 </h1>
//                             </MenuItem>
//                         </Menu>


//                     </div>

//                     <div
//                         className={`flex justify-between sm:hidden items-center ${i18n.language === "ru" ? "w-[35%]" : "w-[25%]"
//                             }`}
//                     >
//                         <NavLink to="/" className="text-[16px] font-medium">
//                             {t("navbar.home")}
//                         </NavLink>

//                         <NavLink to="/contact" className="text-[16px] font-medium">
//                             {t("navbar.contact")}
//                         </NavLink>

//                         <NavLink to="/about" className="text-[16px] font-medium">
//                             {t("navbar.about")}
//                         </NavLink>

//                         <NavLink to="/registration" className="text-[16px] font-medium">
//                             {t("navbar.registration")}
//                         </NavLink>
//                     </div>


//                     <div className='w-[36%] flex justify-between sm:hidden items-center '>
//                         <Search sx={{ backgroundColor: "whitesmoke" }}>
//                             <SearchIconWrapper >
//                                 <SearchIcon />
//                             </SearchIconWrapper>
//                             <StyledInputBase

//                                 placeholder="Search…"
//                                 inputProps={{ 'aria-label': 'search' }}
//                             />
//                         </Search>



//                         <IconButton>
//                             <FavoriteBorderIcon />
//                         </IconButton>


//                         <Link to="/cart">
//                             <IconButton aria-label="cart">
//                                 <StyledBadge
//                                     badgeContent={cartData?.map((el) => el.totalProducts)}
//                                     color="secondary"
//                                 >
//                                     <ShoppingCartIcon />
//                                 </StyledBadge>
//                             </IconButton>
//                         </Link>



//                         <IconButton
//                             size="large"
//                             aria-label="account of current user"
//                             aria-controls="menu-appbar"
//                             aria-haspopup="true"
//                             onClick={handleClick}
//                             color="inherit"
//                         >
//                             <AccountCircle />
//                         </IconButton>

//                         <Menu

//                             id="basic-menu"
//                             anchorEl={anchorEl}
//                             open={open1}
//                             onClose={handleClose1}
//                             MenuListProps={{
//                                 'aria-labelledby': 'basic-button',
//                             }}
//                         >
//                             <MenuItem>
//                                 <Link to="/profile">
//                                 <div className='flex items-center justify-between'>
                                    
//                                 <AccountCircle />
                                    
//                                     <h1 className='text-[16px] font-medium pl-[20px]'>
//                                             {t("footer.account")}
//                                     </h1>

//                                 </div>
//                                 </Link>
//                             </MenuItem>


//                             <MenuItem onClick={handleClick1}>
//                                 <LanguageIcon />
//                                 <h1 className='text-[16px] font-medium pl-[20px]'>
//                                     {t("profile.languages")}
//                                 </h1>

                                
//                             </MenuItem>



//                             <MenuItem onClick={destroyToken}>
//                                 <LogoutIcon />

//                                 <h1 className='text-[16px] font-medium pl-[20px]'>
//                                     {t("profile.logout")}
//                                 </h1>
//                             </MenuItem>
//                         </Menu>

//                         <Menu
//                             id="basic-menu"
//                             anchorEl={anchorEl1}
//                             open={open2}
//                             onClose={handleClose2}
//                             MenuListProps={{
//                                 'aria-labelledby': 'basic-button',
//                             }}
//                         >
//                             <MenuItem onClick={() => { changeLanguage('en'); handleClose1(); handleClose2(); }}>
//                                 <h1 className='text-[16px] font-medium'>
//                                     En
//                                 </h1>
//                             </MenuItem>
//                             <MenuItem onClick={() => { changeLanguage('ru'); handleClose1(); handleClose2(); }}>
//                                 <h1 className='text-[16px] font-medium'>
//                                     Ru
//                                 </h1>
//                             </MenuItem>
//                         </Menu>
//                     </div>

//                 </div>
//             </header>




//             <Outlet />


//             <div className='w-[85%] m-auto flex justify-end mt-[40px] pb-[50px] relative'>
//                 <button
//                     onClick={scrollToTop}
//                     className='w-[46px] h-[46px] rounded-[50%] bg-[whitesmoke] flex items-center justify-center fixed bottom-[20px] right-[5%]'>
//                     <svg
//                         className='w-[24px] h-[24px]'
//                         data-slot="icon"
//                         fill="none"
//                         stroke-width="1.5"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                         xmlns="http://www.w3.org/2000/svg"
//                         aria-hidden="true">
//                         <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18"></path>
//                     </svg>
//                 </button>
//             </div>




//             <footer className='w-[100%] h-[370px] sm:h-[945px] bg-[black]'>


//                 <div className='w-[100%] h-[300px] sm:h-[850px] flex justify-center sm:justify-start items-center sm:items-start '>


//                     <div className='w-[85%]  m-auto flex justify-between sm:flex-wrap '>


//                         <div className='w-[20%] sm:w-[100%]'>
//                             <h1 className='text-[27px] text-white font-medium  tracking-[1px]' >{t('footer.exclusive')}</h1>

//                             <p className='text-[22px] pt-[15px] font-medium text-white'>{t('footer.subscribe')}</p>

//                             <p className='text-[17px] text-[#FAFAFA] pt-[15px]'> {t('footer.get')}</p>

//                             <div className='w-[100%] mt-[15px] flex justify-between items-center px-5 h-[50px] rounded-[4px] border-2 border-[white]'>

//                                 <input className='w-[60%] h-[50px] bg-transparent outline-none border-none text-[#FAFAFA]' type="email" placeholder='Enter your email' />

//                                 <SendIcon sx={{ color: "white" }} />
//                             </div>
//                         </div>


//                         <div className='w-[20%] sm:w-[100%] sm:mt-[40px]'>
//                             <h1 className='text-[22px] text-white font-medium ' >{t('footer.support')}</h1>

//                             <p className='text-[16px] pt-[20px] font-medium text-[#FAFAFA]'>111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.</p>

//                             <p className='text-[16px] text-[#FAFAFA] pt-[15px]'>exclusive@gmail.com</p>

//                             <p className='text-[16px] text-[#FAFAFA] pt-[15px] font-normal'>+88015-88888-9999</p>


//                         </div>


//                         <div className='w-[15%] sm:w-[45%] sm:mt-[40px]'>
//                             <h1 className='text-[22px] text-white font-medium ' >{t('footer.account')}</h1>

//                             <p className='text-[16px] pt-[20px]  text-[#FAFAFA]'>{t('footer.mayAccount')}</p>

//                             <p className='text-[16px] text-[#FAFAFA] pt-[15px]'>{t('footer.cart')}</p>

//                             <p className='text-[16px] text-[#FAFAFA] pt-[15px] font-normal'>{t('footer.wishlist')}</p>

//                             <p className='text-[16px] text-[#FAFAFA] pt-[15px] font-normal'>{t('footer.shop')}</p>


//                         </div>


//                         <div className='w-[15%] sm:w-[45%] sm:mt-[40px]'>
//                             <h1 className='text-[22px] text-white font-medium ' >{t('footer.qk')}</h1>

//                             <p className='text-[16px] pt-[20px]  text-[#FAFAFA]'>{t('footer.pp')}</p>

//                             <p className='text-[16px] text-[#FAFAFA] pt-[15px]'>{t('footer.tou')}</p>

//                             <p className='text-[16px] text-[#FAFAFA] pt-[15px] font-normal'>{t('footer.faq')}</p>
//                             <p className='text-[16px] text-[#FAFAFA] pt-[15px] font-normal'>{t('footer.contact')}</p>

//                         </div>

//                         <div className='w-[16%] sm:w-[100%] sm:mt-[40px]'>
//                             <h1 className='text-[22px] text-white font-medium ' >{t('footer.social')} </h1>

//                             <img className='mt-[20px]' src={sosial} alt="" />

//                         </div>

//                     </div>
//                 </div>


//                 <div className='border-t-[1.5px] h-[70px] border-[#2c2c2c] flex justify-center items-center '>

//                     <p className='text-[16px] font-normal text-[#4b4b4b] text-center sm:pt-[20px] w-[45%] '> {t("footer.copy")}</p>
//                 </div>
//             </footer>



//         </>
//     )
// }

// export default Layout