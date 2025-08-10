"use client";
import { removeUser } from "@/components/redux/Features/authentication";
import { useLogOutUserMutation } from "@/components/redux/services/authApi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

export default function AccountNotActivated() {
  const [logout] = useLogOutUserMutation();
  const router = useRouter();
  const dispatch = useDispatch();
  const handleLogoutClick = async () => {
    try {
      const res = await logout().unwrap();
      dispatch(removeUser());
      router.push("/");
    } catch (error) {}
  };
  return (
    <div className="bg-gray-100 w-full px-6 md:px-0 h-screen flex items-center justify-center">
      <div className="bg-white border border-gray-800 flex flex-col items-center justify-center px-4 md:px-8 lg:px-24 py-10 rounded-lg shadow-2xl">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-16 w-16 text-white mb-4 "
          fill="#FF0000"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"
          />
        </svg>
        <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900 text-center">
          আপনার একাউন্টটি এখনো সক্রিয় হয়নি
        </p>
        <p className="text-gray-700 mt-2 text-center">
          দয়া করে কতৃপক্ষের সাথে যোগাযোগ করুন
        </p>
        <p className="text-gray-700 mb-4 text-center">
          একাউন্ট সক্রিয় হলে অনুগ্রহ করে পুনরায় লগইন করুন
        </p>
        <Link
          href=""
          className="flex items-center space-x-2 bg-gray-900 hover:bg-gray-700 text-gray-100 px-5 py-2 mt-6 rounded transition duration-150"
          title="Relogin"
          onClick={handleLogoutClick}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M3 10a1 1 0 011-1h8.586l-2.293-2.293a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H4a1 1 0 01-1-1z"
              clipRule="evenodd"
            />
          </svg>
          <span>পুনরায় লগইন</span>
        </Link>
      </div>
    </div>
  );
}
