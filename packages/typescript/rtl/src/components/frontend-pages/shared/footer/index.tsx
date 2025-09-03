import React from 'react';
import { Box, Grid, Typography, Container, Divider, Stack, Tooltip, useTheme } from '@mui/material';

import { Link } from 'react-router';
import { IconBrandFacebook, IconBrandInstagram, IconBrandTwitter } from '@tabler/icons-react';
import Logo from 'src/assets/images/logos/logo-icon.svg';

const footerLinks = [
  {
    id: 1,
    children: [
      {
        title: true,
        titleText: 'Applications',
      },
      {
        title: false,
        titleText: 'Kanban',
        link: 'https://materialpro-react-main.netlify.app/apps/kanban',
      },
      {
        title: false,
        titleText: 'Invoice List',
        link: 'https://materialpro-react-main.netlify.app/apps/invoice/list',
      },
      {
        title: false,
        titleText: 'eCommerce',
        link: 'https://materialpro-react-main.netlify.app/apps/ecommerce/shop',
      },
      {
        title: false,
        titleText: 'Chat',
        link: 'https://materialpro-react-main.netlify.app/apps/chats',
      },
      {
        title: false,
        titleText: 'Tickets',
        link: 'https://materialpro-react-main.netlify.app/apps/tickets',
      },
      {
        title: false,
        titleText: 'Blog',
        link: 'https://materialpro-react-main.netlify.app/apps/blog/posts',
      },
    ],
  },
  {
    id: 2,
    children: [
      {
        title: true,
        titleText: 'Forms',
      },
      {
        title: false,
        titleText: 'Form Layout',
        link: 'https://materialpro-react-main.netlify.app/forms/form-layouts',
      },
      {
        title: false,
        titleText: 'Form Horizontal',
        link: 'https://materialpro-react-main.netlify.app/forms/form-horizontal',
      },
      {
        title: false,
        titleText: 'Form Wizard',
        link: 'https://materialpro-react-main.netlify.app/forms/form-wizard',
      },
      {
        title: false,
        titleText: 'Form Validation',
        link: 'https://materialpro-react-main.netlify.app/forms/form-validation',
      },
      {
        title: false,
        titleText: 'Tiptap Editor',
        link: 'https://materialpro-react-main.netlify.app/forms/form-tiptap',
      },
    ],
  },
  {
    id: 3,
    children: [
      {
        title: true,
        titleText: 'Tables',
      },
      {
        title: false,
        titleText: 'Basic Table',
        link: 'https://materialpro-react-main.netlify.app/tables/basic',
      },
      {
        title: false,
        titleText: 'Fixed Header',
        link: 'https://materialpro-react-main.netlify.app/tables/fixed-header',
      },
      {
        title: false,
        titleText: 'Pagination Table',
        link: 'https://materialpro-react-main.netlify.app/tables/pagination',
      },
      {
        title: false,
        titleText: 'React Dense Table',
        link: 'https://materialpro-react-main.netlify.app/react-tables/dense',
      },
      {
        title: false,
        titleText: 'Row Selection Table',
        link: 'https://materialpro-react-main.netlify.app/react-tables/row-selection',
      },
      {
        title: false,
        titleText: 'Drag n Drop Table',
        link: 'https://materialpro-react-main.netlify.app/react-tables/drag-drop',
      },
    ],
  },
];

const Footer = () => {
  const theme = useTheme();

  return (
    <>
      <Box
        color="white"
        borderRadius={0}
        sx={{
          backgroundColor: theme.palette.mode == 'light' ? 'text.primary' : '#1e2f42',
        }}
      >
        <Container
          maxWidth="lg"
          sx={{
            pt: {
              xs: '30px',
              lg: '60px',
            },
          }}
        >
          <Grid container spacing={3} justifyContent="space-between" mb={7}>
            {footerLinks.map((footerlink, i) => (
              <Grid
                key={i}
                size={{
                  xs: 6,
                  sm: 4,
                  lg: 2,
                }}
              >
                {footerlink.children.map((child, i) => (
                  <React.Fragment key={i}>
                    {child.title ? (
                      <Typography fontSize="17px" fontWeight="600" mb="22px">
                        {child.titleText}
                      </Typography>
                    ) : (
                      <Link to={`${child.link}`}>
                        <Typography
                          sx={{
                            display: 'block',
                            padding: '10px 0',
                            fontSize: '15px',
                            color: 'rgba(255,255,255,0.8)',
                            '&:hover': {
                              color: (theme) => theme.palette.primary.main,
                            },
                          }}
                          component="span"
                        >
                          {child.titleText}
                        </Typography>
                      </Link>
                    )}
                  </React.Fragment>
                ))}
              </Grid>
            ))}
            <Grid
              size={{
                xs: 6,
                sm: 6,
                lg: 2,
              }}
            >
              <Typography fontSize="17px" fontWeight="600" mb="22px">
                Follow us
              </Typography>

              <Stack direction="row" gap="20px">
                <Tooltip title="Facebook">
                  <Link to="#">
                    <Box component="span" color="white">
                      <IconBrandFacebook height={22} />
                    </Box>
                  </Link>
                </Tooltip>
                <Tooltip title="Twitter">
                  <Link to="#">
                    <Box component="span" color="white">
                      <IconBrandTwitter height={22} />
                    </Box>
                  </Link>
                </Tooltip>
                <Tooltip title="Instagram">
                  <Link to="#">
                    <Box component="span" color="white">
                      <IconBrandInstagram height={22} />
                    </Box>
                  </Link>
                </Tooltip>
              </Stack>
            </Grid>
          </Grid>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

          <Box py="40px" flexWrap="wrap" display="flex" justifyContent="space-between">
            <Stack direction="row" gap={1} alignItems="center">
              <img src={Logo} alt="logo" width={25} height={20} />
              <Typography variant="body1" fontSize="15px">
                All rights reserved by Materialpro.{' '}
              </Typography>
            </Stack>
            <Typography variant="body1" fontSize="15px">
              Produced by{' '}
              <Typography component={Link} color="primary.main" to="https://wrappixel.com/">
                Wrappixel
              </Typography>
              .
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default Footer;
