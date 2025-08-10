import { Menu, Grid } from "antd";
import { generateMenuItemsByRole } from "../utlis/dashboardItemsGenerator";
import { useGetMeQuery } from "../redux/services/authApi";
const { useBreakpoint } = Grid;

const SiderMenu = ({ role, setDrawerVisible }) => {
  const { data: userInfo } = useGetMeQuery();
  const menuItems = generateMenuItemsByRole(role, {
    isOwner: userInfo?.data?.isOwner || false,
  });
  const screens = useBreakpoint();
  return (
    <Menu
      onClick={() => {
        if (!screens.sm) {
          setDrawerVisible(false);
        }
      }}
      mode="inline"
      theme="dark"
      items={menuItems}
    />
  );
};
export default SiderMenu;
