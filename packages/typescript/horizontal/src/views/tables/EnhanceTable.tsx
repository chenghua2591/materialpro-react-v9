
import Breadcrumb from "src/layouts/full/shared/breadcrumb/Breadcrumb";
import PageContainer from "src/components/container/PageContainer";

import TableEnhance from "src/components/tables/TableEnhance";

const BCrumb = [
  {
    to: "/",
    title: "Home",
  },
  {
    title: "Enhanced Table",
  },
];

const EnhanceTable = () => {
  return (
    <PageContainer title="Enhanced Table" description="this is Enhanced Table">
      {/* breadcrumb */}
      <Breadcrumb title="Enhanced Table" items={BCrumb} />
      <TableEnhance />
    </PageContainer>
  );
};

export default EnhanceTable;
