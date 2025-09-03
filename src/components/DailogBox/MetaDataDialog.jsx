import React, { useEffect, useState } from "react";
import { Dialog, DialogTitle, DialogContent, Grid, Typography, Button, Box, Checkbox, FormControlLabel } from "@mui/material";

const MetaDataDialog = ({ open, onClose, selectedInquiry }) => {
  const [metaData, setMetaData] = useState({});
  const [checkedItems, setCheckedItems] = useState({});

  useEffect(() => {
    console.log("🔹 Selected Inquiry:", selectedInquiry);

    if (!selectedInquiry || !selectedInquiry.formMataData) {
      console.warn("⚠️ No formMataData available");
      setMetaData({});
      return;
    }

    try {
      let rawString = selectedInquiry.formMataData;

      if (typeof rawString === "string" && rawString.includes("\\\"")) {
        rawString = rawString.replace(/\\/g, "");
      }

      const parsedData = JSON.parse(rawString);
      console.log("Parsed Meta Data:", parsedData);

      setMetaData(parsedData);

      // Initialize checkbox states (default false)
      const initialChecks = Object.keys(parsedData).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {});
      setCheckedItems(initialChecks);

    } catch (error) {
      console.error(" Error parsing formMataData:", error);
      setMetaData({});
    }
  }, [selectedInquiry]);

  // Handle checkbox toggle
  const handleCheckboxChange = (key) => {
    setCheckedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>📄 Inquiry Data</DialogTitle>
      <DialogContent >
        {Object.keys(metaData).length > 0 ? (
          <Grid container spacing={2}>
            {Object.entries(metaData).map(([key, value]) => (
              <Grid item xs={12} key={key}>
                <Box 
                  sx={{ 
                    // display: "flex", 
                    // justifyContent: "space-between", 
                    // alignItems: "center", 
                    // borderRadius: 2, 
                    // p: 2, 
                    // boxShadow: 1, 
                  }}
                >
                  <Box sx={{ flex: 1 ,
                    display: "flex",
                    // justifyContent: "space-between",
                  }}>
                    
                    <Typography variant="subtitle1" sx={{ fontWeight: "bold", display:"flex" ,width: "20%" }}>
                      {key.charAt(0).toUpperCase() + key.slice(1)}:
                      {/* {key.toLowerCase().includes("message") && (
                    <FormControlLabel
                      control={
                        <Checkbox
                        sx={{ ml: 3 }}
                          checked={true}
                          onChange={() => handleCheckboxChange(key)}
                          color="primary"
                        />
                      }
                    />
                  )} */}
                      {/* {key} */}
                    </Typography>
                    <Typography
  variant="body1"
  sx={{
    ml: 2,
    textAlign: "right",
    justifySelf: "end",
    width: "100%",
    borderBottom: "2px dashed  white", // ✅ Corrected borderBottom
    // color: key.toLowerCase().includes("message") ? "primary" : "initial", // ✅ Fixed method name
  }}
>
  {value || "N/A"}
</Typography>

                  </Box>

                
                </Box>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography color="error" sx={{ textAlign: "center", fontWeight: "bold" }}>
            ❌ No Data Available
          </Typography>
        )}
      </DialogContent>
      <Button onClick={onClose} color="primary" variant="contained" sx={{ m: 2 }}>
        Close
      </Button>
    </Dialog>
  );
};

export default MetaDataDialog;
