import {
  BarChartOutlined,
  CodeOutlined,
  NotificationOutlined,
  QuestionCircleOutlined,
} from "@ant-design/icons";
import { RxDashboard } from "react-icons/rx";
import { LuNewspaper } from "react-icons/lu";
import { BiBookReader } from "react-icons/bi";
import { IoTicketOutline } from "react-icons/io5";
import { FaRegPaperPlane } from "react-icons/fa";
import type { MenuProps } from "antd";
import Link from "next/link";
import { BsClipboardData } from "react-icons/bs";

type MenuItem = Required<MenuProps>["items"][number];

export const sidebarItems: MenuItem[] = [
  {
    type: "group",
    label: "Tổng quan",
    children: [
      {
        key: "dashboard",
        label: <Link href="/dashboard">Thống kê</Link>,
        icon: <RxDashboard />,
      },
    ],
  },
  {
    label: "Quản lý",
    type: "group",
    children: [
      {
        key: "user",
        label: <Link href="/user">Quản lý người dùng</Link>,
        icon: <FaRegPaperPlane />,
      },
      {
        key: "product",
        label: <Link href="/product">Quản lý sản phẩm</Link>,
        icon: <CodeOutlined />,
      },
      {
        key: "order",
        label: <Link href="/order">Quản lý hóa đơn</Link>,
        icon: <BarChartOutlined />,
      },
      {
        key: "notification",
        label: <Link href="/notification">Quản lý thông báo</Link>,
        icon: <NotificationOutlined />,
      },
      {
        key: "brand",
        label: <Link href="/brand">Quản lý nhãn hàng</Link>,
        icon: <BiBookReader />,
      },
      {
        key: "coupon",
        label: <Link href="/coupon">Quản lý coupon</Link>,
        icon: <IoTicketOutline />,
      },
      {
        key: "promotion",
        label: <Link href="/promotion">Quản lý chiến dịch</Link>,
        icon: <BsClipboardData />,
      },
    ],
  },
];
