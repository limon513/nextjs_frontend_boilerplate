"use client";
import Loading from "@/components/Loader/Loading";
import {
  removeStudentInfo,
  setCurrentStudentInfo,
} from "@/components/redux/Features/studentInfoData";
import { useGetStudentInfoMutation } from "@/components/redux/services/studentInfoApi";
import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";
import { Html5Qrcode } from "html5-qrcode";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

function extractScanId(qrData) {
  if (typeof qrData !== "string") return false;
  if (!qrData.startsWith("ACHIEVE://")) return false;

  const scanId = qrData.split("ACHIEVE://")[1];
  if (scanId && scanId.trim() !== "") {
    return scanId;
  }
  return false;
}

export default function QRCodeBasedTab() {
  const [scannedResult, setScannedResult] = useState(null);
  const qrRef = useRef(null);
  const qrScannerRef = useRef(null);
  const [getStudentInfo, { isLoading }] = useGetStudentInfoMutation();
  const dispatch = useDispatch();
  const router = useRouter();
  let runningCammeraInstance;

  const stopCamera = async () => {
    const scanner = qrScannerRef.current;
    if (scanner && scanner._isScanning) {
      try {
        await scanner.stop();
        await scanner.clear();
        qrScannerRef.current = null;
      } catch (err) {
        console.warn("Error stopping camera:", err);
      }
    }
  };

  useEffect(() => {
    const qrRegionId = "qr-reader";
    if (!qrRef.current || qrScannerRef.current) return;

    const html5QrCode = new Html5Qrcode(qrRegionId);
    qrScannerRef.current = html5QrCode;
    runningCammeraInstance = html5QrCode;
    let flag = 0;
    let previousDecodedText;
    Html5Qrcode.getCameras()
      .then((devices) => {
        if (devices && devices.length) {
          const cameraId = devices.length > 1 ? devices[1].id : devices[0].id;
          const width = window.innerWidth;
          const height = window.innerHeight;
          const boxSize = Math.min(width, height) * 0.6;
          html5QrCode
            .start(
              cameraId,
              {
                fps: 10,
                // qrbox: { width: boxSize, height: boxSize },
              },

              async (decodedText) => {
                const isValidStudentId = extractScanId(decodedText);
                if (isValidStudentId) {
                  setScannedResult(decodedText);
                  html5QrCode
                    .stop()
                    .then(() => html5QrCode.clear())
                    .catch(() => {});
                } else {
                  if (flag === 0) {
                    previousDecodedText = decodedText;
                    flag = 1;
                    toast.error("দুঃখিত!QR টি সঠিক নই");
                  }
                  if (previousDecodedText !== decodedText && flag === 1) {
                    toast.error("দুঃখিত!QR টি সঠিক নই");
                    previousDecodedText = decodedText;
                  }
                }
              },
              (errorMessage) => {
                //
              }
            )
            .catch((err) => {
              toast.error("Unable to start camera");
            });
        }
      })
      .catch(() => toast.error("No camera found"));
    return () => {
      stopCamera();
    };
  }, []);

  const scanId = scannedResult?.split("//")[1];

  useEffect(() => {
    if (!scanId) return;

    const fetchStudentInfo = async () => {
      try {
        const res = await getStudentInfo({
          type: "qr",
          id: scanId,
        }).unwrap();

        if (res?.success) {
          dispatch(removeStudentInfo());
          dispatch(setCurrentStudentInfo({ user: res?.data?.data }));
          await stopCamera();
          setTimeout(() => {
            router.push("/student-enroll-course");
            toast.success("তথ্য যাচাই করে নিন");
          }, 400);
        }
      } catch (error) {
        toast.error(error?.data?.message || "দুঃখিত! কোনো তথ্য নেই");
      }
    };

    fetchStudentInfo();
  }, [scanId]);

  // //Stop Camera when unmunted
  useEffect(() => {
    return () => {
      if (qrScannerRef.current?.isScanning) {
        runningCammeraInstance
          .stop()
          .then(() => html5QrCode.clear())
          .catch(() => {});
      }
    };
  }, []);

  if (isLoading) {
    return (
      <div className="w-[80vw] max-w-md h-[25vh] sm:h-[50vh] md:h-[30vh] lg:h-[30vh] flex flex-col items-center justify-center mx-auto">
        <div>অপেক্ষা করুন ...</div>
      </div>
    );
  }

  return (
    <>
      <div className="w-[80vw] max-w-md h-[25vh] sm:h-[50vh] md:h-[30vh] lg:h-[50vh] flex flex-col items-center justify-center mx-auto">
        <div
          id="qr-reader"
          ref={qrRef}
          // className="w-full h-full  rounded-lg overflow-hidden shadow-md"
          className="w-screen h-screen flex justify-center z-50  rounded-xl"
        />
      </div>
    </>
  );
}
