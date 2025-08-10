"use client";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import ACSSelectButton from "@/components/Form/ACSSelectForm";
import Loading from "@/components/Loader/Loading";
import {
  FilterFilled,
  FilterOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import {
  useDownloadCollectionReportQuery,
  useGetAllCollectionsQuery,
  useGetAllReportCollectionsQuery,
  useGetSingleCollectionQuery,
  useLazyDownloadCollectionReportQuery,
} from "@/components/redux/services/collectionApi";
import { useCreateExpenseMutation } from "@/components/redux/services/expenceApi";
import { useGetAllExpenseTypeQuery } from "@/components/redux/services/expenseTypeApi";
import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";
import ReusableTable from "@/components/ui/table/ReuseableTable";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Tooltip } from "antd";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { collectionExpenseValidationSchema } from "./collectionValidation";
import ReportModal from "@/components/ui/Modals/ReportDownloadModal";
import moment from "moment";
import InvoiceSummary from "@/components/common/collectionExpenseInvoice/collectionExpenseInvoice";
import Image from "next/image";
import PdfAndPrintButton from "@/components/helpers/axios/pdfAndPrint/PdfAndPrintButton";
import { FaDownload, FaEye, FaPlus } from "react-icons/fa";
import DownloadButton from "@/components/ui/DownloadButton";
import { useGetAllAchivesCoursesQuery } from "@/components/redux/services/courseAndBranchApi";
import { useSelector } from "react-redux";
import { currentSyncTime } from "@/components/redux/Features/syncTime";
import QrCodeGenerator from "@/components/common/qrCodeMaker";
import { MdCloudSync } from "react-icons/md";
import { IoIosSync } from "react-icons/io";
import { FaSyncAlt } from "react-icons/fa";
import { FaAddressCard } from "react-icons/fa";

import AnimatedClock from "@/components/ui/animatedClock/AnimatedClock";
import ACSFileInputForm from "@/components/Form/ACSFileInputForm";
import { useGetAllBranchQuery } from "@/components/redux/services/branchApi";
import { useGetMeQuery } from "@/components/redux/services/authApi";
import { isOneMoreBranch } from "@/components/utlis/isOneMoreBranch";
import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";

const Collections = () => {
  const methods = useForm({
    resolver: zodResolver(collectionExpenseValidationSchema),
  });
  const [open, setIsOpen] = useState(false);
  const [selectedCollectionData, setSelectedCollectionId] = useState({});
  const [resetTrigger, setResetTrigger] = useState(0);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filtedValue, setFiltedValue] = useState(null);
  const currentMonth = moment().format("YYYY-MM");
  const [type, setType] = useState("monthly");
  const [value, setValue] = useState(currentMonth);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [selectedIdForDetails, setSelectedIdForDetails] = useState(null);
  const [isShowCompensant, setIsShowCompensant] = useState(null);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportDataset, setReportDataset] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [course, setCourse] = useState("");
  const syncTime = useSelector(currentSyncTime);
  const { data } = useGetMeQuery();
  const branchInfo = isOneMoreBranch(data);
  const handleOpenModal = (data) => {
    setSelectedCollectionId(data);
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
    setSelectedCollectionId(null);
  };

  useEffect(() => {
    setPage(1);
  }, [course, selectedSubCategory, selectedCategory, type, value, filtedValue]);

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
      time: value,
    },
    {
      course,
    },
    { compensat: isShowCompensant },
  ];
  let queryCollection = [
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
      time: value,
    },
    {
      course,
    },
    { compensat: isShowCompensant },
  ];

  const { data: collectionReportData = [] } = useGetAllReportCollectionsQuery(
    queryCollection,
    {
      pollingInterval: Number(syncTime) * 60 * 1000,
    }
  );

  const {
    data: allCollections = [],
    isFetching,
    isLoading,
    refetch,
  } = useGetAllCollectionsQuery(query, {
    pollingInterval: Number(syncTime) * 60 * 1000,
  });

  const { data: allBranchInfo = [] } = useGetAllBranchQuery();

  const [addExpense, { isLoading: loader }] = useCreateExpenseMutation();

  const { data: expenseTypeData = [] } = useGetAllExpenseTypeQuery();

  const { data: collectionDetails = [], isLoading: detailsLoading } =
    useGetSingleCollectionQuery(
      { id: selectedIdForDetails },
      {
        skip: !selectedIdForDetails,
      }
    );

  const { data: achieveCourses = [] } = useGetAllAchivesCoursesQuery();

  if (isFetching || isLoading) {
    return <Loading />;
  }

  const filterOptions = allBranchInfo?.data?.map((el) => ({
    value: el?.name,
    label: el?.name,
  }));

  Array.isArray(filterOptions)
    ? filterOptions.unshift({ value: "", label: "All Branch" })
    : filterOptions;

  const allExpenseTypeData = expenseTypeData?.data?.map((el, index) => ({
    label: el.type,
    value: el.id,
  }));

  const collectionData = allCollections?.data?.map((el, index) => ({
    id: el?.id,
    serial: (page - 1) * limit + index + 1,
    amount: el?.amount,
    soldAmount: el?.soldAmount,
    compensatAmount: el?.compensatAmount,
    offlineAmount: el?.offlineAmount,
    onlineAmount: el?.onlineAmount,
    frequency: el?.frequency,
    frequencyValue: el?.frequencyValue,
    branchId: el?.branch.id,
    branchName: el?.branch.name,
    branchAddress: el?.branch.address,
    studentInfo: el?.studentInfo,
    studentUid: el?.studentUid,
    studentName: el?.studentName,
    studentPhone: el?.studentPhone,
    studentEmail: el?.studentEmail,
    accessCode: el?.accessCode,
    transactionId: el?.tranxId,
    date: el?.frequencyValue,
    invoice: el?.digitalInvoice,
    productId: el?.productId,
    productName: el?.productName,
    productFullName: el?.productFullName,
    category: el?.Category,
    subCategory: el?.subCategory,
    AchieveCard: el?.AchieveCard,
  }));

  const singleCollectionData = collectionDetails?.data?.expenses?.map(
    (el, idx) => ({
      serial: idx + 1,
      id: el?.id,
      expenseType: el?.expenseType?.type,
      branchName: el?.branch?.name,
      admin: `${el?.admin?.name || el?.superAdmin?.name || "N/A"} (${
        el?.admin?.phone || el?.superAdmin?.phone || "N/A"
      })`,
      adminName: el?.admin?.name || el?.superAdmin?.name,
      adminPhone: el?.admin?.phone || el?.superAdmin?.phone,
      adminEmail: el?.admin?.email || el?.superAdmin?.email,
      amount: el?.amount,
      remarks: el?.reasonOfExpense,
      frequencyValue: el?.frequencyValue,
      course: el?.productName,
    })
  );

  const singleCollectionColumn = [
    {
      title: "ক্রম",
      dataIndex: "serial",
      align: "center",
    },
    {
      title: "টাকা (৳)",
      dataIndex: "amount",
      align: "center",
    },
    {
      title: "তারিখ",
      dataIndex: "frequencyValue",
      align: "center",
    },
    {
      title: "খরচের ধরন",
      dataIndex: "expenseType",
      align: "center",
    },
    {
      title: "মন্তব্য",
      dataIndex: "remarks",
      align: "center",
    },
    {
      title: "খরচকারী",
      dataIndex: "admin",
      align: "center",
    },
  ];

  const columns = [
    {
      title: "ক্রম",
      dataIndex: "serial",
      align: "center",
    },
    {
      title: "অ্যাকশন",
      render: (_, record) => (
        <div className="flex flex-col gap-1">
          <Button
            type="primary"
            danger
            icon={<FaPlus />}
            onClick={() =>
              handleOpenModal({
                collectionId: record.id,
                branchId: record.branchId,
                frequency: record.frequency,
                frequencyValue: record.frequencyValue,
              })
            }
          >
            খরচ যোগ
          </Button>
          <Button
            type="primary"
            icon={<FaEye />}
            onClick={() => {
              setSelectedIdForDetails(record.id);
              setIsExpenseModalOpen(true);
            }}
          >
            খরচ দেখুন
          </Button>
        </div>
      ),
      align: "center",
    },
    {
      title: "ডিজিটাল ইনভয়েস",
      render: (_, record) => (
        <a
          href={record?.invoice}
          target="_blank"
          className="inline-flex items-center gap-1 text-blue-600 hover:underline"
        >
          <FaEye /> দেখুন
        </a>
      ),
      align: "center",
    },
    {
      title: "শিক্ষার্থী",
      render: (_, record) => (
        <a
          href={record?.AchieveCard}
          target="_blank"
          className="inline-flex items-center gap-1 text-purple-700 hover:underline"
        >
          <FaAddressCard /> {record?.studentName} ({record?.studentPhone})
        </a>
      ),
      // dataIndex: "studentInfo",
      align: "center",
    },
    {
      title: "তারিখ",
      dataIndex: "date",
      align: "center",
    },
    {
      title: "ব্রাঞ্চের নাম",
      dataIndex: "branchName",
      align: "center",
    },
    {
      title: "কোর্স",
      dataIndex: "productName",
      align: "center",
    },
    {
      title: "কোর্স মূল্য (৳)",
      dataIndex: "amount",
      align: "center",
    },
    {
      title: "ভর্তুকি",
      dataIndex: "compensatAmount",
      align: "center",
      filters: [{ text: "Yes", value: "yes" }],
      filteredValue: isShowCompensant ? ["yes"] : null,
      filterDropdown: () => null,
      filterIcon: () => (
        <Tooltip placement="bottom" title={"ফিল্টার ভর্তুকি শিক্ষার্থী"}>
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
    },
    {
      title: "অফলাইন (৳)",
      dataIndex: "offlineAmount",
      align: "center",
    },
    {
      title: "অনলাইন (৳)",
      dataIndex: "onlineAmount",
      align: "center",
    },
    // {
    //   title: "ট্রানজেকশন আইডি",
    //   dataIndex: "transactionId",
    //   align: "center",
    // },
  ];
  const totalCountValue = allCollections?.meta?.totalCount;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;

  const onSubmit = async (data) => {
    console.log(data, "datas");
    try {
      data.collectionId = selectedCollectionData?.collectionId;
      data.branch = selectedCollectionData?.branchId;
      data.frequency = selectedCollectionData?.frequency;
      data.frequencyValue = selectedCollectionData?.frequencyValue;
      const { files, ...otherFields } = data;

      const formData = new FormData();
      formData.append("data", JSON.stringify(otherFields));
      files?.forEach((file) => {
        formData.append("files", file);
      });

      const res = await addExpense(formData).unwrap();
      if (res?.success) {
        toast.success(res?.message);
        reset();
        setResetTrigger((prev) => prev + 1);
        handleCloseModal();
      }
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };

  const ReportDataset = [];

  const branchHeader = "All Collections By Branch";

  const branchColumn = [
    "Serial",
    "Branch Name",
    "∑Offline Collection",
    "∑Online Collection",
  ];

  const branchData = collectionReportData?.meta?.collectionByBranches.map(
    (el, idx) => [
      idx + 1,
      el?.branchName,
      el?._sum?.offlineAmount,
      el?._sum?.onlineAmount,
    ]
  );

  const courseHeader = "All Collection By Courses";

  const courseColumn = [
    "Serial",
    "Course Name",
    "∑Offline Collection",
    "∑Online Collection",
  ];

  const courseData = collectionReportData?.meta?.collectionByCourse.map(
    (el, idx) => [
      idx + 1,
      el?.productName,
      el?._sum?.offlineAmount,
      el?._sum?.onlineAmount,
    ]
  );

  const normalDataHeader = "All Collection Data";

  const normalDataColumn = [
    "Serial",
    "Date",
    "∑Amount",
    "∑Offline Collection",
    "∑Online Collection",
    "∑Compensat Amount",
    "Branch",
    "TRNXID",
  ];

  const normalData = collectionReportData?.data?.map((el, index) => [
    index + 1,
    el?.frequencyValue,
    el?.amount,
    el?.offlineAmount,
    el?.onlineAmount,
    el?.compensatAmount,
    el?.branch?.name,
    el?.tranxId,
  ]);

  ReportDataset.push(
    {
      tableHeader: branchHeader,
      tableColumns: branchColumn,
      data: branchData,
    },
    {
      tableHeader: courseHeader,
      tableColumns: courseColumn,
      data: courseData,
    },
    {
      tableHeader: normalDataHeader,
      tableColumns: normalDataColumn,
      data: normalData,
    }
  );

  // const {} = useDownloadCollectionReportQuery(queryCollection);

  // const handleDownloadReport = () => {
  //   setReportDataset(ReportDataset);
  //   setReportModalOpen(true);
  // };

  const handleDownloadReport = async () => {
    try {
      const url = quearyUrlGenerator(
        // "http://localhost:3007/api/v1/collection/download/report",
        "https://api.manager.asgshop.my/api/v1/collection/download/report",
        queryCollection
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
      link.download = `${value}-collection-report.pdf`;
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
      {search || value || filtedValue ? (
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
            filename={`${value}-collections.pdf`}
          />
        </div>
      ) : (
        <></>
      )}
      {/* <TimeRangeSelector /> */}
      <ReusableTable
        columns={columns}
        data={collectionData}
        total={totalCountValue}
        loading={isLoading}
        pageSize={limit}
        currentPage={page}
        searchTerm={search}
        filterOptions={filterOptions}
        isFilterOptionsShow={!branchInfo}
        showTimeBaseFilter
        setFiltedValue={setFiltedValue}
        filtedValue={filtedValue}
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
        searchableFields={["branchName", "branchAddress", "transactionId"]}
        isShowCourse={true}
        achieveCourses={achieveCourses?.data}
        course={course}
        setCourse={setCourse}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedSubCategory={selectedSubCategory}
        setSelectedSubCategory={setSelectedSubCategory}
      />
      <ACSFullScreenDialog
        title={"Register Compensation for this Collection."}
        open={open}
        setOpen={setIsOpen}
      >
        <FormProvider {...methods}>
          <FormContainer>
            <Form onSubmit={handleSubmit(onSubmit)} double={true}>
              <div className="grid grid-cols-1 gap-4 mb-2">
                <div>
                  <ACSSelectButton
                    label={"ব্যয়ের ধরন নির্ধারন করুন"}
                    options={allExpenseTypeData}
                    register={register("expenseTypeId")}
                    errors={errors?.expenseTypeId?.message}
                    placeholder={"ব্যয়ের ক্যাটাগরি নির্বাচন"}
                    resetTrigger={resetTrigger}
                  />
                </div>
                <div>
                  <ACSInputForm
                    label={"ব্যয়ের পরিমাণ"}
                    register={register("amount")}
                    errors={errors?.amount?.message}
                    placeholder={"পরিমান লিখুন..."}
                  />
                </div>
                <div>
                  <ACSFileInputForm
                    label={"ইনভয়েস আপলোড"}
                    name="files"
                    register={register("files")}
                    errors={errors?.files?.message}
                    resetTrigger={resetTrigger}
                  />
                </div>
                <div>
                  <ACSInputForm
                    label={"মন্তব্য"}
                    register={register("reasonOfExpense")}
                    errors={errors?.reasonOfExpense?.message}
                    placeholder={"ব্যয়ের কারণ..."}
                  />
                </div>
              </div>
              <FormSubmit isLoading={loader} />
            </Form>
          </FormContainer>
        </FormProvider>
      </ACSFullScreenDialog>
      <ACSFullScreenDialog
        title="Expense Details for this Collection"
        open={isExpenseModalOpen}
        setOpen={setIsExpenseModalOpen}
      >
        {detailsLoading ? (
          <Loading />
        ) : (
          <div className="relative">
            <PdfAndPrintButton>
              <div className="absolute hidden md:block right-2 sm:right-4 md:right-8 top-2 sm:top-4 md:top-6 z-10">
                <QrCodeGenerator
                  value={collectionDetails?.data?.digitalInvoice}
                  size={120} // default
                />
              </div>

              <div className="mb-4">
                <Image
                  src="https://fai-cg.b-cdn.net/file-1747818151836-5257249.png"
                  alt="Apar's Classroom Logo"
                  width={250}
                  height={250}
                  className="mb-2 mx-auto"
                />
              </div>
              <InvoiceSummary
                {...{
                  amount: collectionDetails?.data?.amount,
                  compensatAmount: collectionDetails?.data?.compensatAmount,
                  frequency: collectionDetails?.data?.frequency,
                  frequencyValue: collectionDetails?.data?.frequencyValue,
                  branch: collectionDetails?.data?.branch,
                  offlineAmount: collectionDetails?.data?.offlineAmount,
                  onlineAmount: collectionDetails?.data?.onlineAmount,
                  studentInfo: `${collectionDetails?.data?.studentName} (${collectionDetails?.data?.studentInfo})`,
                  digitalInvoice: collectionDetails?.data?.digitalInvoice,
                  tranxId: collectionDetails?.data?.tranxId,
                  course: collectionDetails?.data?.productName,
                }}
              />

              <ReusableTable
                columns={singleCollectionColumn}
                data={singleCollectionData}
                isFilterOptionsShow={false}
                showTimeBaseFilter={false}
                isLimit={false}
                isSearch={false}
              />
            </PdfAndPrintButton>
          </div>
        )}
      </ACSFullScreenDialog>
    </>
  );
};

export default Collections;
