import Breadcrumb from "src/layouts/full/shared/breadcrumb/Breadcrumb";
import PageContainer from "src/components/container/PageContainer";
import TableFixedHeader from "src/components/tables/TableFixedHeader";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Fixed Header Table",
  },
];

const FixedHeaderTable = () => {
  return (
    <PageContainer
      title="Fixed Header Table"
      description="this is Fixed Header Table"
    >
      {/* breadcrumb */}
      <Breadcrumb title="Fixed Header Table" items={BCrumb} />
      {/* end breadcrumb */}
      <TableFixedHeader />
    </PageContainer>
  );
};

export default FixedHeaderTable;
