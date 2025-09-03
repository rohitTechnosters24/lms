import * as React from "react";
import { styled, useTheme } from "@mui/material/styles";
import {
  Box,
  Drawer,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Button,
} from "@mui/material";
import CssBaseline from "@mui/material/CssBaseline";
import {
  ChevronLeft,
  ChevronRight,
  VerifiedUserSharp,
} from "@mui/icons-material";
import { Outlet } from "react-router-dom";
import { Sidebar, Header } from "../components";
import LogoutIcon from "@mui/icons-material/Logout";
import LockIcon from "@mui/icons-material/Lock";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useNavigate } from "react-router";
// import EditProfileDialog from '@/components/DailogBox/EditProfileDialog';
import ChangePasswordDialog from "@/components/DailogBox/ChangePasswordDialog";
import ProfileDialog from "@/components/DailogBox/ProfileDialog";
import { useDispatch } from 'react-redux';
import { api } from '@/store/api';
import SettingsIcon from "@mui/icons-material/Settings";

const drawerWidth = 240;

const MainContainer = styled("main", {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  transition: theme.transitions.create("margin", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  marginLeft: `-${drawerWidth}px`,
  ...(open && {
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    marginLeft: 0,
  }),
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: "space-between",
}));

export default function Main() {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const [anchorEl, setAnchorEl] = React.useState(null);
  const openMenu = Boolean(anchorEl);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const [openProfile, setOpenProfile] = React.useState(false);
  const [openChangePassword, setOpenChangePassword] = React.useState(false);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Header open={open} setOpen={setOpen} />
      <CssBaseline />
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
        variant="persistent"
        anchor="left"
        open={open}
      >
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === "ltr" ? <ChevronLeft /> : <ChevronRight />}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <Box
          sx={{
            height: "600px",
            overflowY: "auto",
            height: "calc(100vh - 130px)" ,
            "&::-webkit-scrollbar": {
              width: "8px",
            },

            // "&::-webkit-scrollbar-thumb": {
            //   background: "#888",
            //   borderRadius: "10px",
            // },
          }}
        >
          <Sidebar />
        </Box>
        <Box
          width={"100%"}
          // display="flex"
          // flexDirection="column"
          // alignItems="center"
          sx={{
            position: "absolute",

            bottom: "0px",
          }}
        >
          <Button
            fullWidth
            onClick={handleMenuClick}
            startIcon={<VerifiedUserSharp />}
            variant="contained"
            sx={(theme)=>({
              color:theme.palette.common.white,
              
            })}
          >
            Account
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={openMenu}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem
              onClick={() => {
                console.log("Navigating to profile page...");
                navigate("/profile");
                handleMenuClose();
              }}
            >
              <AccountCircleIcon sx={{ mr: 1 }} />
              Profile
            </MenuItem>
            <MenuItem
              onClick={() => {
                console.log("Navigating to settings page...");
                navigate("/settings");
                handleMenuClose();
              }}
            >
              <SettingsIcon sx={{ mr: 1 }} />
              Settings
            </MenuItem>
            <MenuItem
              onClick={() => {
                setOpenChangePassword(true);
                handleMenuClose();
              }}
            >
              <LockIcon sx={{ mr: 1 }} />
              Change Password
            </MenuItem>
            <MenuItem
              onClick={() => {
                localStorage.removeItem("token");
                dispatch(api.util.resetApiState());
                navigate("/login");
              }}
            >
              <LogoutIcon sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Drawer>
      <MainContainer open={open} style={{ width: `calc(100% - ${drawerWidth}px
      )` }}>
        <DrawerHeader />
        <Outlet />
      </MainContainer>
      <ProfileDialog open={openProfile} onClose={() => setOpenProfile(false)} />
      <ChangePasswordDialog
        open={openChangePassword}
        onClose={() => setOpenChangePassword(false)}
      />
    </Box>
  );
}
