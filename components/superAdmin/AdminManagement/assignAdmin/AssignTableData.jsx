"use client";
import Loading from "@/components/Loader/Loading";
import {
  useGetAllBranchAdminsQuery,
  useUnAssignAdminMutation,
} from "@/components/redux/services/adminManagementApi";
import {
  useDeleteBranchMutation,
  useGetAllBranchQuery,
} from "@/components/redux/services/branchApi";
import AssignAdminComponent from "@/components/superAdmin/AdminManagement/assignAdmin/AssignAdminComponent";
import ReusableTable from "@/components/ui/table/ReuseableTable";
import { DeleteOutlined } from "@ant-design/icons";
import { Button, Popconfirm, Space } from "antd";
import React, { useState } from "react";
import { toast } from "sonner";

const AssignTableData = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filtedValue, setFiltedValue] = useState(null);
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
    {
      filter: filtedValue,
    },
  ];

  const {
    data = [],
    isFetching,
    isLoading,
  } = useGetAllBranchAdminsQuery(query);

  const [unAssignBranch, { isLoading: deletingLoader }] =
    useUnAssignAdminMutation();

  const { data: allBranches = [] } = useGetAllBranchQuery();

  if (isFetching || isLoading) {
    return <Loading />;
  }
  const filterOptions = allBranches?.data?.map((el) => ({
    value: el?.name,
    label: el?.name,
  }));

  const adminsTableData = data?.data?.map((el) => ({
    id: el?.id,
    admin: el?.admin?.id,
    name: `${el?.admin?.name} ${el?.admin?.isOwner ? "(ব্রাঞ্চ মালিক)" : ""}`,
    email: el?.admin?.email,
    phone: el?.admin?.phone,
    branch_name: el?.branch?.name,
    branch_address: el?.branch?.address,
    branch: el?.branch?.id,
  }));

  const handleDelete = async (record) => {
    const branch = record?.branch;
    const admin = record?.admin;
    try {
      const res = await unAssignBranch({ admin, branch }).unwrap();
      if (res?.success) {
        toast.success(res?.message);
      }
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };

  const columns = [
    {
      title: "নাম",
      dataIndex: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      align: "center",
    },
    {
      title: "ব্রাঞ্চের নাম",
      dataIndex: "branch_name",
      align: "center",
    },
    {
      title: "ব্রাঞ্চের ঠিকানা",
      dataIndex: "branch_address",
      align: "center",
    },
    {
      title: "ইমেইল",
      dataIndex: "email",
      align: "center",
    },
    {
      title: "মোবাইল নাম্বার",
      dataIndex: "phone",
      align: "center",
    },
    {
      title: "অ্যাকশন",
      dataIndex: "action",
      render: (_, record) => (
        <Space>
          <Popconfirm
            title="আপনি কি ম্যানেজারকে ব্রাঞ্চ থেকে মুছতে চান ? "
            onConfirm={() => handleDelete(record)}
            okText="হ্যাঁ"
            cancelText="না"
          >
            <Button danger icon={<DeleteOutlined />} size="small">
              {deletingLoader ? "অপেক্ষা করুন" : "UnAssign"}
            </Button>
          </Popconfirm>
        </Space>
      ),
      align: "center",
    },
  ];
  return (
    <>
      <ReusableTable
        columns={columns}
        data={adminsTableData}
        total={data?.meta?.totalCount}
        loading={isLoading}
        pageSize={limit}
        currentPage={page}
        searchTerm={search}
        filterOptions={filterOptions}
        setFiltedValue={setFiltedValue}
        filtedValue={filtedValue}
        onSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onLimitChange={(value) => {
          setLimit(value);
          setPage(1);
        }}
        onPageChange={(page) => setPage(page)}
        searchableFields={["name", "email"]}
        isFilterOptionsShow={false}
        isSearch={false}
        isLimit={false}
      />
    </>
  );
};

export default AssignTableData;
