import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ReduxProvider } from "@/components/redux/Provider/ReduxProvide";
import PersisitorReduxValue from "@/components/redux/Provider/PersistorProvider";
export const metadata = {
  title: "Achives Management",
  description: "Achives Dashboard Management",
  icons: {
    icon: "/assets/favIcon/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ReduxProvider>
          <PersisitorReduxValue>
            <AntdRegistry>{children}</AntdRegistry>
          </PersisitorReduxValue>
        </ReduxProvider>
        {/* microsoft clarity */}
        <script type="text/javascript">
          {`(function (c, l, a, r, i, t, y) {
            c[a] =
              c[a] ||
              function () {
                (c[a].q = c[a].q || []).push(arguments);
              };
            t = l.createElement(r);
            t.async = 1;
            t.src = "https://www.clarity.ms/tag/" + i;
            y = l.getElementsByTagName(r)[0];
            y.parentNode.insertBefore(t, y);
          })(window, document, "clarity", "script", "skt27wvjva")`}
        </script>
      </body>
    </html>
  );
}
