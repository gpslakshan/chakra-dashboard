import { Box, Button, Flex, Text, List } from "@chakra-ui/react";
import { FaUser } from "react-icons/fa";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { AiFillHome } from "react-icons/ai";
import { RiBarChart2Fill } from "react-icons/ri";
import { MdMonitor } from "react-icons/md";
import { SiAdguard } from "react-icons/si";
import { IoSettings } from "react-icons/io5";
import { MdOutlineTune } from "react-icons/md";
import { NavLink } from "react-router";

const navItems = [
  { label: "Home", icon: <AiFillHome />, to: "/" },

  {
    label: "Insights",
    icon: <RiBarChart2Fill />,
    to: "/insights",
    children: [
      { label: "Overview", to: "/insights" },
      { label: "Forecasts", to: "/insights/forecasts" },
    ],
  },
  {
    label: "Monitor",
    icon: <MdMonitor />,
    to: "/monitor",
    children: [
      { label: "Live Status", to: "/monitor/live" },
      { label: "Reports", to: "/monitor/reports" },
    ],
  },
  {
    label: "Filter",
    icon: <SiAdguard />,
    to: "/filter",
    children: [
      { label: "Rules", to: "/filter/rules" },
      { label: "History", to: "/filter/history" },
    ],
  },
  {
    label: "Product Settings",
    icon: <IoSettings />,
    to: "/product-settings",
    children: [
      { label: "General", to: "/product-settings/general" },
      { label: "Advanced", to: "/product-settings/advanced" },
    ],
  },
  {
    label: "Global Settings",
    icon: <MdOutlineTune />,
    to: "/global-settings",
    children: [
      { label: "Policies", to: "/global-settings/policies" },
      { label: "Regions", to: "/global-settings/regions" },
    ],
  },
  { label: "Account", icon: <FaUser />, to: "/account" },
];

interface Props {
  isCollapsed: boolean;
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  isMobile?: boolean;
  activeParent: string | null;
  setActiveParent: React.Dispatch<React.SetStateAction<string | null>>;
}

const Sidebar = ({
  isCollapsed,
  setIsCollapsed,
  isMobile,
  activeParent,
  setActiveParent,
}: Props) => {
  const handleMainItemClick = (item: any) => {
    if (!item.children) {
      // Items without submenu (like Home)
      setActiveParent(null);
      return;
    }
    setActiveParent(item.label);
  };

  const activeItem = navItems.find((i) => i.label === activeParent);

  return (
    <>
      {/* MAIN SIDEBAR */}
      <Flex
        gridArea="sidebar"
        bg="teal.muted"
        color="white"
        p="2"
        direction="column"
        justify="space-between"
        transition="width 0.2s ease"
        overflow="hidden"
        w="100%"
      >
        <Box>
          {/* Logo */}
          <Box
            fontWeight="bold"
            mb="4"
            opacity={isMobile || isCollapsed ? 0 : 1}
            transition="opacity 0.2s ease"
          >
            Qoria
          </Box>

          {/* NAVIGATION */}
          <List.Root spaceY={isCollapsed || isMobile ? 6 : 2}>
            {navItems.map((item) => (
              <List.Item key={item.to}>
                <NavLink to={item.to} style={{ textDecoration: "none" }}>
                  {({ isActive }) => (
                    <Flex
                      onClick={() => handleMainItemClick(item)}
                      cursor="pointer"
                      direction="column"
                      align={isCollapsed || isMobile ? "center" : "start"}
                      gap={2}
                      px={2}
                      py={2}
                      bg={isActive ? "teal.solid" : "transparent"}
                      borderRadius="md"
                      _hover={{ bg: "teal.solid" }}
                      transition="0.2s ease"
                    >
                      {item.icon}
                      {!isCollapsed && !isMobile && <Text>{item.label}</Text>}
                    </Flex>
                  )}
                </NavLink>
              </List.Item>
            ))}
          </List.Root>
        </Box>

        {/* TOGGLE BUTTON AT BOTTOM */}
        {!isMobile && (
          <Button
            aria-label="Toggle sidebar"
            size="sm"
            mb={4}
            onClick={() => setIsCollapsed(!isCollapsed)}
            bg="teal.emphasized"
            _hover={{ bg: "teal.solid" }}
            color="white"
          >
            {isCollapsed ? (
              <FaArrowRight />
            ) : (
              <>
                <FaArrowLeft />
                <Text textStyle="xs">Collapse</Text>
              </>
            )}
          </Button>
        )}
      </Flex>

      {/* SECONDARY SIDEBAR */}
      {activeParent && activeItem?.children && (
        <Flex
          gridArea="sidebarSecondary"
          bg="white"
          color="black"
          direction="column"
          p="4"
          w="100%"
          borderLeft="1px solid rgba(255,255,255,0.1)"
        >
          {/* HEADER */}
          <Text fontSize="xl" fontWeight="bold" mb="4">
            {activeParent}
          </Text>

          {/* SUB NAV ITEMS */}
          <List.Root spaceY={2} listStyleType="none">
            {activeItem.children.map((child) => (
              <List.Item key={child.to}>
                <NavLink to={child.to} style={{ textDecoration: "none" }}>
                  {({ isActive }) => (
                    <Flex
                      px={3}
                      py={2}
                      borderRadius="md"
                      bg={isActive ? "teal.fg" : "transparent"}
                      _hover={{ bg: "teal.solid" }}
                    >
                      {child.label}
                    </Flex>
                  )}
                </NavLink>
              </List.Item>
            ))}
          </List.Root>
        </Flex>
      )}
    </>
  );
};

export default Sidebar;
