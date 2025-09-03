import Breadcrumb from "src/layouts/full/shared/breadcrumb/Breadcrumb";
import PageContainer from "src/components/container/PageContainer";
import ExTablePagination from "src/components/tables/ExTablePagination";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Pagination Table",
  },
];

const PaginationTable = () => {
  return (
    <PageContainer
      title="Pagination Table"
      description="this is Pagination Table"
    >
      {/* breadcrumb */}
      <Breadcrumb title="Pagination Table" items={BCrumb} />
      {/* end breadcrumb */}
      <ExTablePagination />
    </PageContainer>
  );
};

export default PaginationTable;
