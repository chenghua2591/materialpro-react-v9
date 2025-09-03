import Breadcrumb from "src/layouts/full/shared/breadcrumb/Breadcrumb";
import PageContainer from 'src/components/container/PageContainer';

import TableDense from "src/components/react-table/TableDense";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Basic React Table",
  },
];

const ReactDenseTable = () => {
  return (
    <PageContainer title="Dense Table" description="This is Dense Table">
      <Breadcrumb title="Dense Table" items={BCrumb} />
      <TableDense />
    </PageContainer>
  );
};

export default ReactDenseTable;
