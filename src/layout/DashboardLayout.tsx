import Sidebar from "@/components/layout/Sidebar";
import { Box, Grid, useBreakpointValue } from "@chakra-ui/react";
import { useState } from "react";
import { Outlet } from "react-router";

const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeParent, setActiveParent] = useState<string | null>(null);

  const isMobile = useBreakpointValue({ base: true, lg: false });

  const mainWidth = isMobile ? "60px" : isCollapsed ? "60px" : "120px";
  const secondaryWidth = activeParent ? "240px" : "0px";

  return (
    <Grid
      templateAreas={`"sidebar sidebarSecondary main"`}
      gridTemplateColumns={`${mainWidth} ${secondaryWidth} 1fr`}
      h="100vh"
      bg="white"
    >
      {/* MAIN SIDEBAR */}
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobile={isMobile}
        activeParent={activeParent}
        setActiveParent={setActiveParent}
      />

      {/* MAIN CONTENT */}
      <Box gridArea="main" p="6" overflowY="auto" color="black">
        <Outlet />
      </Box>
    </Grid>
  );
};

export default DashboardLayout;
