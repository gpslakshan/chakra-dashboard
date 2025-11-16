import Sidebar from "@/components/layout/Sidebar";
import { Box, Grid, useBreakpointValue } from "@chakra-ui/react";
import { useState } from "react";
import { Outlet } from "react-router";

const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const isMobile = useBreakpointValue({ base: true, lg: false });
  const sidebarWidth = isMobile ? "60px" : isCollapsed ? "60px" : "120px";

  return (
    <Grid
      templateAreas={{
        base: `"sidebar main"`,
        md: `"sidebar main"`,
      }}
      gridTemplateColumns={`${sidebarWidth} 1fr`}
      h="100vh"
      bg="gray.50"
    >
      {/* SIDEBAR */}
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobile={isMobile}
      />

      {/* MAIN CONTENT */}
      <Box gridArea="main" p="6" overflowY="auto">
        <Outlet />
      </Box>
    </Grid>
  );
};

export default DashboardLayout;
