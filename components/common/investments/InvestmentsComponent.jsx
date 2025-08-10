"use client";
import React, { useState } from "react";
import CreateInvestments from "./CreateInvestments";
import ReusableTable from "@/components/ui/table/ReuseableTable";
import { useGetAllInvestmentsQuery } from "@/components/redux/services/investmentsApi";
import { dateTimeConvert } from "@/components/utlis/dateTimeConverter";
import { FaFileInvoice } from "react-icons/fa";
import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";
import Image from "next/image";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import Loading from "@/components/Loader/Loading";

const InvestmentsComponent = () => {
  const [open, setIsOpen] = useState(false);
  const [resFiles, setResFiles] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const query = [{ page }, { limit }];
  const { data, isFetching, isLoading } = useGetAllInvestmentsQuery(query);

  const handleOpenModal = (files) => {
    setResFiles(files);
    setIsOpen(true);
  };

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
      title: "তারিখ",
      dataIndex: "date",
      render: (_, record) => {
        const { date, timeAgo } = dateTimeConvert(record?.createdAt);
        return (
          <span>
            {date}, {timeAgo}
          </span>
        );
      },
    },
    {
      title: "বিনিয়োগকারী",
      dataIndex: "name",
      render: (_, record) => {
        return <span>{record?.admin?.name || record?.superAdmin?.name}</span>;
      },
    },
    {
      title: "ব্রাঞ্চের নাম",
      dataIndex: "branch",
      render: (_, record) => {
        return <span>{record?.branch?.name}</span>;
      },
    },
    {
      title: "টাকা",
      dataIndex: "amount",
      render: (_, record) => {
        return <span>{record?.amount}</span>;
      },
    },
    {
      title: "ডকুমেন্টস সমূহ",
      render: (_, record) => {
        const files = record?.image?.map((el) => el?.imageUrl) || [];
        return (
          <button
            onClick={() => handleOpenModal(files)}
            className="block text-blue-600 hover:underline cursor-pointer"
          >
            <span className="inline-flex items-center gap-1">
              <FaFileInvoice />
              ডকুমেন্টস ({files?.length})
            </span>
          </button>
        );
      },
    },
    {
      title: "মন্তব্য",
      dataIndex: "remarks",
      render: (_, record) => {
        return <span>{record?.remarks}</span>;
      },
    },
  ];

  if (isFetching || isLoading) {
    return <Loading />;
  }
  return (
    <>
      <CreateInvestments />
      <ReusableTable
        columns={columns}
        data={data?.data}
        searchableFields={["createdAt", "name", "branch"]}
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

      {/* Modales Show for Files */}
      <ACSFullScreenDialog
        open={open}
        setOpen={setIsOpen}
        title={"বিনিয়োগেঁর ডকুমেন্টস দেখুন"}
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
        </div>
      </ACSFullScreenDialog>
    </>
  );
};

export default InvestmentsComponent;
