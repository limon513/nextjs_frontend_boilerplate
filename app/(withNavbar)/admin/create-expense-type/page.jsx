"use client";
import Loading from "@/components/Loader/Loading";
import { useGetAllExpenseTypeQuery } from "@/components/redux/services/expenseTypeApi";
import CreateExpenseTypeComponent from "@/components/superAdmin/expenseTypeManagement/CreateExpenseType";
import ReusableTable from "@/components/ui/table/ReuseableTable";
import { useState } from "react";

const CreateExpenseType = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  let query = [
    {
      searchTerm: search,
    },
    {
      page,
    },
    {
      limit,
    },
  ];
  const {
    data: allExpenseType = [],
    isFetching,
    isLoading,
  } = useGetAllExpenseTypeQuery(query);

  if (isFetching || isLoading) {
    return <Loading />;
  }
  const totalCountValue = allExpenseType?.data?.length;
  const expenseTypeData = allExpenseType.data?.map((el, index) => ({
    serial: index + 1,
    name: el?.type,
  }));

  const columns = [
    {
      title: "ক্রম",
      dataIndex: "serial",
      align: "center",
    },
    {
      title: "ব্যয়ের ক্যাটাগরি",
      dataIndex: "name",
      align: "center",
    },
  ];

  return (
    <>
      <CreateExpenseTypeComponent />
      <ReusableTable
        columns={columns}
        data={expenseTypeData}
        isFilterOptionsShow={false}
        // isSearch={false}
        // isLimit={false}
        loading={isLoading}
        total={totalCountValue}
        pageSize={limit}
        currentPage={page}
        searchTerm={search}
        onSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onLimitChange={(value) => {
          setLimit(value);
          setPage(1);
        }}
        onPageChange={(page) => setPage(page)}
      />
    </>
  );
};

export default CreateExpenseType;
