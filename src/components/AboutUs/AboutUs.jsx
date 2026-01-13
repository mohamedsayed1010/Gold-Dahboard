import { Box, Typography, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import DiamondOutlinedIcon from "@mui/icons-material/DiamondOutlined";
import { useTranslation } from "react-i18next";
import aboutImg from "../../assets/about.png";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";

export default function AboutUs() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { t } = useTranslation();

  const iconColor =
    theme.palette.mode === "dark" ? colors.gold[200] : colors.gold[700];
  const paragraphColor =
    theme.palette.mode === "dark" ? colors.text.muted : colors.gold[900];
  const IconsColor =
    theme.palette.mode === "dark" ? colors.background.card : colors.gold[200];

  return (
    <Box mt="25px">
      <Box display="flex" justifyContent="center" alignItems="center" gap={1}>
        <DiamondOutlinedIcon
          sx={{ fontSize: { xs: "20px", md: "40px" }, color: iconColor }}
        />
        <Typography
          variant="h1"
          color={colors.gold[500]}
          sx={{ fontSize: { xs: "24px", sm: "24px", lg: "40px" } }}
        >
          {t("The Moon Jewellery")}
        </Typography>
      </Box>
      <Typography
        variant="body1"
        color={paragraphColor}
        textAlign="center"
        fontSize={{ xs: "16px", md: "20px", lg: "22px" }}
        lineHeight={1.6}
        py={{ xs: 2, md: 2 }}
        width={{ xs: "90%", md: "60%" }}
        mx="auto"
        mb="15px"
      >
        {t("dashboardDescription")}
      </Typography>
      <Box
        display="flex"
        justifyContent="space-between"
        flexWrap="wrap"
        width={{ xs: "90%", md: "80%" }}
        mx="auto"
      >
        <Box mt="30px" width={{ xs: "100%", md: "50%", lg: "45%" }}>
          <Box
            component="img"
            src={aboutImg}
            alt="About The Moon"
            sx={{
              width: { xs: "100%", sm: "100%", md: "95%" },
              borderRadius: 2,
              boxShadow: 5,
              mb: 4,
              border: `3px solid ${colors.border}`,
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": { transform: "scale(1.05)", boxShadow: 7 },
            }}
          />
        </Box>
        <Box width={{ xs: "100%", sm: "100%", md: "50%", lg: "55%" }}>
          <Typography
            variant="h2"
            mb="10px"
            color={colors.gold[500]}
            sx={{
              position: "relative",
              display: "inline-block",
              "::after": {
                content: '""',
                position: "absolute",
                left: "30%",
                transform: "translateX(-50%)",
                bottom: "-6px",
                width: "60%",
                height: "3px",
                backgroundColor: colors.gold[400],
                borderRadius: "2px",
              },
            }}
          >
            {t("Our Heritage")}
          </Typography>
          <Typography
            variant="body1"
            color={paragraphColor}
            fontSize={{ xs: "16px", md: "18px", xl: "22px" }}
            mb={4}
            pr={{ xs: "0px", md: "5px" }}
          >
            {t("aboutParagraph")}
          </Typography>
          <Box
            sx={{
              width: "fit-content",
              px: 3,
              py: 2,
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              borderRadius: "12px",
              backgroundColor: colors.background.card,
              border: `1px solid ${colors.gold[400]}`,
              boxShadow: `0 6px 20px rgba(0,0,0,0.12)`,
            }}
          >
            <WorkspacePremiumOutlinedIcon
              sx={{ fontSize: 28, color: colors.gold[500] }}
            />

            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: colors.text.primary,
                whiteSpace: "nowrap",
              }}
            >
              {t("20 experience")}
            </Typography>
          </Box>
        </Box>
        <Box
          display="flex"
          justifyContent="space-between"
          flexWrap="wrap"
          width={{ xs: "90%", md: "100%" }}
          mx="auto"
          mt={10}
        >
          <Box
            width={{ xs: "100%", md: "45%" }}
            mx="auto"
            backgroundColor={colors.background.muted}
            sx={{
              border: `1px solid ${colors.border}`,
              boxShadow: `0 6px 20px rgba(0,0,0,0.12)`,
              borderRadius: "10px",
            }}
          >
            <Box
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <Typography
                variant="h2"
                sx={{ fontWeight: "bold", color: colors.gold[500] }}
              >
                {" "}
                {t("ourMission")}
              </Typography>
              <LightbulbOutlinedIcon sx={{ fontSize: 70, color: IconsColor }} />
            </Box>
            <Typography
              variant="body1"
              sx={{
                color: colors.text.muted,
                width: "90%",
                mx: "auto",
                fontSize: { xs: "16px", md: "18px" },
                lineHeight: 1.7,
                mb: 2,
              }}
            >
              {t("ourMissionText")}
            </Typography>
          </Box>
          <Box
            mt={{ xs: "15px", md: "0px" }}
            width={{ xs: "100%", md: "45%" }}
            mx="auto"
            backgroundColor={colors.background.muted}
            sx={{
              border: `1px solid ${colors.border}`,
              boxShadow: `0 6px 20px rgba(0,0,0,0.12)`,
              borderRadius: "10px",
            }}
          >
            <Box
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <Typography
                variant="h2"
                sx={{ fontWeight: "bold", color: colors.gold[500] }}
              >
                {" "}
                {t("ourVision")}
              </Typography>
              <VisibilityOutlinedIcon
                sx={{ fontSize: 70, color: IconsColor }}
              />
            </Box>
            <Typography
              variant="body1"
              sx={{
                color: colors.text.muted,
                width: "90%",
                mx: "auto",
                fontSize: { xs: "16px", md: "18px" },
                lineHeight: 1.7,
                mb: 2,
              }}
            >
              {t("ourVisionText")}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
