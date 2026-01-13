import { Box, Typography, useTheme } from "@mui/material";
import { ResponsivePie } from "@nivo/pie";
import axios from "axios";
import { useEffect, useState } from "react";
import { tokens } from "../../theme";
import { useTranslation } from "react-i18next";

export default function PieCharts() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { t } = useTranslation();

  const [pieData, setPieData] = useState([]);

  useEffect(() => {
    axios.get("/data/metalsMockData.json").then(({ data }) => {
      const gold = data.gold;
      const silver = data.silver;

      const goldChange =
        ((gold[gold.length - 1].price - gold[0].price) / gold[0].price) * 100;

      const silverChange =
        ((silver[silver.length - 1].price - silver[0].price) /
          silver[0].price) *
        100;

      setPieData([
        {
          id: t("Gold"),
          label: t("Gold"),
          value: Number(goldChange.toFixed(2)),
          color: colors.gold[500],
        },
        {
          id: t("Silver"),
          label: t("Silver"),
          value: Number(silverChange.toFixed(2)),
          color: colors.text.secondary,
        },
      ]);
    });
  }, [t, colors]);

  return (
    <Box height={420}>
      <Typography
        variant="h2"
        fontWeight={600}
        mb={1}
        color={colors.text.primary}
      >
        {t("Annual Performance")}
      </Typography>

      <Typography variant="body2" color="text.secondary" mb={2} fontSize={16}>
        {t("Percentage increase over the last year")}
      </Typography>

      <ResponsivePie
        data={pieData}
        margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
        innerRadius={0.55}
        padAngle={1.5}
        cornerRadius={6}
        activeOuterRadiusOffset={8}
        colors={{ datum: "data.color" }}
        borderWidth={1}
        borderColor={{ from: "color", modifiers: [["darker", 0.3]] }}
        arcLabel={({ value }) => `${value}%`}
        arcLabelsTextColor={colors.text.primary}
        arcLinkLabelsTextColor={colors.gold[500]}

        tooltip={({ datum }) => (
          <Box
            sx={{
              p: "6px 10px",
              backgroundColor: colors.background.card,
              border: `1px solid ${colors.border}`,
              borderRadius: "8px",
            }}
          >
            <Typography fontWeight={600}>{datum.label}</Typography>
            <Typography
              color={datum.value >= 0 ? colors.success : colors.danger}
            >
              {datum.value}% {t("Change")}
            </Typography>
          </Box>
        )}
        theme={{
          labels: {
            text: {
              fontSize: 16,
              fontWeight: 600,
            },
          },
        }}
      />
    </Box>
  );
}
