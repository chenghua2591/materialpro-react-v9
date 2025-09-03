

import Breadcrumb from "src/layouts/full/shared/breadcrumb/Breadcrumb";
import PageContainer from "src/components/container/PageContainer";

import TableCollapsible from "src/components/tables/TableCollapsible";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Collapsible Table",
  },
];

const CollapsibleTable = () => (
  <PageContainer
    title="Collapsible Table"
    description="this is Collapsible Table"
  >
    {/* breadcrumb */}
    <Breadcrumb title="Collapsible Table" items={BCrumb} />
    {/* end breadcrumb */}
    <TableCollapsible />
  </PageContainer>
);

export default CollapsibleTable;
