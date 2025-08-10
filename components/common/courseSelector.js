"use client";

import { Select } from "antd";
import { useMemo } from "react";

export default function CourseSelector({
  courses = [],
  selectedCategory,
  setSelectedCategory,
  selectedSubCategory,
  setSelectedSubCategory,
  course,
  setCourse,
}) {
  // Unique categories
  const categories = useMemo(() => {
    const unique = new Set(courses.map((course) => course?.Category));
    return Array.from(unique);
  }, [courses]);

  // Filter subcategories based on selected category
  const subCategories = useMemo(() => {
    if (!selectedCategory) return [];
    const filtered = courses.filter(
      (course) => course?.Category === selectedCategory
    );
    const unique = new Set(filtered.map((course) => course?.SubCategory));
    return Array.from(unique);
  }, [selectedCategory, courses]);

  // Filter courses based on selected category and subcategory
  const filteredCourses = useMemo(() => {
    if (!selectedCategory || !selectedSubCategory) return [];
    return courses.filter(
      (course) =>
        course?.Category === selectedCategory &&
        course?.SubCategory === selectedSubCategory
    );
  }, [selectedCategory, selectedSubCategory, courses]);

  return (
    <div className="flex gap-3 flex-wrap justify-center items-center">
      {/* Category Selector */}
      <div>
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setSelectedSubCategory("");
            setCourse(e.target.value);
          }}
          className="border p-0.5 rounded"
        >
          <option value="">কোর্স ক্যাটাগরি</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* SubCategory Selector */}
      {selectedCategory && (
        <div>
          <select
            value={selectedSubCategory}
            onChange={(e) => {
              setSelectedSubCategory(e.target.value);
              setCourse(e.target.value);
            }}
            className="border p-0.5 rounded"
          >
            <option value="">সাবক্যাটাগরি</option>
            {subCategories.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Course Selector */}
      {selectedCategory && selectedSubCategory && (
        <div>
          <select
            value={course}
            onChange={(e) => {
              setCourse(e.target.value);
            }}
            className="border p-0.5 rounded"
          >
            <option value="">কোর্স</option>
            {filteredCourses.map((course) => (
              <option key={course?.productId} value={course?.productName}>
                {course?.productName}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
