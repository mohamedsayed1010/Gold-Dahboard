import {
  Box,
  Button,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { ResponsiveLine } from "@nivo/line";
import { useEffect, useState } from "react";
import axios from "axios";
import { tokens } from "../../theme";
import { useTranslation } from "react-i18next";

export default function LineCharts({ isDashboard = false }) {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { t } = useTranslation();

  const [metal, setMetal] = useState("gold");
  const [data, setData] = useState({ gold: [], silver: [] });

  const isMobile = window.innerWidth < 600;

  useEffect(() => {
    axios.get("/data/metalsMockData.json").then(({ data }) => {
      setData(data);
    });
  }, []);

  const seriesColor =
    metal === "gold" ? colors.gold[500] : colors.text.primary;

  const chartData =
    data[metal]?.length > 0
      ? [
          {
            id: t(metal === "gold" ? "Gold" : "Silver"),
            data: data[metal].map((item, index, arr) => {
              let change = 0;
              if (index > 0) {
                const prev = arr[index - 1].price;
                change = ((item.price - prev) / prev) * 100;
              }
              return {
                x: t(item.month),
                y: item.price,
                change,
                index,
              };
            }),
          },
        ]
      : [];

  const xTicks =
    isMobile && chartData[0]
      ? chartData[0].data
          .filter((_, i) => i % 2 === 0) 
          .map((d) => d.x)
      : undefined;

  const lastPoint =
    chartData[0]?.data[chartData[0]?.data.length - 1];

  return (
    <Box width="100%">
      {!isDashboard && (
        <Typography
          variant="h3"
          fontWeight={600}
          mb={1}
          color={colors.gold[500]}
        >
          {t("Price Movement")}
        </Typography>
      )}

      <Stack direction="row" spacing={2} mb={2}>
        <Button
          variant={metal === "gold" ? "contained" : "outlined"}
          onClick={() => setMetal("gold")}
        >
          {t("Gold")}
        </Button>
        <Button
          variant={metal === "silver" ? "contained" : "outlined"}
          onClick={() => setMetal("silver")}
        >
          {t("Silver")}
        </Button>
      </Stack>

      {lastPoint && (
        <Box mb={1}>
          <Typography fontWeight={600} color={colors.gold[700]}>
            {t("Last Price")}: {lastPoint.y}
          </Typography>
          <Typography
            fontWeight={600}
            color={
              lastPoint.change > 0
                ? colors.success
                : lastPoint.change < 0
                ? colors.danger
                : colors.text.secondary
            }
          >
            {lastPoint.change > 0 && "↑"}
            {lastPoint.change < 0 && "↓"}{" "}
            {Math.abs(lastPoint.change).toFixed(2)}%
          </Typography>
        </Box>
      )}

      <Box height={420}>
        <ResponsiveLine
          data={chartData}
          margin={{ top: 20, right: 30, bottom: 80, left: 70 }}

          xScale={{ type: "point" }}
          yScale={{ type: "linear", min: "auto", max: "auto" }}
          curve="monotoneX"

          colors={[seriesColor]}
          lineWidth={3}

          pointSize={6}
          pointColor={seriesColor}
          pointBorderWidth={2}
          pointBorderColor={colors.background.card}

          enableArea
          areaOpacity={0.18}

          enableGridX={false}
          enableGridY

          axisBottom={{
            tickValues: xTicks, 
            tickRotation: isMobile ? -45 : 0,
            tickPadding: 14,
            legend: isDashboard ? undefined : t("Month"),
            legendOffset: 55,
            legendPosition: "middle",
          }}

          axisLeft={{
            legend: isDashboard ? undefined : t("Price"),
            legendOffset: -55,
            legendPosition: "middle",
          }}

          theme={{
            axis: {
              ticks: {
                text: {
                  fill: colors.text.secondary,
                  fontSize: 12,
                },
              },
              legend: {
                text: {
                  fill: colors.text.primary,
                  fontSize: 14,
                  fontWeight: 600,
                },
              },
            },
            grid: {
              line: {
                stroke: colors.border,
                strokeDasharray: "4 4",
              },
            },
          }}

          useMesh
          enableCrosshair
        />
      </Box>
    </Box>
  );
}
