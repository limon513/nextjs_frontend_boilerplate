"use client";
import { Table, Input, Select, Space } from "antd";
import TimeRangeSelector from "../dateRangePicker";
import CourseSelector from "@/components/common/courseSelector";

const { Search } = Input;

const ReusableTable = ({
  columns,
  data = [],
  loading = false,

  total = 10,
  isLimit = true,
  onLimitChange,

  pageSize,
  onPageChange,
  currentPage = 1,

  time = [],

  value,
  setValue,
  type,
  setType,
  showTimeBaseFilter = false,

  searchableFields = [],
  searchTerm = "",
  onSearch,
  isSearch = true,

  filterOptions = [],
  filtedValue,
  setFiltedValue,
  isFilterOptionsShow = true,

  isShowExpenseType = false,
  allExpenseTypeData = [],
  selectExpenseType,
  setSelectExpenseType,

  isShowCourse = false,
  achieveCourses,
  course,
  setCourse,
  selectedCategory,
  setSelectedCategory,
  selectedSubCategory,
  setSelectedSubCategory,
}) => {
  // const updatedFilterOptions = [
  //   { value: "", label: "Clear Filter" },
  //   ...filterOptions,
  // ];
  return (
    <div className="p-2">
      <Space
        style={{
          marginBottom: 16,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        {isSearch ? (
          <Search
            placeholder="Search..."
            allowClear
            onSearch={onSearch}
            defaultValue={searchTerm}
            style={{ maxWidth: 300 }}
          />
        ) : null}

        {showTimeBaseFilter ? (
          <TimeRangeSelector
            value={value}
            setValue={setValue}
            type={type}
            setType={setType}
          />
        ) : null}

        {/* course wise selection */}
        {isShowCourse ? (
          <CourseSelector
            courses={achieveCourses}
            course={course}
            setCourse={setCourse}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedSubCategory={selectedSubCategory}
            setSelectedSubCategory={setSelectedSubCategory}
          />
        ) : null}

        {/* Expense Type Selection */}
        {isShowExpenseType ? (
          <Select
            placeholder="সকল ব্যায়ের ধরন"
            defaultActiveFirstOption
            value={selectExpenseType || undefined}
            style={{ width: 150 }}
            onChange={(e) => {
              setSelectExpenseType?.(e);
              setFiltedValue?.(null);
            }}
            options={allExpenseTypeData}
          />
        ) : null}

        {/* ALl Branch Selection */}
        {isFilterOptionsShow ? (
          <Select
            placeholder="সকল ব্রাঞ্চ"
            defaultActiveFirstOption
            value={filtedValue || undefined}
            style={{ width: 250 }}
            onChange={(e) => {
              setFiltedValue?.(e);
              setSelectExpenseType?.(null);
            }}
            options={filterOptions}
          />
        ) : null}
        {isLimit ? (
          <Select
            value={pageSize}
            onChange={onLimitChange}
            options={[
              { value: 5, label: "5" },
              { value: 10, label: "10" },
              { value: 20, label: "20" },
              { value: 50, label: "50" },
            ]}
          />
        ) : null}
      </Space>

      <Table
        columns={columns}
        bordered
        dataSource={Array.isArray(data) ? data : []}
        loading={loading}
        pagination={{
          current: currentPage,
          pageSize,
          total,
          showSizeChanger: false,
          onChange: onPageChange,
        }}
        rowKey={(record) => record.id || JSON.stringify(record)}
        scroll={{ x: "max-content" }}
      />
    </div>
  );
};

export default ReusableTable;
