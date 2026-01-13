import { Box, Button, Typography, useTheme, Stack } from "@mui/material";
import { tokens } from "../../theme";
import { useTranslation } from "react-i18next";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import DiamondOutlinedIcon from "@mui/icons-material/DiamondOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import LineCharts from "../../components/LineCharts/LineCharts";
import PieCharts from "../../components/PieCharts/PieCharts";
import BarCharts from "../../components/BarCharts/BarCharts";

export default function Dashboard() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { t } = useTranslation();

  const stats = [
    {
      title: t("Total Balance"),
      value: "$1,240,500",
      change: "+5.2% as last month",
      positive: true,
      icon: <AccountBalanceWalletOutlinedIcon fontSize="" />,
    },
    {
      title: t("Gold Price"),
      value: "$4650",
      change: "+0.8% 24 change",
      positive: true,
      icon: <DiamondOutlinedIcon fontSize="" />,
    },
    {
      title: t("Asset Value"),
      value: "$850,230",
      change: "+3.4%",
      positive: true,
      icon: <TrendingUpOutlinedIcon fontSize="" />,
    },
    {
      title: t("Portfolio Growth"),
      value: "+12.5%",
      change: "+1.2% YTD",
      positive: true,
      icon: <PieChartOutlineOutlinedIcon fontSize="" />,
    },
  ];

  return (
    <Box width="95%" mx="auto">
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
        flexWrap="wrap"
        gap={2}
      >
        <Box>
          <Typography variant="h2" fontWeight={700} color={colors.gold[500]}>
            {t("Dashboard Overview")}
          </Typography>
          <Typography color={colors.text.secondary} fontSize="16px">
            {t("Market summary & performance")}
          </Typography>
        </Box>

        <Button
          sx={{
            backgroundColor: colors.gold[500],
            color: colors.text.primary,
            fontWeight: 700,
            px: 2.5,
            py: 1,
            "&:hover": {
              backgroundColor: colors.gold[600],
            },
          }}
        >
          <DownloadOutlinedIcon sx={{ mr: 1 }} />
          {t("Download Reports")}
        </Button>
      </Box>
      <Box display="grid" gridTemplateColumns="repeat(12, 1fr)" gap="20px">
        {stats.map((item, i) => (
          <Box
            key={i}
            gridColumn={{ xs: "span 12", sm: "span 6", md: "span 3" }}
            backgroundColor={colors.border}
            borderRadius="18px"
            p={2.5}
            border={`1px solid ${colors.border}`}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography fontSize={"20px"} color={colors.gold[400]} mb={0.5}>
                {item.title}
              </Typography>

              <Typography
                variant="h3"
                fontWeight={700}
                color={colors.text.primary}
              >
                {item.value}
              </Typography>

              <Typography
                fontSize={18}
                fontWeight={600}
                color={item.positive ? colors.success : colors.danger}
              >
                {item.change}
              </Typography>
            </Box>

            <Box
              sx={{
                fontSize: 50,
                color: colors.background.muted,
                opacity: 0.9,
              }}
            >
              {item.icon}
            </Box>
          </Box>
        ))}

        <Box
          gridColumn={{ xs: "span 12", sm: "span 7", md: "span 7" }}
          gridRow="span 2"
          backgroundColor={colors.border}
          borderRadius="15px"
        >
          <Box mt="25px" p="0px 15px">
            <BarCharts />
          </Box>
        </Box>
        <Box
          gridColumn={{ xs: "span 12", sm: "span 5", md: "span 5" }}
          gridRow="span 2"
          backgroundColor={colors.border}
          borderRadius="15px"
          height="auto"
        >
          <Box mt="25px" p="0px 15px">
            <PieCharts />
          </Box>
        </Box>
        <Box
          gridColumn={{ xs: "span 12", sm: "span 12", md: "span 12" }}
          mt={{ xs: "50px", md: "0" }}
          gridRow="span 2"
          backgroundColor={colors.border}
          borderRadius="15px"
          height="auto"
        >
          <Box mt="25px" p="0px 15px">
            <LineCharts />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
