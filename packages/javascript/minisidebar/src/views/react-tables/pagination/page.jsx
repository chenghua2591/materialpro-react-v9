import Breadcrumb from "src/layouts/full/shared/breadcrumb/Breadcrumb";
import PageContainer from 'src/components/container/PageContainer';
import TablePagination from "src/components/react-table/TablePagination";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Filter React Table",
  },
];

const ReactPaginationTable = () => {
  return (
    <PageContainer
      title="Pagination Table"
      description="this is Pagination Table"
    >
      {/* breadcrumb */}
      <Breadcrumb title="Pagination Table" items={BCrumb} />
      {/* end breadcrumb */}
      <TablePagination />
    </PageContainer>
  );
};

export default ReactPaginationTable;
