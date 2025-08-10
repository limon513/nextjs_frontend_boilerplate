"use client";
import React, { useEffect, useState } from "react";
import Loading from "@/components/Loader/Loading";
import { useGetAllAdminQuery } from "@/components/redux/services/adminManagementApi";
import CreateAdminComponent from "@/components/superAdmin/AdminManagement/CreateAdmin/CreateAdminComponent";
import ReusableTable from "@/components/ui/table/ReuseableTable";

const CreateAdmin = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const query = [{ page }, { limit }];
  const {
    data = [],
    isFetching,
    isLoading,
    refetch,
  } = useGetAllAdminQuery(query);

  if (isFetching || isLoading) return <Loading />;

  const adminsTableData = data?.data?.map((el) => ({
    id: el?.id,
    name: el?.name,
    email: el?.email,
    phone: el?.phone,
  }));

  const columns = [
    {
      title: "নাম",
      dataIndex: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "ইমেইল",
      dataIndex: "email",
    },
    {
      title: "মোবাইল নাম্বার",
      dataIndex: "phone",
    },
  ];

  return (
    <>
      <CreateAdminComponent />
      <ReusableTable
        columns={columns}
        data={adminsTableData}
        searchableFields={["name", "email", "phone"]}
        isFilterOptionsShow={false}
        total={data?.meta?.totalCount}
        pageSize={limit}
        currentPage={page}
        onLimitChange={(value) => {
          setLimit(value);
          setPage(1);
        }}
        onPageChange={(page) => setPage(page)}
      />
    </>
  );
};

export default CreateAdmin;
