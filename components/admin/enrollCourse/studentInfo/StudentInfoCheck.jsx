"use client";
import { currentStudentInfo } from "@/components/redux/Features/studentInfoData";
import Image from "next/image";
import { useSelector } from "react-redux";
const StudentInfoCheck = () => {
  const student = useSelector(currentStudentInfo) || {};
  return (
    <>
      <div className="mx-auto my-5 grid grid-cols-1 md:grid-cols-2 text-left px-4py-4">
        <div className="mb-4 md:mr-6 px-4 md:mb-0">
          <div className="relative w-full">
            <Image
              src={
                student?.photo ||
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQJxKGGpPc9-5g25KWwnsCCy9O_dlS4HWo5A&s"
              }
              alt="Profile Photo"
              width={300}
              height={200}
              // fill
              className="rounded-lg shadow object-cover"
            />
          </div>
        </div>

        <div className="mt-3 md:mt-0 md:mx-0 mx-auto">
          <p className="text-xl font-medium text-gray-700">
            {student?.Name || "N/A"}
          </p>
          <p className="text-sm text-gray-400">{student?.Address || "N/A"}</p>
          <p className="text-sm mt-2">
            <span className="font-semibold">প্রতিষ্ঠান:</span>{" "}
            {student?.Institution || "N/A"}
          </p>
          <p className="text-sm mt-2">
            <span className="font-semibold">মোবাইল:</span>{" "}
            {student?.Phone || "N/A"}
          </p>
          <p className="text-sm">
            <span className="font-semibold">ইমেইল:</span>{" "}
            {student?.Email || "N/A"}
          </p>

          <div className="flex space-x-2 my-4">
            <div className="flex flex-col items-center rounded-xl bg-gray-100 px-4 py-2">
              <p className="text-sm font-medium text-gray-500">কোর্স</p>
              <p className="text-3xl font-medium text-gray-600">
                {student?.Courses?.length || 0}
              </p>
            </div>
            <div className="flex flex-col items-center rounded-xl bg-gray-100 px-4 py-2">
              <p className="text-sm font-medium text-gray-500">ব্যাচ</p>
              <p className="text-3xl font-medium text-gray-600">
                {student?.HSC?.slice(4) || "N/A"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StudentInfoCheck;
// flex flex-col items-center rounded-xl md:flex-row md:items-start
// {
//   "status": 200,
//   "message": "student info retrived successfully",
//   "success": true,
//   "meta": null,
//   "data": {
//     "message": "User Found",
//     "status": 200,
//     "Address": "Kazla, Rajshahi",
//     "Branch": "Rajshahi Royals",
//     "Courses": [
//       {
//         "course": "AchieveEngg24FMT",
//         "code": "356",
//         "branchCode": "661f5b87b3b706be5d644231",
//         "branch": "Rajshahi Royals",
//         "batchCode": "67389e6ecb3b5b0f229ff746"
//       },
//       {
//         "course": "AchieveEngg24FMT",
//         "code": "356",
//         "branchCode": "661f5ad2b3b706be5d643f1a",
//         "branch": "Bogura Titans",
//         "batchCode": "67389e69cb3b5b0f229ff6ef"
//       },
//       {
//         "access": "3024102024Rcz5S5NLawxTpzXhh2953254",
//         "batch": "Sun-Tue-Thu (12:00 - 14:00)",
//         "batchCode": "67a31555b91d06f3cda09290",
//         "branch": "Rajshahi Royals",
//         "branchCode": "661f5b87b3b706be5d644231",
//         "code": "359",
//         "course": "AchieveFRBwithBooks",
//         "date": "10/4/2024, 5:39:48 PM"
//       }
//     ],
//     "Email": "rmahmud578@gmail.com",
//     "FbLink": "https://www.facebook.com/ratul.mahmud",
//     "FbName": "Hayet Mahmud Ratul",
//     "HSC": "HSC 22",
//     "Institution": "TGC",
//     "Name": "Ratul Mahmud",
//     "Parent": "+8801780572743",
//     "Phone": "+8801780572743",
//     "created_at": "2024-06-08T15:18:47.948Z",
//     "offline": true,
//     "photo": "https://cdn.aparsclassroom.com/dp/RoyV322jE3Rcz5S5NLawxTpzXhh2/ca1c5b77-3206-45f0-b1d9-3956df00716c.png",
//     "roll": "182236",
//     "updatedAt": "2024-09-04T19:07:56.446Z",
//     "updated_at": "2024-06-08T15:18:47.948Z",
//     "__v": 5,
//     "_id": "66647658481a6a1667faea9c"
//   }
// }
