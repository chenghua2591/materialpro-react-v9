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
import BlogCard from 'src/components/dashboards/general/TheBlogCard';
import OurVisitors from 'src/components/dashboards/general/TheOurVisitors';

import TopCards from 'src/components/dashboards/classic/TheTopCards';
import CurrentVisits from 'src/components/dashboards/classic/TheCurrentVisits';
import ProjectsData from 'src/components/dashboards/classic/TheProjectsData';
import RecentComments from 'src/components/dashboards/classic/TheRecentComments';
import TodoList from 'src/components/dashboards/classic/TheTodoList';

const BCrumb = [
  {
    to: '/',
    title: 'Dashboard',
  },
  {
    title: 'Classic',
  },
];

export default function Classic() {
  const [isLoading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(false);
  }, []);

  return (
    <PageContainer title="Classic Dashboard" description="this is Dashboard">
      {/* breadcrumb */}
      <Breadcrumb title="Classic" items={BCrumb} />
      <Box>
        <Grid container spacing={3}>
          <Grid size={12}>
            <TopCards />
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
            <OurVisitors isLoading={isLoading} />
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
            <ProfileCard />
          </Grid>

          <Grid
            size={{
              xs: 12,
              lg: 6,
            }}
          >
            <RecentComments />
          </Grid>

          <Grid
            size={{
              xs: 12,
              lg: 6,
            }}
          >
            <TodoList />
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
}
