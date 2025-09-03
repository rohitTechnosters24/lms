import React, { useEffect } from "react";
import { Grid, TextField, IconButton, Button, Avatar, Box } from "@mui/material";
import { CloudUpload } from "@mui/icons-material";
import { useCreateMutation, useUpdateMutation } from "@/store/api";
import { useFormik } from "formik";
import * as Yup from "yup";

// ✅ Yup Validation Schema
const validationSchema = Yup.object({
  subCategory: Yup.string().required("Sub Category is required"),
  link: Yup.string().url("Invalid URL").required("Link is required"),
  image: Yup.mixed().nullable(),
});

const AffiliateForm = ({ category, editData, refetch }) => {
  const [createItem] = useCreateMutation();
  const [updateItem] = useUpdateMutation();

  // ✅ useFormik Hook
  const formik = useFormik({
    initialValues: { 
      subCategory: editData?.subCategory || "", 
      link: editData?.link || "", 
      image: null 
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values, { resetForm }) => {
      const formDataToSend = new FormData();
      formDataToSend.append("category", category);
      formDataToSend.append("subCategory", values.subCategory);
      formDataToSend.append("link", values.link);
      if (values.image) formDataToSend.append("image", values.image);

      try {
        if (editData) {
          await updateItem({ 
            url: `affiliate-link/${editData.id}`, 
            data: formDataToSend 
          }).unwrap();
        } else {
          await createItem({ 
            url: "affiliate-link", 
            data: formDataToSend 
          }).unwrap();
        }
        refetch();
        resetForm();
      } catch (error) {
        console.error("Error saving item", error);
      }
    },
  });

  // Set initial image if in edit mode
  useEffect(() => {
    if (editData?.image) {
      // If there's an existing image, you might want to show it
      // This depends on how your backend serves images
      const imageUrl = `https://zyadafayda.in/upload/Affiliate_link/${editData.image}`;
      // You might want to fetch the image and convert it to a File object
      // or handle it differently based on your requirements
    }
  }, [editData]);

  return (
    <form onSubmit={formik.handleSubmit}>
      <Box sx={{ p: 2 }}>
        <Grid container spacing={3}>
          {/* Image Upload */}
          <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ textAlign: 'center' }}>
              <input
                type="file"
                id="image-upload"
                hidden
                onChange={(e) => formik.setFieldValue("image", e.target.files[0])}
              />
              <IconButton 
                component="label" 
                htmlFor="image-upload"
                sx={{
                  width: 100,
                  height: 100,
                  border: '2px dashed',
                  borderColor: 'primary.main',
                  borderRadius: 2,
                  p: 0,
                  '&:hover': {
                    bgcolor: 'action.hover'
                  }
                }}
              >
                {formik.values.image ? (
                  <Avatar
                    src={URL.createObjectURL(formik.values.image)}
                    sx={{ width: '100%', height: '100%' }}
                  />
                ) : editData?.image ? (
                  <Avatar
                    src={`https://zyadafayda.in/upload/Affiliate_ink/${editData.image}`}
                    sx={{ width: '100%', height: '100%' }}
                  />
                ) : (
                  <CloudUpload sx={{ fontSize: 40 }} />
                )}
              </IconButton>
            </Box>
          </Grid>

          {/* Sub Category Input */}
          <Grid item xs={12}>
            <TextField
              label="Sub Category"
              name="subCategory"
              value={formik.values.subCategory}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.subCategory && Boolean(formik.errors.subCategory)}
              helperText={formik.touched.subCategory && formik.errors.subCategory}
              fullWidth
              required
            />
          </Grid>

          {/* Link Input */}
          <Grid item xs={12}>
            <TextField
              label="Link"
              name="link"
              value={formik.values.link}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.link && Boolean(formik.errors.link)}
              helperText={formik.touched.link && formik.errors.link}
              fullWidth
              required
            />
          </Grid>

          {/* Submit Button */}
          <Grid item xs={12}>
            <Button 
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={(theme) => ({
                color: theme.palette.common.white,
                mt: 2
              })}
            >
              {editData ? 'Update' : 'Add'} {category} Link
            </Button>
          </Grid>
        </Grid>
      </Box>
    </form>
  );
};

export default AffiliateForm;
