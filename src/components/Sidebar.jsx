    import React from "react";
    import { useNavigate, useLocation } from "react-router-dom"; 
    import { useTheme } from "@mui/material/styles";

    import {
        List,
        ListItem,
        ListItemButton,
        ListItemIcon,
        ListItemText,
        Collapse
    } from "@mui/material";

    import { 
        Dashboard, Settings, ExpandLess, ExpandMore, SupportAgent,  Lock, ManageAccounts, 
        MonetizationOn, Discount, 
        Wallet,
        AccountBalanceWallet,
        Savings,
        Link,
        AccountTree,
        Payment,
        SwapHoriz,
        AccountBalance as SettlementIcon,
        Help,
        LocalOffer,
        Image,
        PhoneAndroid,
        VpnKey,
        SwapVert,
        PaymentRounded,
        Report,
        AttachMoney,
        Assignment,
        HealthAndSafety,
        SpatialTrackingRounded
    } from "@mui/icons-material";

    const CollapsableListItem = ({ link, theme }) => {
        const [open, setOpen] = React.useState(false);
        const navigate = useNavigate();
        const location = useLocation();  

        const isActive = location.pathname === link.route; 

        return (
            <>
                <ListItem key={link.label} disablePadding divider>
                    <ListItemButton 
                        onClick={() => link.children ? setOpen(!open) : navigate(link.route)}
                        selected={isActive}
                        sx={{
                            // borderRadius: theme.shape.borderRadius,
                            borderRadius: "0px 50px  50px 0px",
                            
                            // mb: 0.5,
                            color: isActive
                                ? theme.palette.primary.main
                                : theme.palette.text.secondary,
                            background: isActive
                                ? `${theme.palette.primary.main}10`
                                : "transparent",
                            "&:hover": {
                                background: `${theme.palette.primary.main}15`,
                                color: theme.palette.primary.main,
                            },
                            transition: "all 0.2s",
                        }}
                    >
                        <ListItemIcon 
                            sx={{
                                color: isActive
                                    ? theme.palette.primary.main
                                    : theme.palette.text.secondary,
                                minWidth: 36,
                                
                            }}
                        >
                            {link.icon}
                        </ListItemIcon>
                        <ListItemText 
                            primary={link.label}
                            primaryTypographyProps={{
                                fontWeight: isActive ? 600 : 500,
                                fontSize: "1rem",
                            }}
                        />
                        {link.children && (open ? <ExpandLess /> : <ExpandMore />)}
                    </ListItemButton>
                </ListItem>
                {open && (
                    <Collapse in={open} timeout="auto" unmountOnExit>
                        <List
                         sx={{ padding: 0, pl: 2, }}
                         >
                            {link?.children?.map((l, i) => (
                                <CollapsableListItem  link={l} key={i} theme={theme} />
                            ))}
                        </List>
                    </Collapse>
                )}
            </>
        );
    };

    export function Sidebar() {
        const theme = useTheme();
        const user = JSON.parse(localStorage.getItem("user"));
        const location = useLocation();  

        const navLinks = [
            { label: "Dashboard", route: "/dashboard", icon: <Dashboard />, access: ["SuperAdmin", "Admin"], },
            { label: "Customer", route: "/customer", icon: <SupportAgent />, access: ["SuperAdmin", "Admin"],Permissions: ["READ_CUSTOMER"]  },
            { label: "Affiliate Link", icon: <Link />, access: ["SuperAdmin"],Permissions: ["READ_AFFILIATE"], 
                children: [
                    { label: "Demat", route: "/demat", icon: <AccountTree /> },
                    { label: "SIP", route: "/sip", icon: <Savings /> },
                ]
             },
             { label: "Settlement", icon: <SettlementIcon />, access: [ "Admin"],Permissions: ["READ_AFFILIATE"], 
                children: [
                    { label: "Add Account", route: "/AddAccount", icon: <AccountBalanceWallet /> },
                    { label: "Cr To Dr Request ", route: "/CrToDrRequest", icon: <SwapHoriz /> },
                    { label: "Settlement", route: "/Settlement", icon: <Payment /> },
                ]
             },
            { label: "Inquiry", route: "/Inquiry", icon: <Help />, access: ["SuperAdmin", "Admin"],
                // Permissions: ["READ_INQUIRY"], 
                children: [
                    { label: "Tax Managment", route: "/tax", icon: < AttachMoney/> },
                    { label: "Loan", route: "/loan", icon: <Assignment/> },
                    { label: "Insurance", route: "/insurance", icon: <HealthAndSafety /> },
                ]},
            { label: "User Coupon", route: "/UserCoupen", icon: <LocalOffer />, access: ["SuperAdmin", "Admin"] },
            { label: "Banner", route: "/banner", icon: <Image />, access: ["SuperAdmin",],Permissions: ["READ_BANNER"] },
            { label: "Wallet", route: "/wallet", icon: <Wallet />, access: ["SuperAdmin", "Admin"],Permissions: ["READ_BANNER"] },
            { label: "Recharge", route: "/recharge", icon: <PhoneAndroid />, access: ["SuperAdmin", "Admin"] },
            { label: "Payment Pin", route: "/payment-pin", icon: <VpnKey />, access: ["SuperAdmin", "Admin"] },
            { label: "Cr To Dr Request", route: "/SuperAdminCrToDrRequest", icon: <SwapVert />, access: ["SuperAdmin",] },
            { label: "Settlement ", route: "/SettlementAdmin", icon: <PaymentRounded />, access: ["SuperAdmin",] },
            { label: "KYC Management", route: "/kyc-request", icon: <Report />, access: ["SuperAdmin",] },
            { label: "Spinners", route: "/Spinner", icon: <SpatialTrackingRounded />, access: ["SuperAdmin",] },
            { label: "Spinner operator Config", route: "/spinner-operator-config", icon: <SpatialTrackingRounded />, access: ["SuperAdmin",] },

            
              {  label: "Settings",
                icon: <Settings />,
                access: ["SuperAdmin"],
                children: [
                    { label: "Role Permissions", route: "/RolePermissions", icon: <Lock /> },
                    { label: "Users", route: "/user", icon: <ManageAccounts /> },
                    { label: "Commission", route: "/commisson", icon: <MonetizationOn /> },
                    { label: "Coupon", route: "/coupen", icon: <Discount /> },
                ]
            }
        ];

        const filteredNavLinks = navLinks.filter(link => link.access.includes(user?.roleName));

        return (
            <List
                sx={{
                    background: theme.palette.background.paper,
                    borderRadius: "10px",
                    boxShadow: theme.shadows[2],
                    flexDirection: "column",
                    gap: 1,
                }}
            >
                {filteredNavLinks.map((link, index) => (
                    <CollapsableListItem link={link} key={index} theme={theme} />
                ))}
            </List>
        );
    }
