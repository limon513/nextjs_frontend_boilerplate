"use client";

import { PersistGate } from "redux-persist/integration/react";
import { persistor } from "@/components/redux/store";
import dynamic from "next/dynamic";

// Disable SSR for Toaster to avoid hydration mismatch
const Toaster = dynamic(() => import("sonner").then((mod) => mod.Toaster), {
  ssr: false,
});

export default function PersisitorReduxValue({ children }) {
  return (
    <PersistGate loading={null} persistor={persistor}>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            padding: "16px 10px",
          },
        }}
        richColors
      />
    </PersistGate>
  );
}

// "use client";
// import { PersistGate } from "redux-persist/integration/react";
// import { Provider } from "react-redux";
// import { persistor, store } from "../store";
// import dynamic from "next/dynamic";

// // Disable SSR for Toaster to avoid hydration mismatch
// const Toaster = dynamic(() => import("sonner").then((mod) => mod.Toaster), {
//   ssr: false,
// });
// export default function PersistorProvider({ children }) {
//   return (
//     <Provider store={store}>
//       <PersistGate persistor={persistor}>{children}</PersistGate>
//       <Toaster
//         position="bottom-right"
//         toastOptions={{
//           style: {
//             padding: "16px 10px",
//           },
//         }}
//         richColors
//       />
//     </Provider>
//   );
// }
