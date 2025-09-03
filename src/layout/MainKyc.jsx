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
import { Sidebar, Header, HeaderKyc } from "../components";
import LogoutIcon from "@mui/icons-material/Logout";
import LockIcon from "@mui/icons-material/Lock";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useNavigate } from "react-router";
// import EditProfileDialog from '@/components/DailogBox/EditProfileDialog';
import ChangePasswordDialog from "@/components/DailogBox/ChangePasswordDialog";
import ProfileDialog from "@/components/DailogBox/ProfileDialog";
import { useDispatch } from 'react-redux';
import { api } from '@/store/api';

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

export default function MainKyc() {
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
      <HeaderKyc/>
   
        <Outlet />
     </Box>
  );
}
