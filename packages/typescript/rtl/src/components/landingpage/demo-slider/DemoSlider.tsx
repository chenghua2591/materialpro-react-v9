import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import { Grid } from '@mui/material';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
// images
import mainDemo from 'src/assets/images/landingpage/demos/demo-main.jpg';
import darkDemo from 'src/assets/images/landingpage/demos/demo-dark.jpg';
import horizontalDemo from 'src/assets/images/landingpage/demos/demo-horizontal.jpg';
import rtlDemo from 'src/assets/images/landingpage/demos/demo-rtl.jpg';
import minidemo from 'src/assets/images/landingpage/demos/demo-minisidebar.jpg';

import app1 from 'src/assets/images/landingpage/apps/app-calendar.jpg';
import app2 from 'src/assets/images/landingpage/apps/app-chat.jpg';
import app3 from 'src/assets/images/landingpage/apps/app-contact.jpg';
import app4 from 'src/assets/images/landingpage/apps/app-email.jpg';
import app5 from 'src/assets/images/landingpage/apps/app-note.jpg';
import app6 from 'src/assets/images/landingpage/apps/app-user-profile.jpg';
import app7 from 'src/assets/images/landingpage/apps/app-blog.jpg';
import app8 from 'src/assets/images/landingpage/apps/app-ticket.jpg';
import app9 from 'src/assets/images/landingpage/apps/app-ecommerce-shop.jpg';
import app11 from 'src/assets/images/landingpage/apps/app-ecommerce-checkout.jpg';
import app12 from 'src/assets/images/landingpage/apps/app-ecommerce-list.jpg';
import App13 from 'src/assets/images/landingpage/apps/app-kanban.jpg';
import App14 from 'src/assets/images/landingpage/apps/app-invoice.jpg';

import Page1 from 'src/assets/images/landingpage/frontend-page/fp-homepage.jpg';
import Page2 from 'src/assets/images/landingpage/frontend-page/fp-about.jpg';
import Page3 from 'src/assets/images/landingpage/frontend-page/fp-portfolio.jpg';
import Page4 from 'src/assets/images/landingpage/frontend-page/fp-pricing.jpg';

import DemoTitle from './DemoTitle';

interface DemoTypes {
  link: string;
  img: string | any;
  title: string;
  hot?: boolean;
}

const demos: DemoTypes[] = [
  {
    link: 'https://materialpro-react-main.netlify.app/',
    img: mainDemo,
    title: 'Main',
  },
  {
    link: 'https://materialpro-react-dark.netlify.app/dashboards/classic',
    img: darkDemo,
    title: 'Dark',
  },
  {
    link: 'https://materialpro-react-horizontal.netlify.app/dashboards/analytical',
    img: horizontalDemo,
    title: 'Horizontal',
  },
  {
    link: 'https://materialpro-react-rtl.netlify.app/dashboards/campaign',
    img: rtlDemo,
    title: 'RTL',
  },
  {
    link: 'https://materialpro-react-minisidebar.netlify.app/dashboards/classic',
    img: minidemo,
    title: 'Minisidebar',
  },
];

const pages: DemoTypes[] = [
  {
    link: 'https://materialpro-react-main.netlify.app/frontend-pages/homepage',
    img: Page1,
    title: 'Homepage',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/frontend-pages/about',
    img: Page2,
    title: 'About us',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/frontend-pages/portfolio',
    img: Page3,
    title: 'Portfolio',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/frontend-pages/pricing',
    img: Page4,
    title: 'Pricing',
  },
];

const apps: DemoTypes[] = [
  {
    link: 'https://materialpro-react-main.netlify.app/apps/kanban',
    img: App13,

    title: 'Kanban App',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/invoice/list',
    img: App14,

    title: 'Invoice App',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/calendar',
    img: app1,
    title: 'Calendar App',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/chats',
    img: app2,
    title: 'Chat App',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/contacts',
    img: app3,
    title: 'Contact App',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/email',
    img: app4,
    title: 'Email App',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/notes',
    img: app5,
    title: 'Note App',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/user-profile/profile',
    img: app6,
    title: 'User Profile App',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/blog/post',
    img: app7,
    title: 'Blog',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/tickets',
    img: app8,
    title: 'Ticket',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/ecommerce/shop',
    img: app9,
    title: 'eCommerce Shop',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/ecommerce/checkout',
    img: app11,
    title: 'eCommerce Checkout',
  },
  {
    link: 'https://materialpro-react-main.netlify.app/apps/ecommerce/list',
    img: app12,
    title: 'eCommerce List',
  },
];

const StyledBox = styled(Box)(() => ({
  overflow: 'auto',
  position: 'relative',
  '.MuiButton-root': {
    display: 'none',
  },
  '&:hover': {
    '.MuiButton-root': {
      display: 'block',
      transform: 'translate(-50%,-50%)',
      position: 'absolute',
      left: '50%',
      right: '50%',
      top: '50%',
      minWidth: '100px',
      zIndex: '9',
    },
    '&:before': {
      content: '""',
      position: 'absolute',
      top: '0',
      left: ' 0',
      width: '100%',
      height: '100%',
      zIndex: '8',
      backgroundColor: 'rgba(55,114,255,.2)',
    },
  },
}));

const DemoSlider = () => {
  return (
    <Box
      id="demos"
      pb={10}
      overflow="hidden"
      sx={{
        pt: {
          sm: '60px',
          lg: '0',
        },
        backgroundColor: (theme) => theme.palette.background.paper,
      }}
    >
      <Container maxWidth="lg">
        {/* Title */}
        <DemoTitle />

        {/* demos */}
        <Box mt={9}>
          <Grid container mt={2} spacing={3}>
            {demos.map((demo, index) => (
              <Grid
                key={index}
                size={{
                  xs: 12,
                  sm: 4,
                  lg: 4,
                }}
              >
                <Box>
                  <StyledBox>
                    <img
                      src={demo.img}
                      alt="demo"
                      style={{
                        borderRadius: '8px',
                        width: '100%',
                        height: '100%',
                      }}
                    />
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      href={demo.link}
                      target="_blank"
                    >
                      Live Preview
                    </Button>
                  </StyledBox>
                  <Typography
                    variant="h6"
                    color="textPrimary"
                    textAlign="center"
                    fontWeight={500}
                    mt={2}
                  >
                    {demo.title}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
        <Box mb={2} mt={5} textAlign="center">
          <Chip label="Frontend Pages" color="primary" />
        </Box>
        {/* apps */}
        <Box>
          <Grid container mt={2} spacing={3}>
            {pages.map((page, index) => (
              <Grid
                key={index}
                size={{
                  xs: 12,
                  lg: 3,
                }}
              >
                <Box>
                  <StyledBox>
                    <img
                      src={page.img}
                      width={500}
                      height={500}
                      alt="app"
                      style={{
                        borderRadius: '8px',
                        width: '100%',
                        height: '100%',
                      }}
                    />
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      href={page.link}
                      target="_blank"
                    >
                      Live Preview
                    </Button>
                  </StyledBox>
                  <Typography
                    variant="h6"
                    color="textPrimary"
                    textAlign="center"
                    fontWeight={500}
                    mt={2}
                  >
                    {page.title} {page.hot ? <Chip label="New" color="error" size="small" /> : null}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
        <Box mb={2} mt={5} textAlign="center">
          <Chip label="Apps" color="primary" />
        </Box>
        {/* apps */}
        <Box>
          <Grid container mt={2} spacing={3}>
            {apps.map((app, index) => (
              <Grid
                key={index}
                size={{
                  xs: 12,
                  lg: 3,
                }}
              >
                <Box>
                  <StyledBox>
                    <img
                      src={app.img}
                      alt="app"
                      style={{
                        borderRadius: '8px',
                        width: '100%',
                        height: '100%',
                      }}
                    />
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      href={app.link}
                      target="_blank"
                    >
                      Live Preview
                    </Button>
                  </StyledBox>
                  <Typography
                    variant="h6"
                    color="textPrimary"
                    textAlign="center"
                    fontWeight={500}
                    mt={2}
                  >
                    {app.title} {app.hot ? <Chip label="New" color="error" size="small" /> : null}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default DemoSlider;
