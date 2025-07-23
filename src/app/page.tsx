"use client"

import React, { useState, useEffect } from "react"
import { Box, Typography, Button, Container, Card, CardContent, Avatar, Rating } from "@mui/material"
import { styled } from "@mui/material/styles"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import CountUp from "react-countup"
import { personalInfo, stats, services, pricePlans, testimonials } from "../content"
import { getPersonalInfo, extractPersonalInfo } from "../lib/contentful-api"
import { colors } from "../styles/theme"

// ---------------------------STYLED COMPONENTS-------------------------------------------//

const Banner = styled(Box)(({ theme }) => ({
  position: "relative",
  height: "100vh",
  display: "flex",
  alignItems: "center",
  backgroundImage: "url('/images/bg.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: theme.gradients.bannerOverlay,
  },
}))

const BannerPhoto = styled("img")({
  width: 390,
  position: "absolute",
  right: 30,
  bottom: 0,
  "@media (max-width: 1200px)": {
    display: "none",
  },
})

const StyledButton = styled(Button)(() => ({
  height: "45px",
  padding: "0 35px",
  fontSize: "11px",
  textTransform: "uppercase",
  letterSpacing: "1.5px",
  fontWeight: 600,
  backgroundColor: colors.primary,
  color: colors.contentBackground,
  border: "none",
  borderRadius: 0,
  "&:hover": {
    backgroundColor: "#e6ac00",
    transform: "translateY(-2px)",
  },
}))

const StatBox = styled(Box)({
  textAlign: "center",
  padding: "20px",
  minWidth: "120px",
})

const SectionTitle = styled(Typography)({
  fontSize: "17px",
  fontWeight: 600,
  color: colors.primaryText,
  marginBottom: 30,
})

const ServiceCard = styled(Card)(({ theme }) => ({
  background: theme.gradients.card,
  boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
  transition: "all 0.4s ease-in-out",
  marginBottom: 30,
}))

const PriceCard = styled(Card)<{ popular?: boolean }>(({ theme, popular }) => ({
  background: theme.gradients.card,
  boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
  position: "relative",
  marginBottom: 30,
  ...(popular && {
    transform: "scale(1.05)",
    border: `2px solid ${colors.primary}`,
    "&::before": {
      content: '"Popular"',
      position: "absolute",
      top: -10,
      left: "50%",
      transform: "translateX(-50%)",
      backgroundColor: colors.primary,
      color: colors.contentBackground,
      padding: "5px 15px",
      fontSize: "10px",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "1px",
    },
  }),
}))

const TestimonialCard = styled(Card)(({ theme }) => ({
  background: theme.gradients.card,
  boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
  padding: "30px",
  position: "relative",
  marginBottom: 30,
}))

// ---------------------------COMPONENTS-------------------------------------------//

const StatsSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={inView ? "visible" : "hidden"}>
      <Box sx={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 2 }}>
        {stats.map((stat, index) => (
          <motion.div key={index} variants={itemVariants}>
            <StatBox>
              <Typography variant="h4" color="primary" gutterBottom sx={{ fontSize: "22px", fontWeight: 600 }}>
                {inView && <CountUp start={0} end={stat.value} duration={2.5} delay={index * 0.2} />}
                {stat.suffix && (
                  <Typography component="span" sx={{ color: "primary.main" }}>
                    {stat.suffix}
                  </Typography>
                )}
              </Typography>
              <Typography variant="h6" color="text.primary" sx={{ fontSize: "12px" }}>
                {stat.label}
              </Typography>
            </StatBox>
          </motion.div>
        ))}
      </Box>
    </motion.div>
  )
}

interface Service {
  title: string
  description: string
}

const ServicesSection = ({ services }: { services: Service[] }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        <SectionTitle>My Services</SectionTitle>
      </motion.div>
      <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={inView ? "visible" : "hidden"}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 4 }}>
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <ServiceCard
                sx={{
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 25px 0 rgba(15, 15, 20, 0.4)",
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h5" color="text.primary" gutterBottom sx={{ fontSize: "14px", fontWeight: 600, mb: 2 }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: "12px" }}>
                    {service.description}
                  </Typography>
                  <Button
                    sx={{
                      color: "primary.main",
                      p: 0,
                      fontSize: "10px",
                      textTransform: "uppercase",
                      letterSpacing: "1.5px",
                      fontWeight: 600,
                      "&:hover": { transform: "translateX(5px)" },
                    }}
                  >
                    Order now →
                  </Button>
                </CardContent>
              </ServiceCard>
            </motion.div>
          ))}
        </Box>
      </motion.div>
    </>
  )
}

// ---------------------------MAIN COMPONENT-------------------------------------------//

export default function Home() {
  const [typedText, setTypedText] = useState("")
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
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

  useEffect(() => {
    const textToType = contentfulData?.typingTexts || personalInfo.typingTexts

    const typingInterval = setInterval(() => {
      if (charIndex < textToType[textIndex].length) {
        setTypedText((prev) => prev + textToType[textIndex][charIndex])
        setCharIndex((prev) => prev + 1)
      } else {
        clearInterval(typingInterval)
        setTimeout(() => {
          setTypedText("")
          setCharIndex(0)
          setTextIndex((prev) => (prev + 1) % textToType.length)
        }, 2000)
      }
    }, 100)

    return () => clearInterval(typingInterval)
  }, [charIndex, textIndex, contentfulData])

  return (
    <Box component="main" sx={{ flexGrow: 1, overflow: "hidden" }}>
      {/* Banner Section */}
      <Banner>
        <Container>
          <Box sx={{ position: "relative", maxWidth: 600, zIndex: 1 }}>
            <Typography variant="h1" color="text.primary" gutterBottom sx={{ fontWeight: 700, fontSize: { xs: "2.5rem", md: "4rem" } }}>
              {contentfulData?.bannerTitle || personalInfo.bannerTitle}
            </Typography>
            <Typography variant="h1" color="text.secondary" gutterBottom sx={{ fontWeight: 700, fontSize: { xs: "2.5rem", md: "4rem" } }}>
              {contentfulData?.bannerSubtitle || personalInfo.bannerSubtitle}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "text.primary",
                mb: 4,
                fontFamily: '"Courier Prime", monospace',
                fontSize: "16px",
              }}
            >
              &lt;<i style={{ color: colors.primary }}>code</i>&gt; I build <span>{typedText}</span> &lt;/
              <i style={{ color: colors.primary }}>code</i>&gt;
            </Typography>
            <StyledButton variant="contained" color="primary">
              Explore Now
            </StyledButton>
          </Box>
          <BannerPhoto src={contentfulData?.bannerImage || personalInfo.bannerImage} alt={contentfulData?.name || personalInfo.name} />
        </Container>
      </Banner>

      {/* Stats Section */}
      <Container sx={{ py: 4 }}>
        <StatsSection />
      </Container>

      {/* Services Section */}
      <Container>
        <ServicesSection services={services} />
      </Container>

      {/* Price Plans Section */}
      <Container sx={{ mt: 8 }}>
        <SectionTitle>Price Plans</SectionTitle>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 4 }}>
          {pricePlans.map((plan) => (
            <PriceCard key={plan.title} popular={plan.popular}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" color="text.primary" gutterBottom sx={{ fontSize: "14px", fontWeight: 600, mb: 4 }}>
                  {plan.title}
                </Typography>
                <Box sx={{ mb: 4 }}>
                  <Typography variant="h3" color="primary" sx={{ fontSize: "32px", fontWeight: 600 }}>
                    {plan.price}
                    {plan.suffix && (
                      <Typography component="span" sx={{ fontSize: "12px", color: "text.primary", opacity: 0.6 }}>
                        {plan.suffix}
                      </Typography>
                    )}
                  </Typography>
                </Box>
                <Box component="ul" sx={{ p: 0, m: 0, mb: 4, listStyle: "none" }}>
                  {plan.features.map((feature, index) => (
                    <Box
                      component="li"
                      key={feature}
                      sx={{
                        mb: 2,
                        opacity: index < plan.availableFeatures ? 1 : 0.3,
                        fontSize: "12px",
                        "&::before": {
                          content: index < plan.availableFeatures ? '"✓"' : '"✗"',
                          color: "primary.main",
                          marginRight: 1,
                          fontSize: "9px",
                        },
                      }}
                    >
                      {feature}
                    </Box>
                  ))}
                </Box>
                <Button
                  sx={{
                    color: "primary.main",
                    fontSize: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "1.5px",
                    fontWeight: 600,
                    "&:hover": { transform: "translateX(5px)" },
                  }}
                >
                  Order now →
                </Button>
                {plan.note && (
                  <Typography
                    sx={{
                      fontSize: "8px",
                      opacity: 0.4,
                      mt: 2,
                      position: "absolute",
                      bottom: 10,
                      left: 0,
                      width: "100%",
                      textAlign: "center",
                    }}
                  >
                    {plan.note}
                  </Typography>
                )}
              </CardContent>
            </PriceCard>
          ))}
        </Box>
      </Container>

      {/* Recommendations Section */}
      <Container sx={{ mt: 8 }}>
        <SectionTitle>Recommendations</SectionTitle>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 4 }}>
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name}>
              <Avatar
                src={testimonial.avatar}
                sx={{
                  position: "absolute",
                  right: 30,
                  top: -15,
                  width: 65,
                  height: 65,
                  boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
                }}
              />
              <Typography variant="h5" color="text.primary" sx={{ fontSize: "14px", fontWeight: 600, mb: 1 }}>
                {testimonial.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: "11px", fontStyle: "italic", mb: 2 }}>
                {testimonial.role}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: "12px", mb: 2 }}>
                {testimonial.text}
              </Typography>
              <Rating value={testimonial.rating} readOnly size="small" sx={{ color: "primary.main" }} />
            </TestimonialCard>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
