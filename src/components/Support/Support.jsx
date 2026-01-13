import {Box,Button,Grid,MenuItem,Paper, Select,TextField,Typography,useTheme, InputAdornment,} from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import HelpCenterIcon from "@mui/icons-material/HelpCenter";
import { tokens } from "../../theme";
import { useFormik } from "formik";
import * as yup from "yup";
import { useTranslation } from "react-i18next";

export default function Support() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { t } = useTranslation();

  const validationSchema = yup.object({
    firstName: yup.string().required(t("firstNameRequired")),
    lastName: yup.string().required(t("lastNameRequired")),
    email: yup.string().email(t("emailInvalid")).required(t("emailRequired")),
    subject: yup.string().required(t("subjectRequired")),
    message: yup.string().required(t("messageRequired")),
  });

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      message: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });

  return (
    <Box mt={1} width={{ xs: "95%", md: "90%" }} mx="auto">
      <Typography
        variant="h2"
        fontWeight="bold"
        mb={1}
        color={colors.gold[500]}
      >
        {t("getInTouch")}
      </Typography>
      <Typography color={colors.text.secondary} mb={4}>
        {t("assistText")}
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              backgroundColor: colors.background.card,
              borderRadius: "16px",
              border: `3px solid ${colors.gold[400]}30`,
            }}
          >
            <Box component="form" onSubmit={formik.handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label={t("firstName")}
                    name="firstName"
                    value={formik.values.firstName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.firstName &&
                      Boolean(formik.errors.firstName)
                    }
                    helperText={
                      formik.touched.firstName && formik.errors.firstName
                    }
                    sx={{
                      backgroundColor: colors.background.DEFAULT,
                      borderRadius: "10px",
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          borderColor: colors.gold[400],
                        },
                        "&:hover fieldset": {
                          borderColor: colors.gold[500],
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: colors.gold[600],
                        },
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label={t("lastName")}
                    name="lastName"
                    value={formik.values.lastName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.lastName && Boolean(formik.errors.lastName)
                    }
                    helperText={
                      formik.touched.lastName && formik.errors.lastName
                    }
                    sx={{
                      backgroundColor: colors.background.DEFAULT,
                      borderRadius: "10px",
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          borderColor: colors.gold[400],
                        },
                        "&:hover fieldset": {
                          borderColor: colors.gold[500],
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: colors.gold[600],
                        },
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label={t("email")}
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.email && Boolean(formik.errors.email)}
                    helperText={formik.touched.email && formik.errors.email}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailOutlinedIcon />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      backgroundColor: colors.background.DEFAULT,
                      borderRadius: "10px",
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          borderColor: colors.gold[400],
                        },
                        "&:hover fieldset": {
                          borderColor: colors.gold[500],
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: colors.gold[600],
                        },
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Select
                    fullWidth
                    name="subject"
                    value={formik.values.subject}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.subject && Boolean(formik.errors.subject)
                    }
                    displayEmpty
                    sx={{
                      backgroundColor: colors.background.DEFAULT,
                      borderRadius: "10px",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: colors.gold[400],
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: colors.gold[500],
                      },
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: colors.gold[600],
                      },
                    }}
                  >
                    <MenuItem value="" disabled>
                      {t("subject")}
                    </MenuItem>
                    <MenuItem value="support">{t("support")}</MenuItem>
                    <MenuItem value="gold">{t("gold")}</MenuItem>
                    <MenuItem value="silver">{t("silver")}</MenuItem>
                    <MenuItem value="technical">{t("technical")}</MenuItem>
                  </Select>
                  {formik.touched.subject && formik.errors.subject && (
                    <Typography variant="caption" color="error">
                      {formik.errors.subject}
                    </Typography>
                  )}
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label={t("message")}
                    name="message"
                    value={formik.values.message}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.message && Boolean(formik.errors.message)
                    }
                    helperText={formik.touched.message && formik.errors.message}
                    sx={{
                      backgroundColor: colors.background.DEFAULT,
                      borderRadius: "10px",
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          borderColor: colors.gold[400],
                        },
                        "&:hover fieldset": {
                          borderColor: colors.gold[500],
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: colors.gold[600],
                        },
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Button
                    type="submit"
                    endIcon={<SendOutlinedIcon />}
                    sx={{
                      width: "fit-content",
                      px: 4,
                      backgroundColor: colors.gold[500],
                      color: "#000",
                      fontWeight: "bold",
                      borderRadius: "10px",
                      "&:hover": {
                        backgroundColor: colors.gold[600],
                      },
                    }}
                  >
                    {t("sendMessage")}
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              backgroundColor: colors.background.card,
              borderRadius: "16px",
              border: `3px solid ${colors.gold[400]}30`,
            }}
          >
            <Typography
              variant="h3"
              fontWeight="bold"
              mb={2}
              color={colors.text.secondary}
            >
              {t("contactInfo")}
            </Typography>

            <Box display="flex" gap={2} mb={3}>
              <LocationOnOutlinedIcon sx={{ color: colors.gold[700] }} />
              <Typography>
                100 Gold Street, Suite 500
                <br />
                Egypt - Fayoum
              </Typography>
            </Box>

            <Box display="flex" gap={2} mb={3}>
              <PhoneOutlinedIcon sx={{ color: colors.gold[700] }} />
              <Typography>+201010101010</Typography>
            </Box>

            <Box display="flex" gap={2} mb={3}>
              <EmailOutlinedIcon sx={{ color: colors.gold[700] }} />
              <Typography>support@TheMoonGold.com</Typography>
            </Box>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              mt: 2,
              p: 3,
              backgroundColor: colors.background.card,
              borderRadius: "16px",
              border: `3px solid ${colors.gold[400]}30`,
            }}
          >
            <Typography
              variant="h3"
              fontWeight="bold"
              mb={2}
              color={colors.text.secondary}
            >
              {t("helpCenter")}
            </Typography>

            <Typography mb={3}>{t("helpCenterText")}</Typography>

            <Box display="flex" justifyContent="space-between">
              <Typography>{t("browseFaq")}</Typography>
              <HelpCenterIcon
                sx={{ color: colors.background.muted, fontSize: "90px" }}
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
