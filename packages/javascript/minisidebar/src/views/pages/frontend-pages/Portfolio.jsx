import PageContainer from "src/components/container/PageContainer";
import HeaderAlert from 'src/components/frontend-pages/shared/header/HeaderAlert';
import HpHeader from 'src/components/frontend-pages/shared/header/HpHeader';
import C2a from 'src/components/frontend-pages/shared/c2a';
import Footer from 'src/components/frontend-pages/shared/footer';
import ScrollToTop from 'src/components/frontend-pages/shared/scroll-to-top';
import GalleryCard from 'src/components/apps/userprofile/gallery/GalleryCard';
import { Box, Container } from '@mui/material';
import BreadcrumbTwo from 'src/layouts/full/shared/breadcrumb/BreadcrumbTwo';
import { UserDataProvider } from 'src/context/UserDataContext/index'

const BCrumb = [
    {
        to: "/",
        title: "Materialpro",
    },
    {
        title: "Portfolio Page",
    },
];

const PricingPage = () => {
    return (
        <UserDataProvider>
            <PageContainer title="Portfolio" description="this is Portfolio">

                <HeaderAlert />
                <HpHeader />
                {/* breadcrumb */}
                <BreadcrumbTwo title="Explore Our Latest Works" items={BCrumb} />
                {/* end breadcrumb */}

                <Box my={3}>
                    <Container maxWidth="lg">
                        <GalleryCard />
                    </Container>
                </Box>
                <C2a />
                <Footer />
                <ScrollToTop />
            </PageContainer>
        </UserDataProvider>


    );
};

export default PricingPage;
