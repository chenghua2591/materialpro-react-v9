import React from 'react';
import { useTheme } from "@mui/material/styles";
import { Stack, Typography, Avatar, Box } from "@mui/material";
import DashboardCard from "../../shared/DashboardCard";
import SktSalesOverview from "../skeleton/analytical/SktSalesOverview";

const Chart = React.lazy(() => import('react-apexcharts'));


const TheDownloadCount = ({ isLoading }) => {
  // chart color
  const theme = useTheme();
  const info = theme.palette.info.main;
  const secondary = theme.palette.secondary.main;

  // chart
  const optionscolumnchart = {
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 4,
        columnWidth: "35%",
      },
    },
    grid: {
      show: true,
      strokeDashArray: 3,
      borderColor: "rgba(0,0,0,.1)",
    },
    colors: [info, secondary],
    chart: {
      type: 'bar',
      width: 70,
      height: 40,
      foreColor: "#adb0bb",
      fontFamily: "inherit",
      toolbar: {
        show: false,
      },
    },
    xaxis: {
      type: "category",
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
    },
    yaxis: {
      tickAmount: 4,
      min: 0,
      max: 12,
    },
    stroke: {
      show: true,
      width: 5,
      colors: ["transparent"],
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    tooltip: {
      theme: "dark",
      style: {
        fontSize: "12px",
        fontFamily: "inherit",
      },
      x: {
        show: true,
      },
      y: {
        show: true,
      },
    },
  };
  const seriescolumnchart = [
    {
      name: "Premium",
      data: [5, 4, 3, 7, 5, 10, 3],
    },
    {
      name: "Free",
      data: [3, 2, 9, 5, 4, 6, 4],
    },
  ];

  return (
    <>
      {isLoading ? (
        <SktSalesOverview />
      ) : (
        <DashboardCard
          title="Download Count"
          subtitle="you can check the count"
          action={
            <Stack spacing={3} mt={5} direction="row">
              <Stack direction="row" spacing={1} alignItems="center">
                <Avatar
                  sx={{
                    width: 9,
                    height: 9,
                    bgcolor: secondary,
                    svg: { display: "none" },
                  }}
                ></Avatar>
                <Typography variant="subtitle2" color="secondary.main">
                  Free
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <Avatar
                  sx={{
                    width: 9,
                    height: 9,
                    bgcolor: info,
                    svg: { display: "none" },
                  }}
                ></Avatar>
                <Typography variant="subtitle2" color="info.main">
                  Premium
                </Typography>
              </Stack>
            </Stack>
          }
        >
          <Box height="295px" className="rounded-bars">
            <Chart
              options={optionscolumnchart}
              series={seriescolumnchart}
              type="bar"
              height={295}
              width={"100%"}
            />

          </Box>
        </DashboardCard>
      )}
    </>
  );
};

export default TheDownloadCount;
