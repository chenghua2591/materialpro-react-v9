'use client';

import { useEffect, useState } from 'react';

import { Grid, Box } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';

// components

import NewsletterCampaign from 'src/components/dashboards/general/TheNewsletterCampaign';
import BandwidthUsage from 'src/components/dashboards/general/TheBandwidthUsage';
import DownloadCount from 'src/components/dashboards/general/TheDownloadCount';
import ProfileCard from 'src/components/dashboards/general/TheProfileCard';
import ProjectsData from 'src/components/dashboards/classic/TheProjectsData';
import OurVisitors from 'src/components/dashboards/general/TheOurVisitors';

import TheOnlineRevenue from 'src/components/dashboards/analytical/TheOnlineRevenue';
import TheExpance from 'src/components/dashboards/analytical/TheExpance';
import TheUpgradePlan from 'src/components/dashboards/analytical/TheUpgradePlan';
import TheRealStory from 'src/components/dashboards/analytical/TheRealStory';
import TheHighlights from 'src/components/dashboards/analytical/TheHighlights';
import TheDesignMeetings from 'src/components/dashboards/analytical/TheDesignMeetings';
import CurrentVisits from 'src/components/dashboards/analytical/TheCurrentVisit';
import MyContacts from 'src/components/dashboards/general/TheMyContacts';

const BCrumb = [
  {
    to: '/',
    title: 'Dashboard',
  },
  {
    title: 'Analytical',
  },
];

export default function Analytical() {
  const [isLoading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(false);
  }, []);

  return (
    <PageContainer title="Analytical Dashboard" description="this is Dashboard">
      {/* breadcrumb */}
      <Breadcrumb title="Analytical" items={BCrumb} />
      <Box>
        <Grid container spacing={3}>
          <Grid
            size={{
              xs: 12,
              lg: 5,
            }}
          >
            <Grid container spacing={3}>
              <Grid
                size={{
                  xs: 12,
                  lg: 6,
                }}
              >
                <TheOnlineRevenue />
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  lg: 6,
                }}
              >
                <TheExpance />
              </Grid>
              <Grid size={12}>
                <TheUpgradePlan />
              </Grid>
            </Grid>
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <TheRealStory />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 3,
            }}
          >
            <Grid container spacing={3}>
              <Grid size={12}>
                <TheHighlights />
              </Grid>
              <Grid size={12}>
                <TheDesignMeetings />
              </Grid>
            </Grid>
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
            <MyContacts />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <CurrentVisits />
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 8,
            }}
          >
            <ProjectsData />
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
            <Grid container spacing={3}>
              <Grid size={12}>
                <BandwidthUsage isLoading={isLoading} />
              </Grid>
              <Grid size={12}>
                <DownloadCount isLoading={isLoading} />
              </Grid>
            </Grid>
          </Grid>
          <Grid
            size={{
              xs: 12,
              lg: 4,
            }}
          >
            <ProfileCard />
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
}
