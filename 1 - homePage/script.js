// Scroll Handler
const navbar = document.querySelector(".mlx-navbar");
const scrollThreshold = 50;

window.addEventListener("scroll", () => {
    if (window.scrollY > scrollThreshold) {
        navbar.classList.add("mlx-navbar--scrolled");
    } else {
        navbar.classList.remove("mlx-navbar--scrolled");
    }
});

///////////
// Hero Section
const stats = document.querySelectorAll(".mlx-hero__stat");

stats.forEach((stat, index) => {
    stat.style.animation = `
        fadeInScale 0.8s ease ${index * 0.2}s forwards,
        float ${4 + index}s ease-in-out ${index * 0.2}s infinite
    `;
});

///////////
// Solutions Section

const cards = document.querySelectorAll(".mlx-solutions__card");
cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
            radial-gradient(
                800px circle at ${x}px ${y}px,
                rgba(255,255,255,0.06),
                rgba(17,17,17,0.5) 40%
            )
        `;
    });

    card.addEventListener("mouseleave", () => {
        card.style.background = "rgba(17,17,17,0.5)";
    });
});

///////////
// Process Section
// Navigation interaction
const navItems = document.querySelectorAll(".mlx-process__nav-item");
const descriptions = {
    GoHighLevel: {
        text: "Leveraging the power of Marlex AI in tandem with your exclusive GoHighLevel account transforms lead management into a streamlined and highly efficient process. This integration is designed to elevate your business by harnessing the best of AI-driven communication and the robust features GoHighLevel offers for lead nurturing and conversion.",
        features: [
            [
                "users",
                "Unified Lead Management",
                "Centralize your lead information in one place. Track interactions, lead status, and more with an intuitive dashboard.",
            ],
            [
                "bullhorn",
                "Automated Marketing Campaigns",
                "Deploy powerful email and SMS marketing campaigns directly from your dashboard.",
            ],
            [
                "funnel-dollar",
                "Customizable Sales Funnels",
                "Create and customize sales funnels to guide your leads through the buying process.",
            ],
            [
                "chart-line",
                "Advanced Analytics",
                "Gain insights into your marketing campaigns and sales funnels with detailed analytics.",
            ],
        ],
    },
    "Custom AI Bots": {
        text: "Our advanced AI bots are designed to provide personalized, intelligent interactions with your leads. Each bot is customized to your business needs, ensuring consistent communication while maintaining a human touch. The bots learn and adapt to provide increasingly effective engagement over time.",
        features: [
            [
                "robot",
                "Intelligent Conversations",
                "AI-powered chatbots that understand context and maintain natural conversations.",
            ],
            [
                "brain",
                "Adaptive Learning",
                "Bots that learn from interactions to improve response accuracy and relevance.",
            ],
            [
                "language",
                "Multi-Language Support",
                "Communicate with leads in their preferred language for better engagement.",
            ],
            [
                "shield-alt",
                "Privacy Focused",
                "Secure handling of sensitive information with advanced encryption.",
            ],
        ],
    },
    Integration: {
        text: "Seamlessly integrate Marlex AI with your existing business tools and workflows. Our platform connects with your favorite CRM, marketing tools, and analytics platforms, creating a unified ecosystem that streamlines your operations and maximizes efficiency.",
        features: [
            [
                "plug",
                "Easy Setup",
                "Quick and hassle-free integration with your existing tools and platforms.",
            ],
            [
                "sync",
                "Real-Time Sync",
                "Automatic synchronization of data across all integrated platforms.",
            ],
            [
                "tools",
                "API Access",
                "Robust API for custom integrations and advanced functionality.",
            ],
            [
                "clock",
                "Automated Workflows",
                "Create automated workflows that save time and reduce manual tasks.",
            ],
        ],
    },
    "Lead Interaction": {
        text: "Transform how you interact with leads using our AI-powered engagement system. From initial contact to conversion, our platform ensures each interaction is meaningful and moves leads through your sales funnel effectively, while maintaining a personal touch.",
        features: [
            [
                "comments",
                "Smart Responses",
                "Contextually aware responses that maintain meaningful conversations.",
            ],
            [
                "user-check",
                "Lead Qualification",
                "Automated lead scoring and qualification based on interaction data.",
            ],
            [
                "hands-helping",
                "Guided Conversion",
                "Strategic interaction paths that guide leads to conversion.",
            ],
            [
                "history",
                "Interaction History",
                "Complete history of all lead interactions for better context.",
            ],
        ],
    },
};

navItems.forEach((item) => {
    item.addEventListener("click", () => {
        // Remove active class from all items
        navItems.forEach((nav) => {
            nav.classList.remove("active")
            nav.style.background = "transparent";
        });

        // Add active class to clicked item
        item.classList.add("active");

        // Get content for this section
        const section = descriptions[item.textContent];

        // Update description with fade animation
        const description = document.querySelector(".mlx-process__description");
        description.style.opacity = "0";
        clearTypewriter(description)
        typeTextOnElement(description, section.text, 6, true, 0.2);
        setTimeout(() => {
            description.style.opacity = "1";
        }, 300);

        // Update features with staggered animation
        const featureContainer = document.querySelector(
            ".mlx-process__features",
        );
        featureContainer.style.opacity = "0";
        
        setTimeout(() => {
            featureContainer.innerHTML = section.features
                .map(
                    ([icon, title, desc], index) => `
                <div class="mlx-process__feature" style="animation: fadeInUp 0.5s ease ${index * 0.1}s forwards;">
                    <div class="mlx-process__feature-icon">
                        <i class="fas fa-${icon}"></i>
                    </div>
                    <div class="mlx-process__feature-text">
                        <div class="mlx-process__feature-title">${title}</div>
                        <div class="mlx-process__feature-desc">${desc}</div>
                    </div>
                </div>
            `,
                )
                .join("");
            featureContainer.style.opacity = "1";
        }, 300);
    });
});

// Add hover effect for nav items
navItems.forEach((item) => {
    item.addEventListener("mousemove", (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (!item.classList.contains("active")) {
            item.style.background = `
                radial-gradient(
                    circle at ${x}px ${y}px,
                    rgba(255,255,255,0.1),
                    rgba(255,255,255,0.05) 40%,
                    transparent 60%
                )
            `;
        }
    });

    item.addEventListener("mouseleave", () => {
        if (!item.classList.contains("active")) {
            item.style.background = "transparent";
        }
    });
});

// Add parallax effect to grid
const grid = document.querySelector(".mlx-process__grid");
document.querySelector(".mlx-process").addEventListener("mousemove", (e) => {
    const { clientX, clientY } = e;
    const { width, height } = grid.getBoundingClientRect();
    const x = (clientX / width - 0.5) * 20;
    const y = (clientY / height - 0.5) * 20;

    grid.style.transform = `translate(${x}px, ${y}px)`;
});
