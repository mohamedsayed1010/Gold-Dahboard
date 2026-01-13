import { Box, Button, TextField, Typography, useTheme } from "@mui/material";
import { useFormik } from "formik";
import * as yup from "yup";
import { tokens } from "../../theme";
import { useTranslation } from "react-i18next";

export default function Profile() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { t } = useTranslation();

  async function createProfile(values) {
    console.log(values);
  }

  const validationSchema = yup.object({
    firstName: yup
      .string()
      .min(3, t("min3"))
      .max(12, t("max12"))
      .required(t("firstNameRequired")),
    secondName: yup
      .string()
      .min(3, t("min3"))
      .max(12, t("max12"))
      .required(t("secondNameRequired")),
    email: yup.string().email(t("emailInvalid")).required(t("emailRequired")),
    contact: yup
      .string()
      .matches(/^(010|011|012|015)[0-9]{8}$/, t("phoneInvalid"))
      .required(t("phoneRequired")),
    address: yup.string().required(t("addressRequired")),
  });

  const formik = useFormik({
    initialValues: {
      firstName: "",
      secondName: "",
      email: "",
      contact: "",
      address: "",
    },
    validationSchema,
    onSubmit: createProfile,
  });

  return (
    <Box mt={4} width={{ xs: "90%", md: "70%" }} mx="auto">
      <Typography
        variant="h2"
        textAlign="center"
        mb={3}
        color={colors.gold[500]}
        fontWeight="bold"
        >
        {t("User Profile")}
      </Typography>

      <Box
        component="form"
        onSubmit={formik.handleSubmit}

        display="flex"
        flexDirection="column"
        gap={3}
      >
        <TextField
          label={t("First Name")}
          name="firstName"
          value={formik.values.firstName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.firstName && Boolean(formik.errors.firstName)}
          helperText={formik.touched.firstName && formik.errors.firstName}
        />

        <TextField
          label={t("Second Name")}
          name="secondName"
          value={formik.values.secondName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.secondName && Boolean(formik.errors.secondName)}
          helperText={formik.touched.secondName && formik.errors.secondName}
        />

        <TextField
          label={t("Email")}
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email}
        />

        <TextField
          label={t("Phone")}
          name="contact"
          value={formik.values.contact}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.contact && Boolean(formik.errors.contact)}
          helperText={formik.touched.contact && formik.errors.contact}
        />

        <TextField
          label={t("Address")}
          name="address"
          multiline
          rows={3}
          value={formik.values.address}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.address && Boolean(formik.errors.address)}
          helperText={formik.touched.address && formik.errors.address}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          sx={{
            backgroundColor: colors.gold[500],
            "&:hover": { backgroundColor: colors.gold[600] },
          }}
        >
          {t("Create Profile")}
        </Button>
      </Box>
    </Box>
  );
}
