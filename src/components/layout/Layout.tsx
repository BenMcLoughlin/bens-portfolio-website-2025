"use client"

import React, { useState, useEffect } from "react"
import { Box } from "@mui/material"
import { useTheme } from "@mui/material/styles"
import InfoBar from "./InfoBar"
import MenuBar from "./MenuBar"
import LoadingScreen from "../shared/LoadingScreen"
import { getPersonalInfo, extractPersonalInfo } from "../../lib/contentful-api"
import { colors } from "../../styles/theme"
import { Responsive } from "../responsive"

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const theme = useTheme()
  const [isLoading, setIsLoading] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    async function fetchContentfulData() {
      try {
        const data = await getPersonalInfo()
        if (data) {
          extractPersonalInfo(data)
        }
      } catch (error) {
        console.error("Error fetching Contentful data:", error)
      }
    }
    fetchContentfulData()
  }, [])

  if (!isMounted) {
    return null
  }

  if (isLoading && typeof window !== "undefined" && window.location.pathname === "/") {
    return <LoadingScreen onComplete={handleLoadingComplete} duration={1000} name="Ben McLoughlin" />
  }

  return (
    <Box
      sx={{
        padding: "15px",
        backgroundColor: colors.appBackground,
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          maxWidth: "1440px",
          marginLeft: "auto",
          marginRight: "auto",
          backgroundColor: colors.contentBackground,
          width: "100%",
          height: "100%",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "flex",
            flexWrap: "nowrap",
            height: "100%",
          }}
        >
          <Responsive min="lg">
            <InfoBar />
          </Responsive>

          <Box
            component="main"
            sx={{
              position: "relative",
              overflow: "hidden",
              width: "100%",
              height: "calc(100vh - 30px)",
              paddingLeft: "320px", // 290px InfoBar width + 15px margin + 15px spacing
              paddingRight: "80px",
              transition: "0.55s ease-in-out",
              [theme.breakpoints.down("lg")]: {
                paddingLeft: 0,
                paddingRight: 0,
                paddingTop: "70px",
                height: "100vh",
              },
            }}
          >
            <Box
              sx={{
                background: "rgba(30, 30, 40, 0.88)",
                position: "absolute",
                zIndex: 9,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                opacity: 0,
                transition: "0.55s ease-in-out",
              }}
            />

            <Box
              sx={{
                overflow: "hidden",
                position: "absolute",
                width: "100%",
                top: 0,
                backgroundPosition: "center",
                height: "400px",
                backgroundSize: "cover",
                backgroundImage: "url(/images/bg.jpg)",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  height: "100%",
                  width: "100%",
                  background:
                    "linear-gradient(180deg, rgba(30, 30, 40, 0.93) 0%, rgba(30, 30, 40, 0.96) 70%, rgba(30, 30, 40, 0.99) 80%, #1e1e28 100%)",
                }}
              />
            </Box>

            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                height: "100%",
                overflow: "auto",
                "&::-webkit-scrollbar": {
                  width: "4px",
                },
                "&::-webkit-scrollbar-track": {
                  background: "rgba(30, 30, 40, 0.5)",
                },
                "&::-webkit-scrollbar-thumb": {
                  background: colors.primary,
                  borderRadius: "2px",
                },
                "&::-webkit-scrollbar-thumb:hover": {
                  background: colors.primary,
                },
              }}
            >
              {children}
            </Box>
          </Box>

          <MenuBar />
        </Box>
      </Box>
    </Box>
  )
}

export default Layout
