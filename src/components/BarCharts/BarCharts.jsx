import { Box, Button, Stack, useTheme } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { useState, useEffect } from "react";
import axios from "axios";
import { tokens } from "../../theme";
import { useTranslation } from "react-i18next";

export default function BarCharts({ isDashboard = false }) {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { t } = useTranslation();

  const [metal, setMetal] = useState("gold");
  const [metalsData, setMetalsData] = useState({ gold: [], silver: [] });

  const isMobile = window.innerWidth < 600;

  useEffect(() => {
    axios.get("/data/metalsMockData.json").then(({ data }) => {
      setMetalsData(data);
    });
  }, []);

  const currentData =
    metalsData[metal]?.map((item, index, arr) => {
      let change = 0;

      if (index > 0) {
        const prev = arr[index - 1].price;
        change = ((item.price - prev) / prev) * 100;
      }

      return {
        month: t(item.month),
        value: item.price,
        change,
        changeText:
          index === 0
            ? ""
            : `${change > 0 ? "↑" : "↓"} ${Math.abs(change).toFixed(1)}%`,
      };
    }) || [];

  return (
    <Box width="100%">
      {/* TOGGLE */}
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

      {/* CHART */}
      <Box height={420}>
        <ResponsiveBar
          data={currentData}
          keys={["value"]}
          indexBy="month"

          margin={{
            top: 80,
            right: 30,
            bottom: isMobile ? 90 : 60,
            left: 70,
          }}

          padding={0.55} // 👈 مسافة بين الأعمدة
          innerPadding={4}

          colors={({ data }) =>
            data.change > 0
              ? colors.success
              : data.change < 0
              ? colors.danger
              : metal === "gold"
              ? colors.gold[600]
              : colors.text.secondary
          }

          enableLabel
          label={({ data }) => data.changeText}
          labelSkipWidth={14}
          labelSkipHeight={14}
          labelTextColor={({ data }) =>
            data.change > 0
              ? colors.success
              : data.change < 0
              ? colors.danger
              : colors.text.secondary
          }

          axisBottom={{
            tickRotation: isMobile ? -45 : -30, // 👈 rotation زي line chart
            tickPadding: 12,
            legend: isDashboard ? undefined : t("Month"),
            legendPosition: "middle",
            legendOffset: 50,
          }}

          axisLeft={{
            legend: isDashboard ? undefined : t("Price"),
            legendPosition: "middle",
            legendOffset: -55,
          }}

          enableGridY
          enableGridX={false}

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
            labels: {
              text: {
                fontSize: 12,
                fontWeight: 700,
              },
            },
          }}

          tooltip={({ data }) => (
            <Box
              sx={{
                p: "8px 12px",
                backgroundColor: colors.background.card,
                border: `1px solid ${colors.border}`,
                borderRadius: "10px",
                minWidth: 120,
              }}
            >
              <Box fontWeight={600}>{data.month}</Box>
              <Box>
                {t("Price")}: {data.value}
              </Box>
              {data.change !== 0 && (
                <Box
                  fontWeight={600}
                  color={data.change > 0 ? colors.success : colors.danger}
                >
                  {data.change > 0 ? "↑" : "↓"}{" "}
                  {Math.abs(data.change).toFixed(2)}%
                </Box>
              )}
            </Box>
          )}
        />
      </Box>
    </Box>
  );
}
