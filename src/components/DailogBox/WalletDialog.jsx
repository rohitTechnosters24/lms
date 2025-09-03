import React, { useEffect, useState } from "react";
import {
  useRetrieveQuery,
} from "@/store/api";
import {
  Drawer,
  Typography,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Box,
  IconButton,
  Divider,
  Tab,
  Avatar,
  Paper,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import useMediaQuery from "@mui/material/useMediaQuery";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import dayjs from "dayjs"; 
import relativeTime from "dayjs/plugin/relativeTime";
import { NODE_APP_URL, NODE_APP_URL__IMAGE } from "@/constants";
dayjs.extend(relativeTime);

const WalletDialog = ({ open, onClose, customer }) => {
  const [value, setValue] = useState('1');
  const isMobile = useMediaQuery("(max-width: 768px)");

  // State for storing wallet and recharge data to reset when changing users
  const [walletAllData, setWalletAllData] = useState(null);
  const [rechargeAllData, setRechargeAllData] = useState(null);

  //  Fetch Wallet Data
  const { data: walletData, isLoading: walletLoading, refetch: refetchWallet } = useRetrieveQuery(
    { url: `wallet/${customer?.id}` },
    { skip: !customer?.id }
  );

  //  Fetch Recharge History
  const { data: rechargeData, isLoading: rechargeLoading, refetch: refetchRecharge } = useRetrieveQuery(
    { url: `recharge/${walletAllData?.id}` },
    { skip: !walletAllData?.id }
  );

  useEffect(() => {
    // Reset the data when customer changes
    if (customer?.id) {
      setWalletAllData(null); // Clear wallet data
      setRechargeAllData(null); // Clear recharge data
      refetchWallet(); // Refetch wallet data for the new customer
    }
  }, [customer?.id, refetchWallet]);

  useEffect(() => {
    // Update wallet data once it's fetched
    if (walletData?.data?.wallet) {
      setWalletAllData(walletData.data.wallet);
    }
  }, [walletData]);

  useEffect(() => {
    // Update recharge data once it's fetched
    if (rechargeData?.data?.recharges) {
      setRechargeAllData(rechargeData.data.recharges);
    }
  }, [rechargeData]);

  const googleMapsUrl = customer?.location
    ? `https://www.google.com/maps/embed/v1/view?key=YOUR_GOOGLE_MAPS_API_KEY&center=${customer.location.latitude},${customer.location.longitude}&zoom=14`
    : null;

  const handleChange = (event, newValue) => {
    setValue(newValue);
    // Refetch data when switching tabs
    if (newValue === '2') {
      refetchWallet(); // Refetch wallet data
    } else if (newValue === '3') {
      refetchRecharge(); // Refetch recharge data
    }
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: isMobile ? "100%" : "50%" } }}
    >
      <Box sx={{ p: 3 }}>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="h5" fontWeight="bold">
            Customer & Wallet Details
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon fontSize="large" />
          </IconButton>
        </Box>

        {/* Tabs Section */}
        <TabContext value={value}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <TabList onChange={handleChange} aria-label="wallet details tabs">
              <Tab label="Profile" value="1" />
              <Tab label="Wallet " value="2" />
              <Tab label="Recharge History" value="3" />
              <Tab label="Location" value="4" />
            </TabList>
          </Box>

          {/* Tab 1: Customer Details */}
          <Box sx={{ 
            p: 2, overflowY: "auto",
             height: "calc(100vh - 200px)",
             "&::-webkit-scrollbar": {
              width: "6px", // Scrollbar ki width
          },
          "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#888", // Scrollbar ka color
              borderRadius: "6px",
          },

           }}>
          <TabPanel value="1">
            {customer ? (
              <Box display="flex" flexDirection="column" alignItems="center">
                {/* Avatar */}
                <Avatar src={`${NODE_APP_URL}/upload/Customer/${customer.image}`} sx={{ width: 100, height: 100 }} />
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  {customer.name}
                </Typography>
                <Typography variant="body2" color="gray">
                  Referral ID: {customer.referralId}
                </Typography>

                <Divider sx={{ width: "100%", my: 2 }} />

                <List sx={{ width: "100%" }}>
                  <ListItem>
                    <ListItemText primary="Mobile" secondary={customer.mobile} />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Email" secondary={customer.email} />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Address" secondary={customer.address} />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="City" secondary={customer.city} />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="State" secondary={customer.state} />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Pincode" secondary={customer.pincode} />
                  </ListItem>
                </List>
              </Box>
            ) : (
              <Typography>No Customer Data Found</Typography>
            )}
          </TabPanel>
          <TabPanel value="2">
            {walletLoading ? (
              <Box display="flex" justifyContent="center" my={3}>
                <CircularProgress />
              </Box>
            ) : walletAllData ? (
              <Box>
                {/* Wallet Balance Card */}
                <Box
                  sx={{
                    borderRadius: 3,
                    p: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    boxShadow: 2,
                    mb: 2,
                  }}
                >
                  <Box>
                    <Typography variant="h6" fontWeight="bold">Wallet Balance</Typography>
                    <Typography variant="h4" fontWeight="bold">₹{walletAllData.balance}</Typography>
                  </Box>
                  <Avatar src="/wallet-icon.png" sx={{ p: 1 }} />
                </Box>

                {/* Last Recharge Card */}
                <Box sx={{ borderRadius: 3, p: 2, boxShadow: 1 }}>
                  <Typography variant="body1">Last Recharge</Typography>
                  <Typography variant="h6" fontWeight="bold">
                    ₹{walletAllData.lastRecharge}
                  </Typography>
                  <Typography variant="body2">
                    {new Date(walletAllData.lastRechargeDate).toLocaleString()}
                  </Typography>
                </Box>
              </Box>
            ) : (
              <Typography>No Wallet Data Found</Typography>
            )}
          </TabPanel>
          <TabPanel value="3">
            {rechargeLoading ? (
              <Box display="flex" justifyContent="center" my={2}>
                <CircularProgress />
              </Box>
            ) : rechargeAllData?.length > 0 ? (
              <Box>
                {["Today", "Yesterday", "Older"].map((category) => {
                  const filteredData = rechargeAllData.filter((recharge) => {
                    const rechargeDate = dayjs(recharge.createdAt);
                    if (category === "Today") return rechargeDate.isSame(dayjs(), "day");
                    if (category === "Yesterday") return rechargeDate.isSame(dayjs().subtract(1, "day"), "day");
                    return rechargeDate.isBefore(dayjs().subtract(1, "day"), "day");
                  });

                  return filteredData.length > 0 ? (
                    <Box key={category} sx={{ mb: 1 }}>
                      <Typography variant="h6" fontWeight="bold">
                        {category}
                      </Typography>
                      <List>
                        {filteredData.map((recharge) => (
                          <ListItem
                            component={Paper}
                            key={recharge.id}
                            sx={{ borderRadius: 2, mb: 1, px: 2, boxShadow: 2 }}
                          >
                            <ListItemText
                              primary={`₹${recharge.amount}`}
                              secondary={dayjs(recharge.createdAt).format("MMM D, YYYY - h:mm A")}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </Box>
                  ) : null;
                })}
              </Box>
            ) : (
              <Typography>No Recharge History Found</Typography>
            )}
          </TabPanel>
          <TabPanel value="4">
            {googleMapsUrl ? (
              <iframe
                width="100%"
                height="400"
                src={googleMapsUrl}
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Customer Location Map"
              ></iframe>
            ) : (
              <Typography>No Location Data Available</Typography>
            )}
          </TabPanel>

          </Box>

          {/* Tab 2: Wallet Details */}

          {/* Tab 3: Recharge History */}

          {/* Tab 4: Customer Location */}
        </TabContext>
      </Box>
    </Drawer>
  );
};

export default WalletDialog;
