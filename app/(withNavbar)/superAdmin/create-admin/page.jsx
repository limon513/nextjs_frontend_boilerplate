// "use client";
// import React, { useEffect, useState } from "react";
// import Loading from "@/components/Loader/Loading";
// import {
//   useAddOrRemoveOwenerShipMutation,
//   useGetAllAdminQuery,
// } from "@/components/redux/services/adminManagementApi";
// import CreateAdminComponent from "@/components/superAdmin/AdminManagement/CreateAdmin/CreateAdminComponent";
// import ReusableTable from "@/components/ui/table/ReuseableTable";
// import { Popconfirm } from "antd";
// import { toast } from "sonner";

// const CreateAdmin = () => {
//   const [page, setPage] = useState(1);
//   const [limit, setLimit] = useState(10);
//   const [switchStates, setSwitchStates] = useState({});
//   const [pendingSwitch, setPendingSwitch] = useState(null);

//   const query = [{ page }, { limit }];
//   const {
//     data = [],
//     isFetching,
//     isLoading,
//     refetch,
//   } = useGetAllAdminQuery(query);

//   const [updateOwenerShip, { isLoading: isUpdating }] =
//     useAddOrRemoveOwenerShipMutation();
//   useEffect(() => {
//     if (data?.data?.length) {
//       const initialStates = {};
//       data.data.forEach((admin) => {
//         initialStates[admin.id] = admin.isOwner ?? false;
//       });
//       setSwitchStates(initialStates);
//     }
//   }, [data]);

//   if (isFetching || isLoading) return <Loading />;

//   const adminsTableData = data?.data?.map((el) => ({
//     id: el?.id,
//     name: el?.name,
//     email: el?.email,
//     phone: el?.phone,
//   }));

//   const handleConfirmedSwitch = async (recordId) => {
//     try {
//       const res = await updateOwenerShip({ adminId: recordId }).unwrap();
//       if (res?.success) {
//         toast.success(res.message);
//         await refetch();
//       } else {
//         toast.error(res.message || "পরিবর্তন ব্যর্থ হয়েছে");
//       }
//     } catch (error) {
//       toast.error(error?.data?.message || "সার্ভার ত্রুটি");
//     } finally {
//       setPendingSwitch(null);
//     }
//   };

//   const columns = [
//     {
//       title: "নাম",
//       dataIndex: "name",
//       sorter: (a, b) => a.name.localeCompare(b.name),
//     },
//     {
//       title: "ইমেইল",
//       dataIndex: "email",
//     },
//     {
//       title: "মোবাইল নাম্বার",
//       dataIndex: "phone",
//     },
//     {
//       title: "ব্রাঞ্চ মালিক",
//       dataIndex: "ownership",
//       render: (_, record) => {
//         const isChecked = switchStates[record.id] ?? false;
//         const isPending = pendingSwitch?.id === record.id;

//         return (
//           <Popconfirm
//             title="ব্রাঞ্চ মালিক স্ট্যাটাস পরিবর্তন করতে চান?"
//             okText="হ্যাঁ"
//             cancelText="না"
//             open={isPending}
//             onConfirm={() => handleConfirmedSwitch(record.id)}
//             onCancel={() => setPendingSwitch(null)}
//           >
//             <label className="relative inline-block w-12 h-6 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={isChecked}
//                 onChange={() => setPendingSwitch({ id: record.id })}
//                 className="peer sr-only"
//               />
//               <div
//                 className="
//                   block h-full w-full rounded-full
//                   bg-slate-400/40
//                   transition-colors duration-300 ease-in-out
//                   peer-checked:bg-blue-500
//                 "
//               ></div>
//               <div
//                 className="
//                   absolute top-[-0.1rem] left-[-0.1rem]
//                   h-7 w-7
//                   bg-white border border-slate-400
//                   rounded-full shadow-md
//                   transition-transform duration-300 ease-in-out
//                   peer-checked:translate-x-6
//                   peer-hover:shadow-[0_0_0_8px_rgba(0,0,0,0.15)]
//                   peer-checked:peer-hover:shadow-[0_0_0_8px_rgba(32,151,243,0.15)]
//                   pointer-events-none
//                 "
//               ></div>
//             </label>
//           </Popconfirm>
//         );
//       },
//     },
//   ];

//   return (
//     <>
//       <CreateAdminComponent />
//       <ReusableTable
//         columns={columns}
//         data={adminsTableData}
//         searchableFields={["name", "email", "phone"]}
//         isFilterOptionsShow={false}
//         total={data?.meta?.totalCount}
//         pageSize={limit}
//         currentPage={page}
//         onLimitChange={(value) => {
//           setLimit(value);
//           setPage(1);
//         }}
//         onPageChange={(page) => setPage(page)}
//       />
//     </>
//   );
// };

// export default CreateAdmin;

"use client";

import React, { useEffect, useState } from "react";
import Loading from "@/components/Loader/Loading";
import {
  useAddOrRemoveOwenerShipMutation,
  useGetAllAdminQuery,
} from "@/components/redux/services/adminManagementApi";
import CreateAdminComponent from "@/components/superAdmin/AdminManagement/CreateAdmin/CreateAdminComponent";
import ReusableTable from "@/components/ui/table/ReuseableTable";
import { Popconfirm } from "antd";
import { toast } from "sonner";

const CreateAdmin = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [switchStates, setSwitchStates] = useState({});
  const [pendingSwitch, setPendingSwitch] = useState(null);

  const query = [{ page }, { limit }];
  const {
    data = [],
    isFetching,
    isLoading,
    refetch,
  } = useGetAllAdminQuery(query);
  const [updateOwenerShip, { isLoading: isUpdating }] =
    useAddOrRemoveOwenerShipMutation();

  useEffect(() => {
    if (data?.data?.length) {
      const initialStates = {};
      data.data.forEach((admin) => {
        initialStates[admin.id] = admin.isOwner ?? false;
      });
      setSwitchStates(initialStates);
    }
  }, [data]);

  if (isFetching || isLoading) return <Loading />;

  const adminsTableData = data?.data?.map((el) => ({
    id: el?.id,
    name: el?.name,
    email: el?.email,
    phone: el?.phone,
  }));

  const handleConfirmedSwitch = async (recordId) => {
    try {
      const res = await updateOwenerShip({ adminId: recordId }).unwrap();
      if (res?.success) {
        toast.success(res.message);
        await refetch();
      } else {
        toast.error(res.message || "পরিবর্তন ব্যর্থ হয়েছে");
      }
    } catch (error) {
      toast.error(error?.data?.message || "সার্ভার ত্রুটি");
    } finally {
      setPendingSwitch(null);
    }
  };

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
    {
      title: "ব্রাঞ্চ মালিক",
      dataIndex: "ownership",
      render: (_, record) => {
        const isChecked = switchStates[record.id] ?? false;
        const isPending = pendingSwitch?.id === record.id;

        return (
          <Popconfirm
            title="ব্রাঞ্চ মালিক স্ট্যাটাস পরিবর্তন করতে চান?"
            okText="হ্যাঁ"
            cancelText="না"
            open={isPending}
            onConfirm={() => handleConfirmedSwitch(record.id)}
            onCancel={() => setPendingSwitch(null)}
          >
            <label className="relative inline-block w-12 h-6 cursor-pointer">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => setPendingSwitch({ id: record.id })}
                className="peer sr-only"
              />
              <div
                className="
                  block h-full w-full rounded-full
                  bg-slate-400/40
                  transition-colors duration-300 ease-in-out
                  peer-checked:bg-blue-500
                "
              ></div>
              <div
                className="
                  absolute top-[-0.1rem] left-[-0.1rem]
                  h-7 w-7
                  bg-white border border-slate-400
                  rounded-full shadow-md
                  transition-transform duration-300 ease-in-out
                  peer-checked:translate-x-6
                  peer-hover:shadow-[0_0_0_8px_rgba(0,0,0,0.15)]
                  peer-checked:peer-hover:shadow-[0_0_0_8px_rgba(32,151,243,0.15)]
                  pointer-events-none
                "
              ></div>
            </label>
          </Popconfirm>
        );
      },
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
