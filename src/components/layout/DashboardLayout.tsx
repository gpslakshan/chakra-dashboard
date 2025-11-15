import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  Grid,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";
import { Outlet } from "react-router";

const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false); // Sidebar toggle state for larger devices
  const isMobile = useBreakpointValue({ base: true, lg: false }); // Determine if device is mobile

  // Sidebar width logic:
  // - On mobile: always collapsed (60px)
  // - On desktop: collapsible (240px or 60px)
  const sidebarWidth = isMobile ? "60px" : isCollapsed ? "60px" : "120px";

  return (
    <Grid
      templateAreas={{
        base: `"sidebar main"`, // simple horizontal layout (mobile)
        md: `"sidebar main"`, // same areas, but desktop sizes differ
      }}
      gridTemplateColumns={`${sidebarWidth} 1fr`}
      h="100vh"
      bg="gray.50"
    >
      {/* SIDEBAR */}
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
        {/* SIDEBAR MENU AREA */}
        <Box>
          <Box
            fontWeight="bold"
            mb="4"
            opacity={isMobile || isCollapsed ? 0 : 1}
            transition="opacity 0.2s ease"
          >
            Dashboard
          </Box>

          <Box
            opacity={isMobile || isCollapsed ? 0 : 1}
            transition="opacity 0.2s ease"
          >
            <Box mb="2">Menu Item 1</Box>
            <Box mb="2">Menu Item 2</Box>
            <Box mb="2">Menu Item 3</Box>
          </Box>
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
                <Text textStyle="xs">Collapse</Text>
                <FaArrowLeft />
              </>
            )}
          </Button>
        )}
      </Flex>

      {/* MAIN CONTENT */}
      <Box gridArea="main" p="6" overflowY="auto">
        <Outlet />
      </Box>
    </Grid>
  );
};

export default DashboardLayout;
