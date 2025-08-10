"use client";
import Loading from "@/components/Loader/Loading";
import { currentUser } from "@/components/redux/Features/authentication";
import { useGetAllBranchQuery } from "@/components/redux/services/branchApi";
import {
  useGetAllExpenseForReportQuery,
  useGetAllExpenseQuery,
} from "@/components/redux/services/expenceApi";
import { useGetAllExpenseTypeQuery } from "@/components/redux/services/expenseTypeApi";
import DownloadButton from "@/components/ui/DownloadButton";
import ReportModal from "@/components/ui/Modals/ReportDownloadModal";
import ReusableTable from "@/components/ui/table/ReuseableTable";
import moment from "moment";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { Button, Tooltip } from "antd";
import { currentSyncTime } from "@/components/redux/Features/syncTime";
import { FaFileInvoice } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import AnimatedClock from "@/components/ui/animatedClock/AnimatedClock";
import { FaRegEdit } from "react-icons/fa";
import { FaAddressCard } from "react-icons/fa";
import { FilterFilled, FilterOutlined } from "@ant-design/icons";
import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import Image from "next/image";
import ExpenseUpdate from "@/components/common/expenseUpdate/ExpenseUpdate";
import { record } from "zod";
import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
import { toast } from "sonner";

const ExpenseInfo = () => {
  const methods = useForm();
  const [isOpen, setIsOpen] = useState(false);
  const [resFiles, setResFiles] = useState([]);
  const [search, setSearch] = useState("");
  const [isShowCompensant, setIsShowCompensant] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const currentMonth = moment().format("YYYY-MM");
  const [type, setType] = useState("monthly");
  const [value, setValue] = useState(currentMonth);
  const [filtedValue, setFiltedValue] = useState(null);
  const [selectExpenseType, setSelectExpenseType] = useState(null);
  const user = useSelector(currentUser);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportDataset, setReportDataset] = useState([]);
  const syncTime = useSelector(currentSyncTime);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [editModalIsOpen, setEditModalIsOpen] = useState(false);
  const [editedRecord, setEditedRecord] = useState({});

  const handleOpenModal = (data) => {
    // setSelectedCollectionId(data);
    setIsOpen(true);
    setResFiles(data);
  };

  const handleEditModal = (data) => {
    setEditModalIsOpen(true);
    setEditedRecord(data);
  };

  useEffect(() => {
    setPage(1);
  }, [type, value, filtedValue, selectExpenseType]);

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
    {
      searchTerm: selectExpenseType,
    },
    {
      time: value,
    },
    { compensat: isShowCompensant },
  ];

  //build query for the report
  let queryReport = [
    {
      limit: 1000000000,
    },
    {
      searchTerm: search,
    },
    {
      filter: filtedValue,
    },
    {
      searchTerm: selectExpenseType,
    },
    {
      time: value,
    },
  ];

  const {
    data: allExpenseData = [],
    isFetching,
    isLoading,
    refetch,
  } = useGetAllExpenseQuery(query, {
    pollingInterval: Number(syncTime) * 60 * 1000,
  });

  const { data: allBranchInfo = [] } = useGetAllBranchQuery();

  const { data: expenseTypeData = [] } = useGetAllExpenseTypeQuery();

  const { data: expenseReportData = [] } = useGetAllExpenseForReportQuery(
    queryReport,
    {
      pollingInterval: Number(syncTime) * 60 * 1000,
    }
  );

  if (isFetching || isLoading) {
    return <Loading />;
  }

  const filterOptions = allBranchInfo?.data?.map((el) => ({
    value: el?.name,
    label: el?.name,
  }));

  Array?.isArray(filterOptions)
    ? filterOptions?.unshift({
        label: "সকল ব্রাঞ্চ",
        value: "",
      })
    : filterOptions;

  const allExpenseTypeData = expenseTypeData?.data?.map((el, index) => ({
    label: el.type,
    value: el.type,
  }));

  Array?.isArray(allExpenseTypeData)
    ? allExpenseTypeData?.unshift({
        label: "সকল ব্যয়ের ধরন",
        value: "",
      })
    : filterOptions;

  const expenseData = allExpenseData?.data?.map((el, index) => ({
    id: el.id,
    serial: (page - 1) * limit + index + 1,
    amount: el.amount,
    frequency: el.frequency,
    frequencyValue: el.frequencyValue,
    branchId: el.branch.id,
    branchName: el.branch.name,
    image: el?.image.length,
    imageGallery: el?.image,
    expenseType: el?.expenseType.type,
    remarks: el?.reasonOfExpense,
    lastEditedById: el?.lastEditedById,
    lastEditedByName: el?.lastEditedByName,
    lastEditedByPhone: el?.lastEditedByPhone,
    digitalInvoice: el?.collection?.digitalInvoice,
    AchieveCard: el?.collection?.AchieveCard,
    studentInfo: el?.collection?.studentInfo,
    studentName: el?.collection?.studentName,
    studentEmail: el?.collection?.studentEmail,
    studentPhone: el?.collection?.studentPhone,
    productName: el?.collection?.productName,
    admin: `${el?.admin?.name || el?.superAdmin?.name || "N/A"} (${
      el?.admin?.phone || el?.superAdmin?.phone || "N/A"
    })`,
    adminName: el?.admin?.name || el?.superAdmin?.name,
    adminPhone: el?.admin?.phone || el?.superAdmin?.phone,
    adminEmail: el?.admin?.email || el?.superAdmin?.email,
  }));

  const openModal = (file, type) => {
    setSelectedItem(file);
    setSelectedType(type);
  };

  const closeModal = () => {
    setSelectedItem(null);
    setSelectedType(null);
  };

  const columns = [
    {
      title: "ক্রম",
      dataIndex: "serial",
      align: "center",
    },
    {
      title: "Edit",
      filters: [{ text: "Yes", value: "yes" }],
      filteredValue: isShowCompensant ? ["yes"] : null,
      filterDropdown: () => null,
      filterIcon: () => (
        <Tooltip placement="bottom" title={"ফিল্টার edited"}>
          <div
            style={{
              cursor: "pointer",
              color: isShowCompensant ? "#1890ff" : undefined,
            }}
            onClick={() =>
              setIsShowCompensant((prev) => (prev === null ? true : null))
            }
          >
            {isShowCompensant ? (
              <FilterFilled />
            ) : (
              <FilterOutlined style={{ color: "#1890ff", fontSize: "24px" }} />
            )}
          </div>
        </Tooltip>
      ),
      render: (_, record) => {
        return (
          <button
            onClick={() => handleEditModal(record)}
            className="block overflow-hidden hover:shadow text-blue-500 cursor-pointer"
          >
            {record?.lastEditedById ? (
              <span className="inline-flex items-center gap-1 text-red-600">
                <FaRegEdit />
                {record?.lastEditedByName}
                <br />
                {record?.lastEditedByPhone}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <FaRegEdit /> Edit
              </span>
            )}
          </button>
        );
      },
      align: "center",
    },
    {
      title: "টাকা (৳)",
      dataIndex: "amount",
      align: "center",
    },
    {
      title: "সময়সীমা",
      render: (_, record) => {
        const frequencyColors = {
          daily: "bg-blue-100 text-blue-800",
          weekly: "bg-green-100 text-green-800",
          monthly: "bg-yellow-100 text-yellow-800",
          yearly: "bg-purple-100 text-purple-800",
        };
        const frequency = record.frequency.toLowerCase();
        return (
          <span
            className={`px-3 py-1 text-xs font-medium rounded-full ${
              frequencyColors[frequency] || "bg-gray-100 text-gray-800"
            }`}
          >
            {frequency.charAt(0).toUpperCase() + frequency.slice(1)}
          </span>
        );
      },
      align: "center",
    },
    {
      title: "তারিখ",
      dataIndex: "frequencyValue",
      align: "center",
    },
    {
      title: "শিক্ষার্থী",
      render: (_, record) =>
        record?.studentName ? (
          <a
            href={record?.AchieveCard || "#"}
            target="_blank"
            className="inline-flex items-center gap-1 text-purple-700 hover:underline"
          >
            <FaAddressCard /> {record?.studentName} {record?.studentPhone}
          </a>
        ) : (
          "N/A"
        ),
      align: "center",
    },
    {
      title: "কোর্স",
      render: (_, record) => (
        <span>{record?.productName ? record?.productName : "N/A"}</span>
      ),
      align: "center",
    },
    {
      title: "ব্রাঞ্চের নাম",
      dataIndex: "branchName",
      align: "center",
    },
    {
      title: "খরচের ধরন",
      dataIndex: "expenseType",
      align: "center",
    },
    {
      title: "ইনভয়েস সমূহ",
      // render: (_, record) => {
      //   const files = record?.imageGallery?.map((el) => el?.imageUrl);
      //   console.log(record?.imageGallery);
      //   const encodedFiles = encodeURIComponent(JSON.stringify(files));
      //   return (
      //     <Link
      //       href={`/show-files?images=${encodedFiles}`}
      //       className="block overflow-hidden hover:shadow"
      //     >
      //       <span className="inline-flex items-center gap-1">
      //         <FaFileInvoice />
      //         ইনভয়েস ({record?.image})
      //       </span>
      //     </Link>
      //   );
      render: (_, record) => {
        const files = record?.imageGallery?.map((el) => el?.imageUrl) || [];

        return (
          <button
            onClick={() => handleOpenModal(files)}
            className="block text-blue-600 hover:underline cursor-pointer"
          >
            <span className="inline-flex items-center gap-1">
              <FaFileInvoice />
              ইনভয়েস ({files.length})
            </span>
          </button>
        );
      },
      align: "center",
    },
    {
      title: "খরচকারী",
      dataIndex: "admin",
      align: "center",
    },
    {
      title: "ডিজিটাল ইনভয়েস",
      render: (_, record) =>
        record?.digitalInvoice ? (
          <a
            className="inline-flex items-center gap-1 text-blue-600 hover:underline"
            href={record?.digitalInvoice || "#"}
            target="_blank"
          >
            <FaEye /> দেখুন
          </a>
        ) : (
          <p className=" font-bold">N/A</p>
        ),
      align: "center",
    },
    {
      title: "মন্তব্য",
      // dataIndex: "remarks",
      align: "center",
      render: (_, record) => {
        const toggleExpand = () => setExpanded((prev) => !prev);
        const shouldTruncate = record?.remarks && record?.remarks.length > 20;
        return (
          <div>
            {shouldTruncate ? (
              <>
                <span>
                  {expanded
                    ? record?.remarks
                    : `${record?.remarks.slice(0, 20)}...`}
                </span>
                <br />
                <button
                  onClick={toggleExpand}
                  className="text-blue-600 underline text-xs cursor-pointer"
                >
                  {expanded ? "Show less" : "Read more"}
                </button>
              </>
            ) : (
              record?.remarks || "N/A"
            )}
          </div>
        );
      },
    },
  ];
  const totalCountValue = allExpenseData?.meta?.totalCount;

  const ReportDataset = [];

  const branchHeader = "All Expense By Branch";

  const branchColumn = ["Serial", "Branch Name", "∑Amount"];

  const branchData = expenseReportData?.meta?.expenseByBranches.map(
    (el, idx) => [idx + 1, el?.branchName, el?._sum?.amount]
  );

  const expenseByTypeHeader = "All Expense By Expense Type";

  const expenseByTypeColumn = ["Serial", "Expense Type", "∑Amount"];

  const expenseByTypeData = expenseReportData?.meta?.expenseByExpenseType.map(
    (el, idx) => [idx + 1, el?.expenseTypeName, el?._sum?.amount]
  );

  const expenseByCourseHeader = "All Expense By Course";

  const expenseByCourseColumn = ["Serial", "Course", "∑Amount"];

  const expenseByCourseData = expenseReportData?.meta?.expenseByCourse.map(
    (el, idx) => [idx + 1, el?.productName, el?._sum?.amount]
  );

  const normalExpenseHeader = "All Expenses";

  const normalExpenseColumn = [
    "Serial",
    "Date",
    "Amount",
    "BranchName",
    "ExpenseType",
    "Remarks",
  ];

  const normalExpenseData = expenseReportData?.data?.map((el, idx) => [
    idx + 1,
    el?.frequencyValue,
    el?.amount,
    el?.branch?.name,
    el?.expenseType?.type,
    el?.reasonOfExpense,
  ]);

  ReportDataset.push(
    {
      tableHeader: branchHeader,
      tableColumns: branchColumn,
      data: branchData,
    },
    {
      tableHeader: expenseByTypeHeader,
      tableColumns: expenseByTypeColumn,
      data: expenseByTypeData,
    },
    {
      tableHeader: expenseByCourseHeader,
      tableColumns: expenseByCourseColumn,
      data: expenseByCourseData,
    },
    {
      tableHeader: normalExpenseHeader,
      tableColumns: normalExpenseColumn,
      data: normalExpenseData,
    }
  );

  const handleDownloadReport = async () => {
    try {
      const url = quearyUrlGenerator(
        // "http://localhost:3007/api/v1/expense/download/report",
        "https://api.manager.asgshop.my/api/v1/expense/download/report",

        queryReport
      );

      const fetchResponse = await fetch(url, {
        method: "GET",
      });

      if (!fetchResponse.ok) {
        const errorText = await fetchResponse.text();
        toast.error("Service Unavailable,please try after sometimes.");
      }

      const blob = await fetchResponse.blob();

      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `${value}-expense-report.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);
      toast.success("Report Download Successful");
    } catch (error) {
      toast.error("Report Download Failed");
    }
  };
  return (
    <>
      {/* <TimeRangeSelector /> */}
      {search || value || filtedValue || selectExpenseType ? (
        <div>
          <div className="flex justify-between mb-2">
            <DownloadButton onClick={handleDownloadReport} />
            <Button
              icon={<AnimatedClock duration={syncTime} />}
              onClick={() => refetch()}
              loading={isFetching}
              style={{
                backgroundColor: "#16A34A",
                color: "#fff",
                marginLeft: "0.75rem",
                marginRight: "0.75rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "2.5em",
                paddingLeft: "1rem",
                paddingRight: "1rem",
                color: "white",
                fontSize: "1rem",
                fontWeight: "bold",
                borderRadius: "0.625em",
              }}
            >
              Sync
            </Button>
          </div>
          <ReportModal
            isOpen={reportModalOpen}
            onClose={() => setReportModalOpen(false)}
            dataset={ReportDataset}
            filename={`${value}-expenses.pdf`}
          />
        </div>
      ) : (
        <></>
      )}
      <ReusableTable
        columns={columns}
        data={expenseData}
        total={totalCountValue}
        loading={isLoading}
        pageSize={limit}
        currentPage={page}
        searchTerm={search}
        showTimeBaseFilter
        value={value}
        setValue={setValue}
        type={type}
        setType={setType}
        onSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onLimitChange={(value) => {
          setLimit(value);
          setPage(1);
        }}
        onPageChange={(page) => setPage(page)}
        searchableFields={[
          "frequency",
          "frequencyValue",
          "branchName",
          "expenseType",
        ]}
        //Expense Type
        allExpenseTypeData={allExpenseTypeData}
        isShowExpenseType={true}
        selectExpenseType={selectExpenseType}
        setSelectExpenseType={setSelectExpenseType}
        //All branch
        filterOptions={filterOptions}
        setFiltedValue={setFiltedValue}
        filtedValue={filtedValue}
        isFilterOptionsShow={
          user?.role === "superAdmin" || user?.role === "admin" ? true : false
        }
      />
      {/* Modales Show for Files */}
      <ACSFullScreenDialog
        open={isOpen}
        setOpen={setIsOpen}
        title={"ইনভয়েসগুলো দেখুন"}
      >
        <div>
          <div className="grid grid-cols-1 gap-4 ">
            {resFiles?.length > 0 &&
              resFiles?.map((file, idx) => {
                const src = typeof file === "string" ? file : file.url;
                const type =
                  typeof file === "string"
                    ? file.endsWith(".pdf")
                      ? "pdf"
                      : "image"
                    : file.type;
                return (
                  <div
                    key={idx}
                    onClick={() => openModal(src, type)}
                    className="relative group overflow-hidden rounded-lg border border-gray-700 bg-gray-900 aspect-[4/3] cursor-pointer w-[80vw] mx-auto lg:w-full"
                  >
                    {type === "image" ? (
                      <Image
                        src={src}
                        alt={`Preview ${src}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <embed
                        src={src}
                        type="application/pdf"
                        className="w-full h-full"
                      />
                    )}
                  </div>
                );
              })}
          </div>

          {/* Modal for Image and PDF */}
          {selectedItem && (
            <div
              className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-3"
              onClick={closeModal}
            >
              <div
                className="relative bg-white p-4 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={closeModal}
                  className="absolute top-1 right-1 text-red-700 text-2xl bg-white w-10 h-10 flex items-center justify-center rounded-full shadow-lg cursor-pointer hover:bg-red-500 hover:text-white transition"
                  aria-label="Close modal"
                >
                  &times;
                </button>

                {selectedType === "image" ? (
                  <Zoom>
                    <Image
                      src={selectedItem}
                      alt="Zoomed"
                      width={800}
                      height={800}
                      className="object-contain w-full max-h-[80vh] mx-auto"
                    />
                  </Zoom>
                ) : (
                  <embed
                    src={selectedItem}
                    type="application/pdf"
                    className="w-full h-[80vh] rounded"
                  />
                )}
              </div>
            </div>
          )}
          {/* <BackButton /> */}
        </div>
      </ACSFullScreenDialog>

      {/* Update Expense Modal */}
      {editModalIsOpen && (
        <ExpenseUpdate
          editedRecord={editedRecord}
          setEditModalIsOpen={setEditModalIsOpen}
          editModalIsOpen={editModalIsOpen}
        />
      )}
    </>
  );
};

export default ExpenseInfo;
