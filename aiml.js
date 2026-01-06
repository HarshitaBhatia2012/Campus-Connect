// Slideshow functionality
let currentSlide = 0
const slides = document.querySelectorAll(".slide")
const indicators = document.querySelectorAll(".indicator")
const totalSlides = slides.length

// Auto-advance slideshow
let slideInterval = setInterval(nextSlide, 5000)

function showSlide(index) {
  // Remove active class from all slides and indicators
  slides.forEach((slide) => slide.classList.remove("active"))
  indicators.forEach((indicator) => indicator.classList.remove("active"))

  // Add active class to current slide and indicator
  slides[index].classList.add("active")
  indicators[index].classList.add("active")

  currentSlide = index
}

function nextSlide() {
  const next = (currentSlide + 1) % totalSlides
  showSlide(next)
}

function prevSlide() {
  const prev = (currentSlide - 1 + totalSlides) % totalSlides
  showSlide(prev)
}

function changeSlide(direction) {
  // Reset the auto-advance timer
  clearInterval(slideInterval)
  slideInterval = setInterval(nextSlide, 5000)

  if (direction === 1) {
    nextSlide()
  } else {
    prevSlide()
  }
}

function goToSlide(index) {
  // Reset the auto-advance timer
  clearInterval(slideInterval)
  slideInterval = setInterval(nextSlide, 5000)

  showSlide(index)
}

// Announcements modal functionality
const modal = document.getElementById("announcementsModal")
let isModalOpen = false

function toggleAnnouncements() {
  if (isModalOpen) {
    closeAnnouncements()
  } else {
    openAnnouncements()
  }
}

function openAnnouncements() {
  modal.classList.add("active")
  isModalOpen = true
  document.body.style.overflow = "hidden" // Prevent background scrolling
}

function closeAnnouncements() {
  modal.classList.remove("active")
  isModalOpen = false
  document.body.style.overflow = "auto" // Restore scrolling
}

// Close modal when pressing Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isModalOpen) {
    closeAnnouncements()
  }
})

// Smooth scrolling for any anchor links (if added later)
document.addEventListener("DOMContentLoaded", () => {
  // Initialize slideshow
  showSlide(0)

  // Add smooth scrolling to any anchor links
  const links = document.querySelectorAll('a[href^="#"]')
  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
})

// Pause slideshow when user hovers over hero section
const heroSection = document.querySelector(".hero-section")
heroSection.addEventListener("mouseenter", () => {
  clearInterval(slideInterval)
})

heroSection.addEventListener("mouseleave", () => {
  slideInterval = setInterval(nextSlide, 5000)
})
