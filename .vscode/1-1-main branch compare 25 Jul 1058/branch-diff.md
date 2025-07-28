# Changes on Branch: 1-1-main-layout

## .gitignore

### Diff

```diff
diff --git a/.gitignore b/.gitignore
index 5ef6a52..8fe4ede 100644
--- a/.gitignore
+++ b/.gitignore
@@ -39,3 +39,5 @@ yarn-error.log*
 # typescript
 *.tsbuildinfo
 next-env.d.ts
+
+cline_context
\ No newline at end of file

```

## documentatation/cline_documents/contentful_integration_todo.md

### Deleted File

This file was deleted and no longer exists in the current branch.

## documentatation/cline_documents/pull_request_summary.md

### Deleted File

This file was deleted and no longer exists in the current branch.

## src/components/layout/InfoBar.tsx

### Diff

```diff
diff --git a/src/components/layout/InfoBar.tsx b/src/components/layout/InfoBar.tsx
index 41bf86d..ef894ff 100644
--- a/src/components/layout/InfoBar.tsx
+++ b/src/components/layout/InfoBar.tsx
@@ -1,29 +1,16 @@
 "use client"
 
 import React, { useState, useEffect } from "react"
-import { Box, Avatar, Typography, Divider, LinearProgress, List, ListItem, Button, CircularProgress } from "@mui/material"
+import { Box, Avatar, Divider, LinearProgress, List, ListItem, CircularProgress } from "@mui/material"
 import { styled } from "@mui/material/styles"
 import { colors } from "../../styles/theme"
 import { personalInfo, socialLinks, developerSkills, hardSkills, knowledgeList } from "../../content"
 import { getPersonalInfo, extractPersonalInfo } from "../../lib/contentful-api"
+import Text from "../shared/Text"
+import Button from "../shared/Button"
 
 const InfoBar = () => {
-  const [contentfulData, setContentfulData] = useState<{
-    firstName: string
-    lastName: string
-    name: string
-    title: string
-    subtitle: string
-    residence: string
-    city: string
-    age: number
-    avatar: string
-    bannerImage: string
-    typingTexts: string[]
-    bannerTitle: string
-    bannerSubtitle: string
-    cvDownloadUrl: string
-  } | null>(null)
+  const [contentfulData, setContentfulData] = useState<ReturnType<typeof extractPersonalInfo> | null>(null)
 
   useEffect(() => {
     async function fetchContentfulData() {
@@ -40,7 +27,8 @@ const InfoBar = () => {
     fetchContentfulData()
   }, [])
 
-  const displayData = contentfulData || personalInfo
+  // For now, use static data for display but keep contentful request running
+  const displayData = personalInfo
   return (
     <InfoBarContainer>
       <ProfileSection>
@@ -48,12 +36,12 @@ const InfoBar = () => {
           <StyledAvatar src={displayData.avatar} />
           <AvailableLamp />
         </Box>
-        <Typography variant="h5" color="textPrimary" gutterBottom sx={{ mb: 1, fontSize: "14px", fontWeight: 600 }}>
-          {displayData.name}
-        </Typography>
-        <Typography variant="body2" color="textSecondary" sx={{ fontSize: "11px" }}>
-          {displayData.title} <br />
-        </Typography>
+        <Text.HeadingSmall color="primary" align="center" sx={{ mb: 1 }}>
+          {displayData.name || "Ben McLoughlin"}
+        </Text.HeadingSmall>
+        <Text.LabelSubtle color="secondary" align="center">
+          {displayData.title || "Full Stack Developer"} <br />
+        </Text.LabelSubtle>
       </ProfileSection>
 
       <ScrollContent>
@@ -61,28 +49,16 @@ const InfoBar = () => {
         <Box sx={{ p: "15px 15px" }}>
           <List sx={{ p: 0 }}>
             <ListItem sx={{ p: 0, mb: 0.5, justifyContent: "space-between" }}>
-              <Typography variant="h6" sx={{ fontSize: "12px", fontWeight: 600 }}>
-                Residence:
-              </Typography>
-              <Typography variant="body2" color="textSecondary" sx={{ fontSize: "12px" }}>
-                {displayData.residence}
-              </Typography>
+              <Text.LabelBold>Residence:</Text.LabelBold>
+              <Text.BodySmall color="primary">{displayData.residence || "Canada"}</Text.BodySmall>
             </ListItem>
             <ListItem sx={{ p: 0, mb: 0.5, justifyContent: "space-between" }}>
-              <Typography variant="h6" sx={{ fontSize: "12px", fontWeight: 600 }}>
-                City:
-              </Typography>
-              <Typography variant="body2" color="textSecondary" sx={{ fontSize: "12px" }}>
-                {displayData.city}
-              </Typography>
+              <Text.LabelBold>City:</Text.LabelBold>
+              <Text.BodySmall color="primary">{displayData.city || "Kelowna"}</Text.BodySmall>
             </ListItem>
             <ListItem sx={{ p: 0, mb: 0.5, justifyContent: "space-between" }}>
-              <Typography variant="h6" sx={{ fontSize: "12px", fontWeight: 600 }}>
-                Age:
-              </Typography>
-              <Typography variant="body2" color="textSecondary" sx={{ fontSize: "12px" }}>
-                {displayData.age}
-              </Typography>
+              <Text.LabelBold>Age:</Text.LabelBold>
+              <Text.BodySmall color="primary">{displayData.age || 26}</Text.BodySmall>
             </ListItem>
           </List>
         </Box>
@@ -97,8 +73,8 @@ const InfoBar = () => {
                 <CircularProgress
                   variant="determinate"
                   value={skill.value}
-                  size={60}
-                  thickness={4}
+                  size={45}
+                  thickness={3}
                   sx={{
                     color: colors.primary,
                     "& .MuiCircularProgress-circle": {
@@ -109,8 +85,8 @@ const InfoBar = () => {
                 <CircularProgress
                   variant="determinate"
                   value={100}
-                  size={60}
-                  thickness={4}
+                  size={45}
+                  thickness={3}
                   sx={{
                     color: colors.contentBackground,
                     position: "absolute",
@@ -119,9 +95,7 @@ const InfoBar = () => {
                 />
                 <CircularProgressText>{skill.value}</CircularProgressText>
               </CircularProgressContainer>
-              <Typography variant="h6" sx={{ fontSize: "12px", fontWeight: 400 }}>
-                {skill.name}
-              </Typography>
+              <Text.BodySmall>{skill.name}</Text.BodySmall>
             </LanguageSkillItem>
           ))}
         </DeveloperSkillsContainer>
@@ -133,9 +107,8 @@ const InfoBar = () => {
           {hardSkills.map((skill) => (
             <Box key={skill.name} sx={{ mb: 2 }}>
               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
-                <Typography variant="h6" sx={{ fontSize: "12px", fontWeight: 400 }}>
-                  {skill.name}
-                </Typography>
+                <Text.BodySmall>{skill.name}</Text.BodySmall>
+                <Text.Percentage>{skill.value} %</Text.Percentage>
               </Box>
               <SkillBar variant="determinate" value={skill.value} />
             </Box>
@@ -155,22 +128,9 @@ const InfoBar = () => {
 
         {/* Download CV */}
         <Box sx={{ p: "15px 15px", textAlign: "center" }}>
-          <Button
-            variant="contained"
-            color="primary"
-            href={displayData.cvDownloadUrl}
-            download
-            sx={{
-              textTransform: "uppercase",
-              letterSpacing: "1.5px",
-              fontSize: "10px",
-              fontWeight: 600,
-              height: 40,
-              px: 3,
-            }}
-          >
+          <Button.Download href={displayData.cvDownloadUrl} download>
             Download CV
-          </Button>
+          </Button.Download>
         </Box>
       </ScrollContent>
 
@@ -209,13 +169,14 @@ const InfoBarContainer = styled(Box)(() => ({
   width: 290,
   minWidth: 290,
   backgroundColor: colors.sidebarBackground,
-  height: "100vh",
+  height: "calc(100vh - 30px)",
   position: "fixed",
-  left: 0,
-  top: 0,
+  left: 15,
+  top: 15,
   zIndex: 999,
   boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
   transition: "0.55s ease-in-out",
+  borderRadius: "8px",
 }))
 
 const ProfileSection = styled(Box)(({ theme }) => ({
@@ -293,20 +254,25 @@ const CircularProgressContainer = styled(Box)({
   position: "relative",
   display: "inline-flex",
   width: "70%",
+  paddingLeft: "10%",
   margin: "0 auto 15px",
 })
 
-const CircularProgressText = styled(Typography)({
+const CircularProgressText = styled(Text.Percentage)({
   position: "absolute",
   top: "50%",
-  left: "50%",
+  left: "52%",
   transform: "translate(-50%, -50%)",
-  fontSize: "11px",
+  fontSize: "10px",
   color: colors.secondaryText,
+  fontWeight: 500,
+  display: "flex",
+  alignItems: "center",
+  justifyContent: "center",
   "&::after": {
     content: "'%'",
-    position: "absolute",
-    right: -7,
+    fontSize: "8px",
+    marginLeft: "1px",
   },
 })
 

```

## src/components/layout/Layout.tsx

### Diff

```diff
diff --git a/src/components/layout/Layout.tsx b/src/components/layout/Layout.tsx
index ef4ac45..ae77773 100644
--- a/src/components/layout/Layout.tsx
+++ b/src/components/layout/Layout.tsx
@@ -15,28 +15,12 @@ interface LayoutProps {
 const Layout: React.FC<LayoutProps> = ({ children }) => {
   const [isLoading, setIsLoading] = useState(true)
   const [isMounted, setIsMounted] = useState(false)
-  const [contentfulData, setContentfulData] = useState<{
-    firstName: string
-    lastName: string
-    name: string
-    title: string
-    subtitle: string
-    residence: string
-    city: string
-    age: number
-    avatar: string
-    bannerImage: string
-    typingTexts: string[]
-    bannerTitle: string
-    bannerSubtitle: string
-    cvDownloadUrl: string
-  } | null>(null)
+  const [contentfulData, setContentfulData] = useState<ReturnType<typeof extractPersonalInfo> | null>(null)
 
   const handleLoadingComplete = () => {
     setIsLoading(false)
   }
 
-  // Handle client-side mounting to prevent hydration issues
   useEffect(() => {
     setIsMounted(true)
   }, [])
@@ -56,31 +40,131 @@ const Layout: React.FC<LayoutProps> = ({ children }) => {
     fetchContentfulData()
   }, [])
 
-  // Show loading screen only on client side and only on the home page
   if (!isMounted) {
     return null
   }
 
   if (isLoading && typeof window !== "undefined" && window.location.pathname === "/") {
-    return <LoadingScreen onComplete={handleLoadingComplete} duration={2000} name={contentfulData?.name || "Ben McLoughlin"} />
+    return <LoadingScreen onComplete={handleLoadingComplete} duration={2000} name="Ben McLoughlin" />
   }
 
   return (
-    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: colors.appBackground }}>
-      <InfoBar />
+    <Box
+      sx={{
+        padding: "15px",
+        backgroundColor: colors.appBackground,
+        width: "100vw",
+        height: "100vh",
+        position: "relative",
+        overflow: "hidden",
+      }}
+    >
       <Box
-        component="main"
         sx={{
-          flexGrow: 1,
-          marginLeft: "290px",
-          minWidth: 80,
-          overflowX: "hidden",
-          bgcolor: colors.contentBackground,
+          maxWidth: "1440px",
+          marginLeft: "auto",
+          marginRight: "auto",
+          backgroundColor: colors.contentBackground,
+          width: "100%",
+          height: "100%",
+          position: "relative",
+          overflow: "hidden",
+          boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
         }}
       >
-        {children}
+        <Box
+          sx={{
+            position: "relative",
+            display: "flex",
+            flexWrap: "nowrap",
+            height: "100%",
+          }}
+        >
+          <InfoBar />
+
+          <Box
+            component="main"
+            sx={{
+              position: "relative",
+              overflow: "hidden",
+              width: "100%",
+              height: "calc(100vh - 30px)",
+              paddingLeft: "320px", // 290px InfoBar width + 15px margin + 15px spacing
+              paddingRight: "80px",
+              transition: "0.55s ease-in-out",
+              "@media (max-width: 920px)": {
+                paddingLeft: 0,
+                paddingRight: 0,
+                paddingTop: "70px",
+                height: "100vh",
+              },
+            }}
+          >
+            <Box
+              sx={{
+                background: "rgba(30, 30, 40, 0.88)",
+                position: "absolute",
+                zIndex: 9,
+                left: 0,
+                width: "100%",
+                height: "100%",
+                pointerEvents: "none",
+                opacity: 0,
+                transition: "0.55s ease-in-out",
+              }}
+            />
+
+            <Box
+              sx={{
+                overflow: "hidden",
+                position: "absolute",
+                width: "100%",
+                top: 0,
+                backgroundPosition: "center",
+                height: "400px",
+                backgroundSize: "cover",
+                backgroundImage: "url(/images/bg.jpg)",
+              }}
+            >
+              <Box
+                sx={{
+                  position: "relative",
+                  height: "100%",
+                  width: "100%",
+                  background:
+                    "linear-gradient(180deg, rgba(30, 30, 40, 0.93) 0%, rgba(30, 30, 40, 0.96) 70%, rgba(30, 30, 40, 0.99) 80%, #1e1e28 100%)",
+                }}
+              />
+            </Box>
+
+            <Box
+              sx={{
+                position: "relative",
+                zIndex: 1,
+                height: "100%",
+                overflow: "auto",
+                "&::-webkit-scrollbar": {
+                  width: "4px",
+                },
+                "&::-webkit-scrollbar-track": {
+                  background: "rgba(30, 30, 40, 0.5)",
+                },
+                "&::-webkit-scrollbar-thumb": {
+                  background: colors.primary,
+                  borderRadius: "2px",
+                },
+                "&::-webkit-scrollbar-thumb:hover": {
+                  background: colors.primary,
+                },
+              }}
+            >
+              {children}
+            </Box>
+          </Box>
+
+          <MenuBar />
+        </Box>
       </Box>
-      <MenuBar />
     </Box>
   )
 }

```

## src/components/shared/Button.tsx

### New File

```plaintext
"use client"

import React from "react"
import { Button as MuiButton, ButtonProps as MuiButtonProps } from "@mui/material"
import { colors } from "../../styles/theme"

/*
===================================================================================================
BASE INTERFACE AND COMPONENT
===================================================================================================
*/
interface ButtonProps extends Omit<MuiButtonProps, "variant" | "color"> {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline" | "ghost" | "download"
  size?: "small" | "medium" | "large"
  fullWidth?: boolean
  disabled?: boolean
  href?: string
  download?: boolean | string
}

const Button: React.FC<ButtonProps> = ({ children, variant = "primary", size = "medium", sx, ...props }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return {
          backgroundColor: colors.primary,
          color: colors.primaryText,
          "&:hover": {
            backgroundColor: colors.primary,
            opacity: 0.9,
          },
        }
      case "secondary":
        return {
          backgroundColor: colors.secondaryText,
          color: colors.contentBackground,
          "&:hover": {
            backgroundColor: colors.secondaryText,
            opacity: 0.9,
          },
        }
      case "outline":
        return {
          backgroundColor: "transparent",
          color: colors.primary,
          border: `1px solid ${colors.primary}`,
          "&:hover": {
            backgroundColor: colors.primary,
            color: colors.primaryText,
          },
        }
      case "ghost":
        return {
          backgroundColor: "transparent",
          color: colors.secondaryText,
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            color: colors.primaryText,
          },
        }
      case "download":
        return {
          backgroundColor: colors.primary,
          color: colors.primaryText,
          textTransform: "uppercase" as const,
          letterSpacing: "1.5px",
          fontSize: "10px",
          fontWeight: 600,
          height: 40,
          px: 3,
          "&:hover": {
            backgroundColor: colors.primary,
            opacity: 0.9,
          },
        }
      default:
        return {}
    }
  }

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return {
          height: 32,
          px: 2,
          fontSize: "0.75rem",
        }
      case "medium":
        return {
          height: 40,
          px: 3,
          fontSize: "0.875rem",
        }
      case "large":
        return {
          height: 48,
          px: 4,
          fontSize: "1rem",
        }
      default:
        return {}
    }
  }

  return (
    <MuiButton
      variant="contained"
      sx={{
        borderRadius: "4px",
        textTransform: "none" as const,
        fontWeight: 500,
        transition: "all 0.2s ease-in-out",
        boxShadow: "none",
        "&:hover": {
          boxShadow: "none",
        },
        ...getVariantStyles(),
        ...(variant !== "download" ? getSizeStyles() : {}),
        ...sx,
      }}
      {...props}
    >
      {children}
    </MuiButton>
  )
}

/*
===================================================================================================
BUTTON VARIANTS
===================================================================================================
*/
const Primary: React.FC<ButtonProps> = (props) => <Button variant="primary" {...props} />

const Secondary: React.FC<ButtonProps> = (props) => <Button variant="secondary" {...props} />

const Outline: React.FC<ButtonProps> = (props) => <Button variant="outline" {...props} />

const Ghost: React.FC<ButtonProps> = (props) => <Button variant="ghost" {...props} />

const Download: React.FC<ButtonProps> = (props) => <Button variant="download" {...props} />

/*
===================================================================================================
MAIN BUTTON COMPONENT WITH COMPOUND PATTERN
===================================================================================================
*/
const ButtonComponent = {
  Primary,
  Secondary,
  Outline,
  Ghost,
  Download,
}

export default ButtonComponent
export type { ButtonProps }

```

## src/components/shared/LoadingScreen.tsx

### New File

```plaintext
"use client"

import React, { useState, useEffect } from "react"
import { Box, LinearProgress } from "@mui/material"
import { styled } from "@mui/material/styles"
import { motion, AnimatePresence } from "framer-motion"
import { colors } from "../../styles/theme"
import Text from "./Text"

interface LoadingScreenProps {
  onComplete: () => void
  duration?: number
  name?: string
}

export default function LoadingScreen({ onComplete, duration = 2000, name = "Ben McLoughlin" }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prevProgress) => {
        const increment = 100 / (duration / 50)
        const newProgress = prevProgress + increment

        if (newProgress >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsVisible(false)
            setTimeout(onComplete, 500)
          }, 200)
          return 100
        }

        return newProgress
      })
    }, 50)

    return () => clearInterval(interval)
  }, [duration, onComplete])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
          <LoadingContainer>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <LoadingText>{name}</LoadingText>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ width: "300px" }}
            >
              <StyledLinearProgress variant="determinate" value={progress} />
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }}>
              <PercentageText>{Math.round(progress)} %</PercentageText>
            </motion.div>
          </LoadingContainer>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const LoadingContainer = styled(Box)({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: colors.sidebarBackground,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
})

const StyledLinearProgress = styled(LinearProgress)({
  width: "300px",
  height: "4px",
  borderRadius: "2px",
  backgroundColor: colors.mutedText,
  "& .MuiLinearProgress-bar": {
    backgroundColor: colors.primary,
    borderRadius: "2px",
  },
})

const LoadingText = styled(Text.DisplayMedium)({
  color: colors.primaryText,
  marginBottom: "40px",
  letterSpacing: "2px",
})

const PercentageText = styled(Text.Percentage)({
  marginTop: "20px",
})

```

## src/components/shared/Text.tsx

### New File

```plaintext
"use client"

import React from "react"
import { Typography, TypographyProps } from "@mui/material"
import { colors } from "../../styles/theme"

/*
===================================================================================================
BASE INTERFACE AND COMPONENT
===================================================================================================
*/
interface BaseTextProps extends Omit<TypographyProps, "color"> {
  children: React.ReactNode
  color?: "primary" | "secondary" | "muted" | "inherit"
  align?: "left" | "center" | "right"
}

const BaseText: React.FC<BaseTextProps> = ({ children, color = "inherit", align = "left", sx, ...props }) => {
  const getColor = () => {
    switch (color) {
      case "primary":
        return colors.primaryText
      case "secondary":
        return colors.secondaryText
      case "muted":
        return colors.mutedText
      default:
        return "inherit"
    }
  }

  return (
    <Typography
      sx={{
        color: getColor(),
        textAlign: align,
        ...sx,
      }}
      {...props}
    >
      {children}
    </Typography>
  )
}

/*
===================================================================================================
DISPLAY COMPONENTS
===================================================================================================
*/
const DisplayHero: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="h1"
    sx={{
      fontSize: { xs: "2rem", md: "2.5rem", lg: "3rem" },
      fontWeight: 700,
      lineHeight: 1.2,
      ...sx,
    }}
    {...props}
  />
)

const DisplayLarge: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="h2"
    sx={{
      fontSize: { xs: "1.75rem", md: "2rem", lg: "2.5rem" },
      fontWeight: 700,
      lineHeight: 1.2,
      ...sx,
    }}
    {...props}
  />
)

const DisplayMedium: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="h3"
    sx={{
      fontSize: { xs: "1.25rem", md: "1.5rem", lg: "2rem" },
      fontWeight: 500,
      lineHeight: 1.3,
      ...sx,
    }}
    {...props}
  />
)

/*
===================================================================================================
HEADING COMPONENTS
===================================================================================================
*/
const HeadingSection: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="h4"
    sx={{
      fontSize: { xs: "1.125rem", md: "1.25rem", lg: "1.5rem" },
      fontWeight: 600,
      lineHeight: 1.3,
      ...sx,
    }}
    {...props}
  />
)

const HeadingCard: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="h5"
    sx={{
      fontSize: { xs: "1rem", md: "1.125rem", lg: "1.25rem" },
      fontWeight: 600,
      lineHeight: 1.4,
      ...sx,
    }}
    {...props}
  />
)

const HeadingSmall: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="h6"
    sx={{
      fontSize: { xs: "0.875rem", md: "1rem" },
      fontWeight: 600,
      lineHeight: 1.4,
      ...sx,
    }}
    {...props}
  />
)

/*
===================================================================================================
BODY COMPONENTS
===================================================================================================
*/
const BodyLarge: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="body1"
    sx={{
      fontSize: "1rem",
      fontWeight: 400,
      lineHeight: 1.6,
      ...sx,
    }}
    {...props}
  />
)

const BodyMedium: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="body2"
    sx={{
      fontSize: "0.875rem",
      fontWeight: 400,
      lineHeight: 1.5,
      ...sx,
    }}
    {...props}
  />
)

const BodySmall: React.FC<BaseTextProps> = ({ sx, color = "secondary", ...props }) => (
  <BaseText
    variant="body2"
    color={color}
    sx={{
      fontSize: "0.75rem",
      fontWeight: 400,
      lineHeight: 1.5,
      ...sx,
    }}
    {...props}
  />
)

/*
===================================================================================================
LABEL COMPONENTS
===================================================================================================
*/
const LabelBold: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="body2"
    sx={{
      fontSize: "0.75rem",
      fontWeight: 600,
      lineHeight: 1.4,
      ...sx,
    }}
    {...props}
  />
)

const LabelRegular: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="body2"
    sx={{
      fontSize: "0.75rem",
      fontWeight: 400,
      lineHeight: 1.4,
      ...sx,
    }}
    {...props}
  />
)

const LabelSubtle: React.FC<BaseTextProps> = ({ sx, color = "secondary", ...props }) => (
  <BaseText
    variant="body2"
    color={color}
    sx={{
      fontSize: "0.75rem",
      fontWeight: 400,
      lineHeight: 1.4,
      ...sx,
    }}
    {...props}
  />
)

/*
===================================================================================================
SPECIALIZED COMPONENTS
===================================================================================================
*/
const Code: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="body1"
    sx={{
      fontFamily: 'Monaco, "Lucida Console", monospace',
      fontSize: "0.875rem",
      fontWeight: 400,
      backgroundColor: "rgba(255, 255, 255, 0.05)",
      padding: "0.25rem 0.5rem",
      borderRadius: "4px",
      ...sx,
    }}
    {...props}
  />
)

const Percentage: React.FC<BaseTextProps> = ({ sx, color = "secondary", ...props }) => (
  <BaseText
    variant="body2"
    color={color}
    sx={{
      fontSize: "0.625rem",
      fontWeight: 500,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      ...sx,
    }}
    {...props}
  />
)

const Counter: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="h2"
    sx={{
      fontSize: { xs: "1.5rem", md: "2rem", lg: "2.5rem" },
      fontWeight: 700,
      lineHeight: 1,
      ...sx,
    }}
    {...props}
  />
)

const Price: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="h3"
    sx={{
      fontSize: { xs: "1.25rem", md: "1.5rem", lg: "2rem" },
      fontWeight: 700,
      lineHeight: 1.2,
      ...sx,
    }}
    {...props}
  />
)

const Button: React.FC<BaseTextProps> = ({ sx, ...props }) => (
  <BaseText
    variant="button"
    sx={{
      fontSize: "0.75rem",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "1px",
      lineHeight: 1.4,
      ...sx,
    }}
    {...props}
  />
)

const Footer: React.FC<BaseTextProps> = ({ sx, color = "muted", ...props }) => (
  <BaseText
    variant="caption"
    color={color}
    sx={{
      fontSize: "0.75rem",
      fontWeight: 400,
      lineHeight: 1.4,
      ...sx,
    }}
    {...props}
  />
)

const Link: React.FC<BaseTextProps & { href?: string }> = ({ sx, color = "primary", ...props }) => (
  <BaseText
    component="a"
    color={color}
    sx={{
      fontSize: "0.875rem",
      fontWeight: 400,
      textDecoration: "none",
      cursor: "pointer",
      transition: "all 0.2s ease-in-out",
      "&:hover": {
        textDecoration: "underline",
        opacity: 0.8,
      },
      ...sx,
    }}
    {...props}
  />
)

/*
===================================================================================================
MAIN TEXT COMPONENT WITH COMPOUND PATTERN
===================================================================================================
*/
const Text = {
  // Display
  DisplayHero,
  DisplayLarge,
  DisplayMedium,

  // Headings
  HeadingSection,
  HeadingCard,
  HeadingSmall,

  // Body
  BodyLarge,
  BodyMedium,
  BodySmall,

  // Labels
  LabelBold,
  LabelRegular,
  LabelSubtle,

  // Specialized
  Code,
  Percentage,
  Counter,
  Price,
  Button,
  Footer,
  Link,
}

export default Text
export type { BaseTextProps }

```

