import Breadcrumb from "src/layouts/full/shared/breadcrumb/Breadcrumb";
import PageContainer from 'src/components/container/PageContainer';
import TableEmpty from "src/components/react-table/TableEmpty";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Empty React Table",
  },
];

const EmptyTable = () => {
  return (
    <PageContainer title="Empty Table" description="this is Empty Table">
      {/* breadcrumb */}
      <Breadcrumb title="Empty Table" items={BCrumb} />
      {/* end breadcrumb */}
      <TableEmpty />
    </PageContainer>
  );
};

export default EmptyTable;
