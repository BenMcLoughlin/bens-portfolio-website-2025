"use client"

import React from "react"
import { Box } from "@mui/material"
import InfoBar from "./InfoBar"
import MenuBar from "./MenuBar"
import { colors } from "../../styles/theme"

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: colors.appBackground }}>
      <InfoBar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          marginLeft: "290px",
          minWidth: 80,
          overflowX: "hidden",
          bgcolor: colors.contentBackground,
        }}
      >
        {children}
      </Box>
      <MenuBar />
    </Box>
  )
}

export default Layout
