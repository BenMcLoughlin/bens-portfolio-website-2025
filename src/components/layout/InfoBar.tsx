"use client"

import React, { useState, useEffect } from "react"
import { Box, Avatar, Typography, Divider, LinearProgress, List, ListItem, Button, CircularProgress } from "@mui/material"
import { styled } from "@mui/material/styles"
import { colors } from "../../styles/theme"
import { personalInfo, socialLinks, developerSkills, hardSkills, knowledgeList } from "../../content"
import { getPersonalInfo, extractPersonalInfo } from "../../lib/contentful-api"

const InfoBar = () => {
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

  const displayData = contentfulData || personalInfo
  return (
    <InfoBarContainer>
      <ProfileSection>
        <Box sx={{ position: "relative", display: "inline-block" }}>
          <StyledAvatar src={displayData.avatar} />
          <AvailableLamp />
        </Box>
        <Typography variant="h5" color="textPrimary" gutterBottom sx={{ mb: 1, fontSize: "14px", fontWeight: 600 }}>
          {displayData.name}
        </Typography>
        <Typography variant="body2" color="textSecondary" sx={{ fontSize: "11px" }}>
          {displayData.title} <br />
        </Typography>
      </ProfileSection>

      <ScrollContent>
        {/* Personal Info */}
        <Box sx={{ p: "15px 15px" }}>
          <List sx={{ p: 0 }}>
            <ListItem sx={{ p: 0, mb: 0.5, justifyContent: "space-between" }}>
              <Typography variant="h6" sx={{ fontSize: "12px", fontWeight: 600 }}>
                Residence:
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ fontSize: "12px" }}>
                {displayData.residence}
              </Typography>
            </ListItem>
            <ListItem sx={{ p: 0, mb: 0.5, justifyContent: "space-between" }}>
              <Typography variant="h6" sx={{ fontSize: "12px", fontWeight: 600 }}>
                City:
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ fontSize: "12px" }}>
                {displayData.city}
              </Typography>
            </ListItem>
            <ListItem sx={{ p: 0, mb: 0.5, justifyContent: "space-between" }}>
              <Typography variant="h6" sx={{ fontSize: "12px", fontWeight: 600 }}>
                Age:
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ fontSize: "12px" }}>
                {displayData.age}
              </Typography>
            </ListItem>
          </List>
        </Box>

        <Divider sx={{ bgcolor: colors.mutedText, opacity: 0.3 }} />

        {/* Language Skills */}
        <DeveloperSkillsContainer>
          {developerSkills.map((skill) => (
            <LanguageSkillItem key={skill.name}>
              <CircularProgressContainer>
                <CircularProgress
                  variant="determinate"
                  value={skill.value}
                  size={60}
                  thickness={4}
                  sx={{
                    color: colors.primary,
                    "& .MuiCircularProgress-circle": {
                      strokeLinecap: "round",
                    },
                  }}
                />
                <CircularProgress
                  variant="determinate"
                  value={100}
                  size={60}
                  thickness={4}
                  sx={{
                    color: colors.contentBackground,
                    position: "absolute",
                    zIndex: -1,
                  }}
                />
                <CircularProgressText>{skill.value}</CircularProgressText>
              </CircularProgressContainer>
              <Typography variant="h6" sx={{ fontSize: "12px", fontWeight: 400 }}>
                {skill.name}
              </Typography>
            </LanguageSkillItem>
          ))}
        </DeveloperSkillsContainer>

        <Divider sx={{ bgcolor: colors.mutedText, opacity: 0.3 }} />

        {/* Hard Skills */}
        <Box sx={{ p: "30px 15px" }}>
          {hardSkills.map((skill) => (
            <Box key={skill.name} sx={{ mb: 2 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                <Typography variant="h6" sx={{ fontSize: "12px", fontWeight: 400 }}>
                  {skill.name}
                </Typography>
              </Box>
              <SkillBar variant="determinate" value={skill.value} />
            </Box>
          ))}
        </Box>

        <Divider sx={{ bgcolor: colors.mutedText, opacity: 0.3 }} />

        {/* Knowledge List */}
        <KnowledgeList>
          {knowledgeList.map((item, index) => (
            <ListItem key={index}>{item}</ListItem>
          ))}
        </KnowledgeList>

        <Divider sx={{ bgcolor: colors.mutedText, opacity: 0.3 }} />

        {/* Download CV */}
        <Box sx={{ p: "15px 15px", textAlign: "center" }}>
          <Button
            variant="contained"
            color="primary"
            href={displayData.cvDownloadUrl}
            download
            sx={{
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              fontSize: "10px",
              fontWeight: 600,
              height: 40,
              px: 3,
            }}
          >
            Download CV
          </Button>
        </Box>
      </ScrollContent>

      {/* Social Links */}
      <SocialLinks>
        {socialLinks.map((link) => (
          <Box
            key={link.id}
            component="a"
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: colors.secondaryText,
              transition: "0.2s ease-in-out",
              fontSize: "14px",
              "&:hover": {
                textShadow: "0 0 3px rgba(250, 250, 252, 0.4)",
                color: colors.primaryText,
              },
            }}
          >
            ○
          </Box>
        ))}
      </SocialLinks>
    </InfoBarContainer>
  )
}

export default InfoBar

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const InfoBarContainer = styled(Box)(() => ({
  width: 290,
  minWidth: 290,
  backgroundColor: colors.sidebarBackground,
  height: "100vh",
  position: "fixed",
  left: 0,
  top: 0,
  zIndex: 999,
  boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
  transition: "0.55s ease-in-out",
}))

const ProfileSection = styled(Box)(({ theme }) => ({
  padding: 30,
  textAlign: "center",
  background: theme.gradients.header,
  height: 235,
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  zIndex: 99999,
  boxShadow: "0 1px 4px 0 rgba(15, 15, 20, 0.1)",
}))

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  width: 90,
  height: 90,
  margin: "0 auto",
  marginBottom: theme.spacing(2),
  boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
  position: "relative",
}))

const AvailableLamp = styled(Box)({
  position: "absolute",
  bottom: 3,
  right: 5,
  height: 15,
  width: 15,
  background: colors.primary,
  borderRadius: "50%",
  zIndex: 2,
  "&::before": {
    content: '""',
    position: "absolute",
    bottom: -4,
    right: -4,
    background: colors.primaryText,
    height: 23,
    width: 23,
    borderRadius: "50%",
    animation: "puls 1s infinite",
  },
  "@keyframes puls": {
    "0%": {
      transform: "scale(0.6)",
      opacity: 1,
    },
    "100%": {
      transform: "scale(1)",
      opacity: 0,
    },
  },
})

const ScrollContent = styled(Box)({
  paddingTop: 240,
  paddingBottom: 50,
  height: "100%",
  overflowY: "auto",
  padding: "240px 0 50px",
})

const SkillBar = styled(LinearProgress)(({ theme }) => ({
  height: 4,
  borderRadius: 2,
  backgroundColor: colors.contentBackground,
  "& .MuiLinearProgress-bar": {
    backgroundColor: theme.palette.primary.main,
  },
}))

const CircularProgressContainer = styled(Box)({
  position: "relative",
  display: "inline-flex",
  width: "70%",
  margin: "0 auto 15px",
})

const CircularProgressText = styled(Typography)({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  fontSize: "11px",
  color: colors.secondaryText,
  "&::after": {
    content: "'%'",
    position: "absolute",
    right: -7,
  },
})

const DeveloperSkillsContainer = styled(Box)({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  padding: "30px 15px",
})

const LanguageSkillItem = styled(Box)({
  width: "33.33333%",
  textAlign: "center",
  marginBottom: 15,
})

const KnowledgeList = styled(List)({
  paddingLeft: 0,
  padding: "15px 0",
  "& .MuiListItem-root": {
    listStyleType: "none",
    marginBottom: 5,
    color: colors.secondaryText,
    padding: "0 15px",
    fontSize: "12px",
    "&::before": {
      content: '"✓"',
      marginRight: 10,
      fontSize: 9,
      color: colors.primary,
    },
  },
})

const SocialLinks = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 35px",
  height: 50,
  background: theme.gradients.header,
  position: "absolute",
  bottom: 0,
  boxShadow: "0 1px 4px 0 rgba(15, 15, 20, 0.1)",
  left: 0,
  width: "100%",
  zIndex: 999,
}))
