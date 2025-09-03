import React, { useCallback, useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  CircularProgress,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { useSnackbar } from "notistack";
import { useDropzone } from "react-dropzone";
import { useCreateMutation } from "@/store/api";

const BannerDialogbox = ({ open, handleClose, fetchBanners }) => {
  const [redirectLink, setRedirectLink] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const [createBanner] = useCreateMutation();

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: "image/*",
    multiple: false,
  });

  useEffect(() => {
    if (!open) {
      setRedirectLink("");
      setImage(null);
      setPreview(null);
      setIsChecked(false);
    }
  }, [open]);

  const handleUpload = async () => {
    if (!image) {
      enqueueSnackbar("Please select an image", { variant: "warning" });
      return;
    }

    if (!isChecked) {
      enqueueSnackbar("Please confirm the image size is 512x512", { variant: "warning" });
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append("image", image);
    formData.append("redirectLink", redirectLink);

    try {
      await createBanner({ url: "banner", data: formData }).unwrap();
      fetchBanners();
      handleClose();
    } catch (error) {
      // enqueueSnackbar("Failed to upload banner. Try again!", { variant: "error" });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Add New Banner</DialogTitle>
      <DialogContent>
        <Box
          {...getRootProps()}
          sx={{
            border: "2px dashed #aaa",
            padding: 3,
            textAlign: "center",
            cursor: "pointer",
            marginBottom: 3,
            transition: "0.3s",
            "&:hover": { borderColor: "#007BFF" },
          }}
        >
          <input {...getInputProps()} />
          {isDragActive ? (
            <Typography>Drop the image here...</Typography>
          ) : (
            <Typography>Drag & drop an image here, or click to select</Typography>
          )}
        </Box>

        {preview && (
          <Box sx={{ textAlign: "center", mb: 2 }}>
            <img
              src={preview}
              alt="Preview"
              style={{ maxWidth: "100%", height: "auto", maxHeight: 200, borderRadius: 8 }}
            />
          </Box>
        )}


        <TextField
          label="Redirect Link"
          fullWidth
          value={redirectLink}
          onChange={(e) => setRedirectLink(e.target.value)}
          sx={{ mb: 2 }}
        />
            <FormControlLabel
          control={<Checkbox checked={isChecked} onChange={(e) => setIsChecked(e.target.checked)} />}
          label="I confirm the image size is 512x512 pixels"
        />
      </DialogContent>
      <DialogActions>
    
        <Button  variant="outlined" onClick={handleClose} disabled={isUploading}>
          Cancel
        </Button>
        <Button variant="contained" sx={(theme)=>({
          color:theme.palette.common.white,
          
        })} onClick={handleUpload} disabled={isUploading}>
          {isUploading ? <CircularProgress size={24} /> : "Upload"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default BannerDialogbox;
