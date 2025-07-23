"use client"

import React, { useState, useEffect } from "react"
import { Box } from "@mui/material"
import InfoBar from "./InfoBar"
import MenuBar from "./MenuBar"
import LoadingScreen from "../shared/LoadingScreen"
import { getPersonalInfo, extractPersonalInfo } from "../../lib/contentful-api"
import { colors } from "../../styles/theme"

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true)
  const [isMounted, setIsMounted] = useState(false)
  const [contentfulData, setContentfulData] = useState<{
    firstName: string
    lastName: string
    name: string
    title: string
    subtitle: string
    residence: string
    city: string
    age: number
    avatar: string
    bannerImage: string
    typingTexts: string[]
    bannerTitle: string
    bannerSubtitle: string
    cvDownloadUrl: string
  } | null>(null)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  // Handle client-side mounting to prevent hydration issues
  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    async function fetchContentfulData() {
      try {
        const data = await getPersonalInfo()
        if (data) {
          const extracted = extractPersonalInfo(data)
          setContentfulData(extracted)
        }
      } catch (error) {
        console.error("Error fetching Contentful data:", error)
      }
    }
    fetchContentfulData()
  }, [])

  // Show loading screen only on client side and only on the home page
  if (!isMounted) {
    return null
  }

  if (isLoading && typeof window !== "undefined" && window.location.pathname === "/") {
    return <LoadingScreen onComplete={handleLoadingComplete} duration={2000} name={contentfulData?.name || "Ben McLoughlin"} />
  }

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
