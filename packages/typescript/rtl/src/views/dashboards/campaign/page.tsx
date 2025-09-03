'use client';

import { useEffect, useState } from 'react';

import { Grid, Box } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';

// components
import BarCards from 'src/components/dashboards/campaign/TheBarCards';
import CurrentVisits from 'src/components/dashboards/campaign/TheCurrentVisits';
import BrowserStats from 'src/components/dashboards/campaign/TheBrowserStats';
import TotalRevenue from 'src/components/dashboards/campaign/TheTotalRevenue';
import SalesPrediction from 'src/components/dashboards/campaign/TheSalesPrediction';
import SalesDifference from 'src/components/dashboards/campaign/TheSalesDifference';
import TheRecentChats from 'src/components/dashboards/campaign/TheRecentChats';
import MyContacts from 'src/components/dashboards/general/TheMyContacts';
import BigCalendar from 'src/views/apps/calendar/BigCalendar';

const BCrumb = [
  {
    to: '/',
    title: 'Dashboard',
  },
  {
    title: 'Campaign',
  },
];

export default function Campaign() {
  const [isLoading, setLoading] = useState(true);
  const [showCalendar, setShowCalendar] = useState(false);

  useEffect(() => {
    setLoading(false);
    const timer = setTimeout(() => setShowCalendar(true), 100); // Delay rendering by 100ms
    return () => clearTimeout(timer);
  }, []);

  return (
    <PageContainer title="Campaign Dashboard" description="this is Dashboard">
      {/* breadcrumb */}
      <Breadcrumb title="Campaign" items={BCrumb} />
      <Box>
        <Grid container spacing={3}>
          <Grid size={12}>
            <BarCards isLoading={isLoading} />
          </Grid>

          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          >
            <CurrentVisits />
          </Grid>

          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <BrowserStats />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          >
            <TotalRevenue isLoading={isLoading} />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <Grid container spacing={3}>
              <Grid size={12}>
                <SalesPrediction isLoading={isLoading} />
              </Grid>
              <Grid size={12}>
                <SalesDifference isLoading={isLoading} />
              </Grid>
            </Grid>
          </Grid>
          <Grid size={12}>{showCalendar && <BigCalendar isBreadcrumb={false} />}</Grid>
          <Grid
            size={{
              xs: 12,
              lg: 6,
            }}
          >
            <TheRecentChats />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 6,
            }}
          >
            <MyContacts />
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
}
