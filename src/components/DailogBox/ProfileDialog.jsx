import React, { useState, useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Avatar, IconButton, CircularProgress } from "@mui/material";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRetrieveQuery, useUpdateMutation } from "@/store/api";
import { NODE_APP_URL__IMAGE } from "@/constants";

const ProfileDialog = ({ open, onClose }) => {
    const [updateProfile] = useUpdateMutation();
    const [imagePreview, setImagePreview] = useState("");
    const [selectedFile, setSelectedFile] = useState(null); // ✅ File store karne ke liye state

    const storedUserId = JSON.parse(localStorage.getItem("user"))?.id;

    // ✅ API Call
    const { data, isLoading } = useRetrieveQuery({ url: `profile/${storedUserId}` }, { skip: !storedUserId });

    // ✅ Extract user data from API response
    const userData = data?.data?.user || {}; // ✅ Correct structure use kar rahe hain

    // console.log("API Response:", userData);

    // ✅ Formik Setup
    const formik = useFormik({
        initialValues: {
            id: storedUserId || "",
            name: "",
            email: "",
            mobile: "",
            image: "", // ✅ Local storage me sirf naam store hoga
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),
            email: Yup.string().email("Invalid email").required("Email is required"),
            mobile: Yup.string().matches(/^[0-9]{10}$/, "Invalid mobile number").required("Mobile number is required"),
        }),
        onSubmit: async (values) => {
            try {
                const formData = new FormData();
                formData.append("name", values.name);
                formData.append("email", values.email);
                formData.append("mobile", values.mobile);
                if (selectedFile) {
                    formData.append("image", selectedFile); // ✅ File bhejenge backend ko
                } else {
                    formData.append("image", values.image); // ✅ Agar image nahi badli to purani use hogi
                }

                const response = await updateProfile({
                    url: `user/${values.id}`,
                    data: formData,
                    headers: { "Content-Type": "multipart/form-data" }, // ✅ Ensure correct headers
                }).unwrap();
                onClose();
            } catch (error) {
                console.error("Error updating profile:", error);
            }
        },
    });

    // ✅ Load Data when API call is successful
    useEffect(() => {
        if (open && userData && !isLoading) {
            formik.resetForm({
                values: {
                    id: userData.id,
                    name: userData.name,
                    email: userData.email,
                    mobile: userData.mobile,
                    image: userData.image
                }
            });
            setImagePreview(userData.image ? `${NODE_APP_URL__IMAGE}/user/${userData.image}` : "");
        }
        // eslint-disable-next-line
    }, [open, userData, isLoading]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file); // ✅ Actual file store karein jo backend jayegi
            formik.setFieldValue("image", file.name); // ✅ Local storage me sirf naam save hoga
            setImagePreview(URL.createObjectURL(file)); // ✅ UI preview ke liye
        }
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogContent>
                {isLoading ? (
                    <CircularProgress sx={{ display: "block", margin: "auto", my: 3 }} />
                ) : (
                    <>
                        <div style={{ textAlign: "center", marginBottom: "15px" }}>
                            <Avatar src={imagePreview} sx={{ width: 100, height: 100, margin: "auto" }}>
                                {!imagePreview && "U"}
                            </Avatar>
                            <input
                                accept="image/*"
                                type="file"
                                id="upload-button"
                                style={{ display: "none" }}
                                onChange={handleImageChange}
                            />
                            <label htmlFor="upload-button">
                                <IconButton component="span" color="primary" sx={{ position: "relative", top: "-30px", left: "30px" }}>
                                    <PhotoCameraIcon />
                                </IconButton>
                            </label>
                        </div>

                        <form onSubmit={formik.handleSubmit}>
                            <TextField
                                label="Full Name"
                                name="name"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.name && Boolean(formik.errors.name)}
                                helperText={formik.touched.name && formik.errors.name}
                                fullWidth
                                margin="dense"
                            />

                            <TextField
                                label="Email"
                                name="email"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.email && Boolean(formik.errors.email)}
                                helperText={formik.touched.email && formik.errors.email}
                                fullWidth
                                margin="dense"
                            />

                            <TextField
                                label="Mobile"
                                name="mobile"
                                value={formik.values.mobile}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                                helperText={formik.touched.mobile && formik.errors.mobile}
                                fullWidth
                                margin="dense"
                            />

                            <DialogActions sx={{ justifyContent: "space-between", mt: 2 }}>
                                <Button onClick={onClose} variant="outlined">Cancel</Button>
                                <Button type="submit" variant="contained" color="primary" sx={{ color: "white" }}>
                                    Save
                                </Button>
                            </DialogActions>
                        </form>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default ProfileDialog;
