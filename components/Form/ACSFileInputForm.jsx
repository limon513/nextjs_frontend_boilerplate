"use client";
import { useContext, useState, useRef, useEffect } from "react";
import cn from "../utlis/cn";
import Image from "next/image";
import { FormDoubleValueContext } from "./Form";
import { useFormContext } from "react-hook-form";

const ACSFileInputForm = ({ label, errors, name, resetTrigger = 0 }) => {
  const { double } = useContext(FormDoubleValueContext);
  const { setValue, getValues, register } = useFormContext();
  const inputRef = useRef(null);
  const [filePreviews, setFilePreviews] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(
      (file) => file.type.startsWith("image") || file.type === "application/pdf"
    );

    const previews = validFiles?.map((file, index) => {
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith("image") ? "image" : "pdf";
      return {
        id: `${file.name}-${index}-${Date.now()}`,
        url,
        type,
        name: file.name,
        file,
      };
    });

    const newSelectedFiles = [...selectedFiles, ...validFiles];
    setSelectedFiles(newSelectedFiles);
    setFilePreviews((prev) => [...prev, ...previews]);
    setValue(name, newSelectedFiles);

    e.target.value = null;
  };

  const handleRemove = (id) => {
    const updatedPreviews = filePreviews.filter((file) => file.id !== id);
    const removedPreview = filePreviews.find((file) => file.id === id);
    const updatedFiles = selectedFiles?.filter(
      (file) => file.name !== removedPreview?.name
    );

    setFilePreviews(updatedPreviews);
    setSelectedFiles(updatedFiles);
    setValue(name, updatedFiles);
  };

  useEffect(() => {
    const initialFiles = getValues(name) || [];
    if (initialFiles.length > 0) {
      const previews = initialFiles.map((file, index) => ({
        id: `${file.name}-${index}-${Date.now()}`,
        url: URL.createObjectURL(file),
        type: file.type.startsWith("image") ? "image" : "pdf",
        name: file.name,
        file,
      }));
      setFilePreviews(previews);
      setSelectedFiles(initialFiles);
    }
  }, [getValues, name]);

  useEffect(() => {
    setSelectedFiles([]);
    setFilePreviews([]);
    setValue(name, []);
  }, [resetTrigger, setValue, name]);

  return (
    <div className="w-full text-sm my-4">
      <label className="block text-[#9CA3AF] mb-2" htmlFor={label}>
        {label}
      </label>
      <div className="w-full">
        <input
          ref={inputRef}
          type="file"
          accept="image/*,application/pdf"
          multiple
          className="hidden"
          onChange={handleFileChange}
        />

        <div
          onClick={() => inputRef.current?.click()}
          className={cn(
            "cursor-pointer border-2 border-dashed border-gray-300 bg-gray-900 text-gray-100 p-6 rounded-lg flex flex-col items-center justify-center gap-4 transition hover:bg-gray-800",
            {
              "md:grid-cols-2": double,
              "grid-cols-1": !double,
            }
          )}
        >
          <svg
            className="w-8 h-8 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span className="text-center text-xs font-medium">
            {selectedFiles.length > 0
              ? `${selectedFiles.length} টি ফাইল${
                  selectedFiles.length > 1 ? "স" : ""
                } যুক্ত হয়েছে`
              : "ফাইল যুক্ত করুন"}
          </span>
        </div>
      </div>

      {filePreviews.length > 0 && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-3">
          {filePreviews?.map((file) => (
            <div
              key={file.id}
              className="relative w-[100px] h-[100px] border border-[#374151] rounded overflow-hidden group bg-[#1F2937]"
            >
              <button
                type="button"
                onClick={() => handleRemove(file.id)}
                className="absolute top-0 right-0 z-10 bg-red-500 text-white text-xs px-1 rounded-full opacity-80 hover:opacity-100"
              >
                &times;
              </button>

              {file.type === "image" ? (
                <Image
                  src={file.url}
                  alt={`Preview ${file.name}`}
                  width={100}
                  height={100}
                  className="object-cover w-full h-full"
                />
              ) : (
                <embed
                  src={file.url}
                  type="application/pdf"
                  width="100%"
                  height="100%"
                />
              )}
            </div>
          ))}
        </div>
      )}

      {filePreviews.length <= 0 && errors && (
        <span className="text-xs text-red-500 mt-1">{errors}</span>
      )}
    </div>
  );
};

export default ACSFileInputForm;
