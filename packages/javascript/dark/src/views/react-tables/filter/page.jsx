import Breadcrumb from "src/layouts/full/shared/breadcrumb/Breadcrumb";
import PageContainer from 'src/components/container/PageContainer';
import TableFilter from "src/components/react-table/TableFilter";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Filter React Table",
  },
];

const ReactFilterTable = () => {
  return (
    <PageContainer title="Filter Table" description="this is Filter Table">
      {/* breadcrumb */}
      <Breadcrumb title="Filter Table" items={BCrumb} />
      {/* end breadcrumb */}
      <TableFilter />
    </PageContainer>
  );
};

export default ReactFilterTable;
