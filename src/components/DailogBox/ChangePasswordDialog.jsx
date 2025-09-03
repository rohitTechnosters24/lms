import React, { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Box, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useUpdateMutation } from "@/store/api"; // RTK Query Hook

const ChangePasswordDialog = ({ open, onClose }) => {
    const [updatePassword] = useUpdateMutation(); // ✅ Fix RTK Query Hook Name

    // ✅ Local Storage se User ID Get Karna
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const userId = storedUser?.id; // Agar user login hai toh ID milegi

    // ✅ Password Show/Hide States
    const [showPassword, setShowPassword] = useState({
        old: false,
        new: false,
        confirm: false,
    });

    const togglePasswordVisibility = (field) => {
        setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
    };

    // ✅ Formik Form Handling
    const formik = useFormik({
        initialValues: {
            oldPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
        validationSchema: Yup.object({
            oldPassword: Yup.string().required("Old password is required"),
            newPassword: Yup.string()
                .min(6, "Password must be at least 6 characters")
                .required("New password is required"),
            confirmPassword: Yup.string()
                .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
                .required("Confirm password is required"),
        }),
        onSubmit: async (values) => {
            if (!userId) {
                alert("User not found! Please log in again.");
                return;
            }

            try {
                await updatePassword({
                    url: `password`, // ✅ Correct API Endpoint
                    data: {
                        oldPassword: values.oldPassword,
                        newPassword: values.newPassword,
                    },
                }).unwrap();

                // alert("Password changed successfully!");
                onClose();
            } catch (error) {
                // alert(error?.data?.message || "Error updating password");
            }
        },
    });

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Change Password</DialogTitle>
            <DialogContent>
                <Box component="form" onSubmit={formik.handleSubmit} display="flex" flexDirection="column" gap={2} p={1}>
                    {/* ✅ Old Password */}
                    <TextField
                        label="Old Password"
                        type={showPassword.old ? "text" : "password"}
                        name="oldPassword"
                        value={formik.values.oldPassword}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.oldPassword && Boolean(formik.errors.oldPassword)}
                        helperText={formik.touched.oldPassword && formik.errors.oldPassword}
                        fullWidth
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => togglePasswordVisibility("old")} edge="end">
                                        {showPassword.old ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    {/* ✅ New Password */}
                    <TextField
                        label="New Password"
                        type={showPassword.new ? "text" : "password"}
                        name="newPassword"
                        value={formik.values.newPassword}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.newPassword && Boolean(formik.errors.newPassword)}
                        helperText={formik.touched.newPassword && formik.errors.newPassword}
                        fullWidth
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => togglePasswordVisibility("new")} edge="end">
                                        {showPassword.new ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    {/* ✅ Confirm Password */}
                    <TextField
                        label="Confirm Password"
                        type={showPassword.confirm ? "text" : "password"}
                        name="confirmPassword"
                        value={formik.values.confirmPassword}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
                        helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
                        fullWidth
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => togglePasswordVisibility("confirm")} edge="end">
                                        {showPassword.confirm ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    <DialogActions sx={{ justifyContent: "space-between", mt: 2 }}>
                        <Button onClick={onClose} variant="outlined">Cancel</Button>
                        <Button type="submit" variant="contained" sx={(theme)=>({
              color:theme.palette.common.white,
              
            })} >Change Password</Button>
                    </DialogActions>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default ChangePasswordDialog;
