import Breadcrumb from "src/layouts/full/shared/breadcrumb/Breadcrumb";
import PageContainer from 'src/components/container/PageContainer';
import TableExpanding from "src/components/react-table/TableExpanding";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Basic React Table",
  },
];

const ExpandingTable = () => {
  return (
    <PageContainer
      title="Expanding Table"
      description="this is Expanding Table"
    >
      {/* breadcrumb */}
      <Breadcrumb title="Expanding Table" items={BCrumb} />
      {/* end breadcrumb */}
      <TableExpanding />
    </PageContainer>
  );
};
export default ExpandingTable;
