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
  { label: "Insights", icon: <RiBarChart2Fill />, to: "/insights" },
  { label: "Monitor", icon: <MdMonitor />, to: "/monitor" },
  { label: "Filter", icon: <SiAdguard />, to: "/filter" },
  { label: "Product Settings", icon: <IoSettings />, to: "/product-settings" },
  { label: "Global Settings", icon: <MdOutlineTune />, to: "/global-settings" },
  { label: "Account", icon: <FaUser />, to: "/account" },
];

interface Props {
  isCollapsed: boolean;
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  isMobile?: boolean;
}

const Sidebar = ({ isCollapsed, setIsCollapsed, isMobile }: Props) => {
  return (
    <Flex
      gridArea="sidebar"
      bg="teal.muted"
      color="white"
      p="2"
      direction="column"
      justify="space-between" // ← places toggle button at bottom
      transition="width 0.2s ease"
      overflow="hidden"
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
          {navItems.map(({ label, icon, to }) => (
            <List.Item key={to}>
              <NavLink to={to} style={{ textDecoration: "none" }}>
                {({ isActive }) => (
                  <Flex
                    direction="column"
                    align={isCollapsed || isMobile ? "center" : "start"}
                    gap={2}
                    px={2}
                    py={2}
                    borderRadius="md"
                    bg={isActive ? "teal.emphasized" : "transparent"}
                    _hover={{ bg: "teal.solid" }}
                    transition="0.2s ease"
                    color="white"
                  >
                    {icon}
                    {!isCollapsed && !isMobile && <Text>{label}</Text>}
                  </Flex>
                )}
              </NavLink>
            </List.Item>
          ))}
        </List.Root>
      </Box>

      {/* TOGGLE BUTTON AT BOTTOM (desktop only) */}
      {!isMobile && (
        <Button
          aria-label="Toggle sidebar"
          size="sm"
          mb={4}
          onClick={() => setIsCollapsed(!isCollapsed)}
          bg="teal.emphasized" // ← Matches sidebar, darker for contrast
          _hover={{ bg: "teal.solid" }} // ← Strong hover contrast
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
  );
};

export default Sidebar;
