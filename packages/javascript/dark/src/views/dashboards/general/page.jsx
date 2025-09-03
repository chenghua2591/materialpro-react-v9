'use client';

import { useEffect, useState } from 'react';

import { Grid, Box } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';

import SalesOverview from 'src/components/dashboards/general/TheSalesOverview';
import OurVisitors from 'src/components/dashboards/general/TheOurVisitors';
import NewsletterCampaign from 'src/components/dashboards/general/TheNewsletterCampaign';
import BandwidthUsage from 'src/components/dashboards/general/TheBandwidthUsage';
import DownloadCount from 'src/components/dashboards/general/TheDownloadCount';
import WeatherCard from 'src/components/dashboards/general/TheWeatherCard';
import ProfileCard from 'src/components/dashboards/general/TheProfileCard';
import ActivityTimeline from 'src/components/dashboards/general/TheActivityTimeline';
import MyContacts from 'src/components/dashboards/general/TheMyContacts';
import BlogCard from 'src/components/dashboards/general/TheBlogCard';
import Welcome from 'src/layouts/full/shared/welcome/Welcome';

const BCrumb = [
  {
    to: '/',
    title: 'Dashboard',
  },
  {
    title: 'General',
  },
];

export default function General() {
  const [isLoading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(false);
  }, []);

  return (
    <PageContainer title="General" description="this is Dashboard">
      {/* breadcrumb */}
      <Breadcrumb title="General" items={BCrumb} />
      <Box>
        <Grid container spacing={3}>
          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          >
            <SalesOverview isLoading={isLoading} />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <OurVisitors isLoading={isLoading} />
          </Grid>

          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <BlogCard />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          >
            <NewsletterCampaign isLoading={isLoading} />
          </Grid>

          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <BandwidthUsage isLoading={isLoading} />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <DownloadCount isLoading={isLoading} />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <WeatherCard />
          </Grid>

          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <Grid container spacing={3}>
              <Grid size={12}>
                <ProfileCard />
              </Grid>
              <Grid size={12}>
                <MyContacts />
              </Grid>
            </Grid>
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          >
            <ActivityTimeline />
          </Grid>
        </Grid>
        <Welcome />
      </Box>
    </PageContainer>
  );
}
