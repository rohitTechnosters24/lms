import React from "react";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Typography from "@mui/material/Typography";
import AppBar from "@mui/material/AppBar";
import {styled} from "@mui/material/styles";
import {ThemeSwitcher} from "@/theme/ThemeSwitcher";
import logo from "../../src/assets/img/logo.png"
import { useRetrieveQuery } from "@/store/api";
import { Box, Chip, Button } from "@mui/material";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import PaymentsIcon from '@mui/icons-material/Payments';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearUser } from "@/store/slices/user";
import { api } from "@/store/api";

const drawerWidth = 240;
const CustomAppBar = styled(AppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
    transition: theme.transitions.create(['margin', 'width'], {
        easing: theme.transitions.easing.shrp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        width: `calc(100% - ${drawerWidth}px)`,
        marginLeft: `${drawerWidth}px`,
        transition: theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
        }),
    }),
}));

export function Header({open , setOpen}){
    const { data: accountData, isLoading } = useRetrieveQuery({ url: "panelFinancialController" });
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        dispatch(clearUser());
        dispatch(api.util.resetApiState());
        navigate("/login");
    };

    return (
        <CustomAppBar position="fixed" open={open}>
            <Toolbar sx={{ position: 'relative' }}>
                <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    onClick={handleDrawerOpen}
                    edge="start"
                    sx={{ mr: 2, ...(open && { display: 'none' }) }}
                >
                    <MenuIcon />
                </IconButton>
                <Typography variant="h6" noWrap component="div" 
                sx={{
                    display: 'flex',
                    height:"45px",
                }}>
                    <img src={logo} alt="" />
                </Typography>

                <Box sx={{ 
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: 2,
                    alignItems: 'center'
                }}>
                    <Chip
                        icon={<AccountBalanceWalletIcon />}
                        label={`Wallet: ₹${accountData?.data?.walletAmount?.toLocaleString() || 0}`}
                        color="primary"
                        variant="outlined"
                        sx={{ 
                            height: '40px',
                            '& .MuiChip-label': { fontSize: '0.95rem' }
                        }}
                    />
                    <Chip
                        icon={<PendingActionsIcon />}
                        label={`Pending: ₹${accountData?.data?.pendingCrToDrAmount?.toLocaleString() || 0}`}
                        color="warning"
                        variant="outlined"
                        sx={{ 
                            height: '40px',
                            '& .MuiChip-label': { fontSize: '0.95rem' }
                        }}
                    />
                    <Chip
                        icon={<PaymentsIcon />}
                        label={`Settlement: ₹${accountData?.data?.settlementAmount?.toLocaleString() || 0}`}
                        color="success"
                        variant="outlined"
                        sx={{ 
                            height: '40px',
                            '& .MuiChip-label': { fontSize: '0.95rem' }
                        }}
                    />
                </Box>
                
                <Box sx={{ flexGrow: 1 }} />
                <ThemeSwitcher />
                
            </Toolbar>
        </CustomAppBar>
    )
}
export function HeaderKyc({open , setOpen}){
    const { data: accountData, isLoading } = useRetrieveQuery({ url: "panelFinancialController" });
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        dispatch(clearUser());
        dispatch(api.util.resetApiState());
        navigate("/login");
    };

    return (
        <CustomAppBar position="fixed" open={open}>
            <Toolbar sx={{ position: 'relative' }}>
                {/* <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    onClick={handleDrawerOpen}
                    edge="start"
                    sx={{ mr: 2, ...(open && { display: 'none' }) }}
                >
                    <MenuIcon />
                </IconButton> */}
                <Typography variant="h6" noWrap component="div" 
                sx={{
                    display: 'flex',
                    height:"45px",
                }}>
                    <img src={logo} alt="" />
                </Typography>

                <Box sx={{ 
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: 2,
                    alignItems: 'center'
                }}>
                    {/* <Chip
                        icon={<AccountBalanceWalletIcon />}
                        label={`Wallet: ₹${accountData?.data?.walletAmount?.toLocaleString() || 0}`}
                        color="primary"
                        variant="outlined"
                        sx={{ 
                            height: '40px',
                            '& .MuiChip-label': { fontSize: '0.95rem' }
                        }}
                    />
                    <Chip
                        icon={<PendingActionsIcon />}
                        label={`Pending: ₹${accountData?.data?.pendingCrToDrAmount?.toLocaleString() || 0}`}
                        color="warning"
                        variant="outlined"
                        sx={{ 
                            height: '40px',
                            '& .MuiChip-label': { fontSize: '0.95rem' }
                        }}
                    />
                    <Chip
                        icon={<PaymentsIcon />}
                        label={`Settlement: ₹${accountData?.data?.settlementAmount?.toLocaleString() || 0}`}
                        color="success"
                        variant="outlined"
                        sx={{ 
                            height: '40px',
                            '& .MuiChip-label': { fontSize: '0.95rem' }
                        }}
                    /> */}
                </Box>
                
                <Box sx={{ flexGrow: 1 }} />
                {/* <ThemeSwitcher /> */}
                <Button
                    color="inherit"
                    onClick={handleLogout}
                    startIcon={<LogoutIcon />}
                    sx={{ ml: 1 }}
                >
                    Logout
                </Button>
            </Toolbar>
        </CustomAppBar>
    )
}