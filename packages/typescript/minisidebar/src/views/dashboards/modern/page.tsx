'use client';

import { useEffect, useState } from 'react';

import { Grid, Box } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';

// components
import ActivityTimeline from 'src/components/dashboards/general/TheActivityTimeline';
import BandwidthUsage from 'src/components/dashboards/general/TheBandwidthUsage';
import DownloadCount from 'src/components/dashboards/general/TheDownloadCount';

import TheProgressCards from 'src/components/dashboards/modern/TheProgressCards';
import TheSalesAmplePixel from 'src/components/dashboards/modern/TheSalesAmplePixel';
import TheDownloadCount from 'src/components/dashboards/modern/TheDownloadCount';
import TheProductAvailability from 'src/components/dashboards/modern/TheProductAvailability';
import TheNotification from 'src/components/dashboards/modern/TheNotification';
import TheReviews from 'src/components/dashboards/modern/TheReviews';
import TheVisitSource from 'src/components/dashboards/modern/TheVisitSource';
import TheExperiances from 'src/components/dashboards/modern/TheExperiances';
import TheProfileText from 'src/components/dashboards/modern/TheProfileText';
import TheProfileDetail from 'src/components/dashboards/modern/TheProfileDetail';

const BCrumb = [
  {
    to: '/',
    title: 'Dashboard',
  },
  {
    title: 'Modern',
  },
];

export default function Dashboard() {
  const [isLoading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(false);
  }, []);

  return (
    <PageContainer title="Modern Dashboard" description="this is Dashboard">
      {/* breadcrumb */}
      <Breadcrumb title="Modern" items={BCrumb} />
      <Box>
        <Grid container spacing={3}>
          {/* column */}
          <Grid size={12}>
            <TheProgressCards />
          </Grid>
          <Grid size={12}>
            <TheSalesAmplePixel />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 7,
            }}
          >
            <TheDownloadCount isLoading={isLoading} />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 5,
            }}
          >
            <Grid container spacing={3}>
              {/* column */}
              <Grid size={12}>
                <BandwidthUsage isLoading={isLoading} />
              </Grid>
              {/* column */}
              <Grid size={12}>
                <DownloadCount isLoading={isLoading} />
              </Grid>
            </Grid>
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 7,
            }}
          >
            <TheProductAvailability />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 5,
            }}
          >
            <TheNotification />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          >
            <TheReviews />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <TheVisitSource isLoading={isLoading} />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          >
            <TheExperiances />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <TheProfileText />
          </Grid>

          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          >
            <ActivityTimeline />
          </Grid>

          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <TheProfileDetail />
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
}
