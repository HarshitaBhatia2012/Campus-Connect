// Import Lucide icons library
// import lucide from "lucide"
lucide.createIcons()


// Featured clubs data
const featuredClubs = [
  {
    id: 1,
    name: "AI & Machine Learning Society",
    category: "Technology",
    description: "Explore the future of artificial intelligence through hands-on projects and industry connections.",
    tags: ["Python", "TensorFlow", "Research"],
    rating: 4.9,
    image: "/images/AIML.png",
  },
  {
    id: 2,
    name: "Entrepreneurship Club",
    category: "Business",
    description: "Turn your innovative ideas into reality with mentorship from successful entrepreneurs and kickstart your journey.",
    tags: ["Startups", "Networking", "Pitch Competitions"],
    rating: 4.8,
    image: "/images/enterpreuner.jpg",
  },
  {
    id: 3,
    name: "Environmental Action Team",
    category: "Sustainability",
    description: "Make a positive impact on campus and community through environmental initiatives.",
    tags: ["Sustainability", "Community Service", "Research"],
    rating: 4.7,
    image: "/images/environmental_action_team.jpg",
  },
  {
    id: 4,
    name: "Robotics Engineering Club",
    category: "Technology",
    description: "Build and program cutting-edge robots while competing in national competitions.",
    tags: ["Arduino", "3D Printing", "Competitions"],
    rating: 4.8,
    image: "/images/robotics.jpeg",
  },
  {
    id: 5,
    name: "Creative Writing Society",
    category: "Arts",
    description: "Express your creativity through poetry, fiction, and collaborative writing workshops.",
    tags: ["Poetry", "Fiction", "Publishing"],
    rating: 4.6,
    image: "/images/writing1.jpg",
  },
  {
    id: 6,
    name: "Social Innovation Lab",
    category: "Community",
    description: "Tackle social challenges using design thinking and community partnerships.",
    tags: ["Design Thinking", "Social Impact", "Community"],
    rating: 4.9,
    image: "/images/social.jpg",
  },
]

// Faculty initiatives data
const facultyInitiatives = [
  {
    title: "Quantum Computing Research Lab",
    professor: "Dr. Sarah Chen",
    department: "Computer Science",
    description: "Groundbreaking research in quantum algorithms and their practical applications.",
    openings: 3,
  },
  {
    title: "Social Impact Design Studio",
    professor: "Prof. Michael Rodriguez",
    department: "Design",
    description: "Creating design solutions for real-world social challenges in partnership with NGOs.",
    openings: 5,
  },
  {
    title: "Biomedical Innovation Project",
    professor: "Dr. Emily Watson",
    department: "Bioengineering",
    description: "Developing next-generation medical devices to improve patient outcomes.",
    openings: 2,
  },
]

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide icons
  lucide.createIcons()

  // Populate clubs
  populateClubs()

  // Populate initiatives
  populateInitiatives()

  // Add search functionality
  setupSearch()

  // Add scroll animations
  setupScrollAnimations()

  // Add button interactions
  setupButtonInteractions()

  // Add smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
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

  // Add parallax effect to hero background
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const heroBackground = document.querySelector(".hero-background")
    if (heroBackground) {
      heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`
    }
  })
})

// Populate clubs grid
function populateClubs() {
  const clubsGrid = document.getElementById("clubsGrid")

  featuredClubs.forEach((club, index) => {
    const clubCard = document.createElement("div")
    clubCard.className = "club-card"
    clubCard.style.animationDelay = `${index * 200}ms`

    clubCard.innerHTML = `
            <div class="club-image-container">
                <img src="${club.image}" alt="${club.name}" class="club-image" />
                <div class="club-category">${club.category}</div>
            </div>
            <div class="club-content">
                <div class="club-header">
                    <h3 class="club-title">${club.name}</h3>
                    <div class="club-rating">
                        <i data-lucide="star" class="star-icon"></i>
                        <span>${club.rating}</span>
                    </div>
                </div>
                <p class="club-description">${club.description}</p>
                <div class="club-tags">
                    ${club.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
                </div>
                <button class="btn btn-primary btn-full">
                    <a href="AIML.html">Join Club</a>
                </button>
            </div>
        `

    clubsGrid.appendChild(clubCard)
  })

  // Re-initialize icons for new elements
  lucide.createIcons()
}

// Populate initiatives grid
function populateInitiatives() {
  const initiativesGrid = document.getElementById("initiativesGrid")

  facultyInitiatives.forEach((initiative, index) => {
    const initiativeCard = document.createElement("div")
    initiativeCard.className = "initiative-card"
    initiativeCard.style.animationDelay = `${index * 150}ms`

    initiativeCard.innerHTML = `
            <div class="initiative-header">
                <div>
                    <h3 class="initiative-title">${initiative.title}</h3>
                    <p class="initiative-professor">${initiative.professor} • ${initiative.department}</p>
                </div>
                <div class="initiative-spots">${initiative.openings} spots</div>
            </div>
            <p class="initiative-description">${initiative.description}</p>
            <button class="btn btn-outline btn-full">
                <i data-lucide="lightbulb"></i>
                Apply Now
            </button>
        `

    initiativesGrid.appendChild(initiativeCard)
  })

  // Re-initialize icons for new elements
  lucide.createIcons()
}

// Setup search functionality
function setupSearch() {
  const searchInput = document.getElementById("searchInput")
  const searchButton = document.querySelector(".search-button")

  function handleSearch() {
    const query = searchInput.value.trim()
    if (query) {
      console.log("Searching for:", query)
      // Add search logic here
      searchInput.style.borderColor = "var(--secondary)"
      setTimeout(() => {
        searchInput.style.borderColor = ""
      }, 1000)
    }
  }

  searchButton.addEventListener("click", handleSearch)
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  })
}

// Setup scroll animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe all cards
  document.querySelectorAll(".club-card, .initiative-card").forEach((card) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(30px)"
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(card)
  })
}

// Setup button interactions
function setupButtonInteractions() {
  // Add click handlers for all buttons
  document.querySelectorAll(".btn").forEach((button) => {
    button.addEventListener("click", (e) => {
      // Add ripple effect
      const ripple = document.createElement("span")
      const rect = button.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const x = e.clientX - rect.left - size / 2
      const y = e.clientY - rect.top - size / 2

      ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `

      button.style.position = "relative"
      button.style.overflow = "hidden"
      button.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
      }, 600)
    })
  })

  // Add CSS for ripple animation
  const style = document.createElement("style")
  style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `
  document.head.appendChild(style)
}
