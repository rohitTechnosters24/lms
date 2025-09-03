import React from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Box,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useSnackbar } from "notistack";


const validationSchema = Yup.object({
  code: Yup.string().required("Coupon Code is required"),
  description: Yup.string().required("Description is required"),
  condition: Yup.string().required("Condition is required"),
  minRecharge: Yup.number()
    .required("Min Recharge is required")
    .positive("Must be a positive number"),
  type: Yup.string()
    .oneOf(["Float", "Percent"], "Invalid Type")
    .required("Type is required"),
  value: Yup.number()
    .required("Value is required")
    .positive("Must be a positive number"),
  expiryDate: Yup.number()
    .required("Expiry Days is required")
    .positive("Must be a positive number"),
});

const CouponDialog = ({ open, handleClose, handleSave, selectedCoupon }) => {
  const { enqueueSnackbar } = useSnackbar();

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      code: selectedCoupon?.code || "",
      description: selectedCoupon?.description || "",
      condition: selectedCoupon?.condition || "",
      minRecharge: selectedCoupon?.minRecharge || "",
      type: selectedCoupon?.type || "",
      value: selectedCoupon?.value || "",
      expiryDate: selectedCoupon?.expiryDate || "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        await handleSave(values, selectedCoupon, resetForm);
        
        resetForm();
        handleClose();
      } catch (error) {
       
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle textAlign="center">
        {selectedCoupon ? "Edit Coupon" : "Add Coupon"}
      </DialogTitle>
      <DialogContent>
        <form onSubmit={formik.handleSubmit}>
          <Box mb={2}>
            <TextField
              fullWidth
              margin="dense"
              label="Coupon Code"
              name="code"
              {...formik.getFieldProps("code")}
            />
            <Typography color="error" variant="body2">
              {formik.touched.code && formik.errors.code}
            </Typography>
          </Box>

          <Box mb={2}>
            <TextField
              fullWidth
              margin="dense"
              label="Description"
              name="description"
              multiline
              rows={3}
              {...formik.getFieldProps("description")}
            />
            <Typography color="error" variant="body2">
              {formik.touched.description && formik.errors.description}
            </Typography>
          </Box>

          <Box mb={2}>
            <TextField
              fullWidth
              margin="dense"
              label="Condition"
              name="condition"
              {...formik.getFieldProps("condition")}
            />
            <Typography color="error" variant="body2">
              {formik.touched.condition && formik.errors.condition}
            </Typography>
          </Box>

          <Box mb={2}>
            <TextField
              fullWidth
              margin="dense"
              label="Min Recharge"
              name="minRecharge"
              type="number"
              {...formik.getFieldProps("minRecharge")}
            />
            <Typography color="error" variant="body2">
              {formik.touched.minRecharge && formik.errors.minRecharge}
            </Typography>
          </Box>

          <Box mb={2}>
            <FormControl fullWidth margin="dense">
              <InputLabel>Type</InputLabel>
              <Select
                name="type"
                value={formik.values.type}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <MenuItem value="Float">Float</MenuItem>
                <MenuItem value="Percent">Percent</MenuItem>
              </Select>
            </FormControl>
            <Typography color="error" variant="body2">
              {formik.touched.type && formik.errors.type}
            </Typography>
          </Box>

          <Box mb={2}>
            <TextField
              fullWidth
              margin="dense"
              label="Value"
              name="value"
              type="number"
              {...formik.getFieldProps("value")}
            />
            <Typography color="error" variant="body2">
              {formik.touched.value && formik.errors.value}
            </Typography>
          </Box>

          {/* ✅ Expiry Days Field Fix */}
          <Box mb={2}>
            <TextField
              fullWidth
              margin="dense"
              label="Expiry Days"
              name="expiryDate"
              type="number"
              {...formik.getFieldProps("expiryDate")}
            />
            <Typography color="error" variant="body2">
              {formik.touched.expiryDate && formik.errors.expiryDate}
            </Typography>
          </Box>

          <DialogActions sx={{ mt: 3, justifyContent: "space-between" }}>
            <Button onClick={handleClose} variant="outlined">
              Cancel
            </Button>
            <Button
              type="submit"
              color="primary"
              variant="contained"
              sx={(theme) => ({
                color: theme.palette.common.white,
              })}
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? "Saving..." : "Save"}
            </Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CouponDialog;
