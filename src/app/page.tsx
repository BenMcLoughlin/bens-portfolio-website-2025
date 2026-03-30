"use client"

import React from "react"
import { Box, Typography, Button, Container, Card, CardContent, Avatar, Rating } from "@mui/material"
import { styled } from "@mui/material/styles"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import CountUp from "react-countup"
import { stats, services, pricePlans, testimonials } from "../content"
import { colors } from "../styles/theme"
import Banner from "../components/home/Banner"

// ---------------------------STYLED COMPONENTS-------------------------------------------//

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

const PriceCard = styled(Card)(({ theme }) => ({
  background: theme.gradients.card,
  boxShadow: "0 3px 8px 0 rgba(15, 15, 20, 0.2)",
  position: "relative",
  marginBottom: 30,
}))

const PopularPriceCard = styled(PriceCard)({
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
})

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
  return (
    <Box component="main" sx={{ flexGrow: 1, overflow: "hidden" }}>
      {/* Banner Section */}
      <Banner />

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
          {pricePlans.map((plan) => {
            const CardComponent = plan.popular ? PopularPriceCard : PriceCard
            return (
              <CardComponent key={plan.title}>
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
              </CardComponent>
            )
          })}
        </Box>
      </Container>

      {/* Recommendations Section */}
      <Container sx={{ mt: 8 }}>
        <SectionTitle>Recommendations</SectionTitle>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 4 }}>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={`${testimonial.name}-${index}`}>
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
