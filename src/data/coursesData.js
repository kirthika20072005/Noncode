export const coursesData = [
    {
        id: 1,
        title: "Digital Marketing Fundamentals",
        description: "Master the essentials of digital marketing including SEO, social media, and content strategy",
        category: "Marketing",
        level: "beginner",
        duration: "8 weeks",
        rating: 4.8,
        students: 2340,
        thumbnail: "◉",
        skills: ["SEO", "Social Media", "Content Marketing", "Analytics"],
        videos: [
            {
                id: "v1",
                title: "Introduction to Digital Marketing",
                duration: "15:30",
                youtubeId: "dQw4w9WgXcQ"
            },
            {
                id: "v2",
                title: "SEO Basics and Best Practices",
                duration: "22:45",
                youtubeId: "dQw4w9WgXcQ"
            }
        ],
        projects: [
            {
                id: "p1",
                title: "Create a Social Media Campaign",
                description: "Design and execute a complete social media marketing campaign",
                tools: ["Canva", "Hootsuite", "Google Analytics"]
            }
        ]
    },
    {
        id: 2,
        title: "UI/UX Design Mastery",
        description: "Learn user interface and experience design principles with hands-on projects",
        category: "Design",
        level: "intermediate",
        duration: "10 weeks",
        rating: 4.9,
        students: 1890,
        thumbnail: "◈",
        skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
        videos: [
            {
                id: "v3",
                title: "Design Thinking Process",
                duration: "18:20",
                youtubeId: "dQw4w9WgXcQ"
            }
        ],
        projects: [
            {
                id: "p2",
                title: "Mobile App Redesign",
                description: "Redesign an existing mobile app with improved UX",
                tools: ["Figma", "Adobe XD", "InVision"]
            }
        ]
    },
    {
        id: 3,
        title: "Content Writing & Copywriting",
        description: "Develop compelling writing skills for web content, blogs, and marketing copy",
        category: "Writing",
        level: "beginner",
        duration: "6 weeks",
        rating: 4.7,
        students: 3120,
        thumbnail: "◇",
        skills: ["SEO Writing", "Copywriting", "Blog Writing", "Email Marketing"],
        videos: [
            {
                id: "v4",
                title: "Writing Compelling Headlines",
                duration: "12:15",
                youtubeId: "dQw4w9WgXcQ"
            }
        ],
        projects: [
            {
                id: "p3",
                title: "Blog Content Strategy",
                description: "Create a 30-day blog content calendar with SEO optimization",
                tools: ["WordPress", "Grammarly", "SEMrush"]
            }
        ]
    },
    {
        id: 4,
        title: "Business Analysis Fundamentals",
        description: "Learn to analyze business processes and requirements for digital transformation",
        category: "Business",
        level: "intermediate",
        duration: "12 weeks",
        rating: 4.6,
        students: 1560,
        thumbnail: "◎",
        skills: ["Process Mapping", "Requirements Analysis", "Data Analysis", "Stakeholder Management"],
        videos: [
            {
                id: "v5",
                title: "Business Process Mapping",
                duration: "25:40",
                youtubeId: "dQw4w9WgXcQ"
            }
        ],
        projects: [
            {
                id: "p4",
                title: "Business Process Improvement",
                description: "Analyze and improve a real business process",
                tools: ["Visio", "Lucidchart", "Excel"]
            }
        ]
    },
    {
        id: 5,
        title: "Graphic Design Essentials",
        description: "Master visual design principles and create stunning graphics for digital media",
        category: "Design",
        level: "beginner",
        duration: "8 weeks",
        rating: 4.8,
        students: 2780,
        thumbnail: "◆",
        skills: ["Adobe Photoshop", "Illustrator", "Color Theory", "Typography"],
        videos: [
            {
                id: "v6",
                title: "Color Theory in Design",
                duration: "20:30",
                youtubeId: "dQw4w9WgXcQ"
            }
        ],
        projects: [
            {
                id: "p5",
                title: "Brand Identity Design",
                description: "Create a complete brand identity package",
                tools: ["Adobe Creative Suite", "Canva", "Figma"]
            }
        ]
    },
    {
        id: 6,
        title: "Project Management Professional",
        description: "Learn modern project management methodologies and tools for successful delivery",
        category: "Management",
        level: "advanced",
        duration: "14 weeks",
        rating: 4.9,
        students: 1240,
        thumbnail: "◐",
        skills: ["Agile", "Scrum", "Risk Management", "Team Leadership"],
        videos: [
            {
                id: "v7",
                title: "Agile Project Management",
                duration: "30:15",
                youtubeId: "dQw4w9WgXcQ"
            }
        ],
        projects: [
            {
                id: "p6",
                title: "Project Planning & Execution",
                description: "Plan and execute a complete project from start to finish",
                tools: ["Jira", "Trello", "Microsoft Project"]
            }
        ]
    },
    {
        id: 7,
        title: "Social Media Management",
        description: "Build and manage engaging social media presence across multiple platforms",
        category: "Marketing",
        level: "intermediate",
        duration: "9 weeks",
        rating: 4.7,
        students: 2100,
        thumbnail: "◑",
        skills: ["Content Creation", "Community Management", "Analytics", "Paid Advertising"],
        videos: [
            {
                id: "v8",
                title: "Social Media Strategy",
                duration: "17:45",
                youtubeId: "dQw4w9WgXcQ"
            }
        ],
        projects: [
            {
                id: "p7",
                title: "Social Media Campaign",
                description: "Launch a multi-platform social media campaign",
                tools: ["Buffer", "Canva", "Facebook Ads Manager"]
            }
        ]
    },
    {
        id: 8,
        title: "Data Analysis with Excel",
        description: "Master data analysis techniques using Microsoft Excel and visualization tools",
        category: "Analytics",
        level: "beginner",
        duration: "7 weeks",
        rating: 4.6,
        students: 1890,
        thumbnail: "◒",
        skills: ["Excel Functions", "Pivot Tables", "Data Visualization", "Statistical Analysis"],
        videos: [
            {
                id: "v9",
                title: "Advanced Excel Functions",
                duration: "28:20",
                youtubeId: "dQw4w9WgXcQ"
            }
        ],
        projects: [
            {
                id: "p8",
                title: "Sales Data Dashboard",
                description: "Create an interactive sales dashboard with charts and insights",
                tools: ["Microsoft Excel", "Power BI", "Tableau"]
            }
        ]
    }
];

export const categories = [
    { id: 'all', name: 'All Courses', icon: '◉' },
    { id: 'marketing', name: 'Marketing', icon: '◆' },
    { id: 'design', name: 'Design', icon: '◈' },
    { id: 'writing', name: 'Writing', icon: '◇' },
    { id: 'business', name: 'Business', icon: '◎' },
    { id: 'management', name: 'Management', icon: '◐' },
    { id: 'analytics', name: 'Analytics', icon: '◒' }
];

export const skillLevels = [
    { id: 'all', name: 'All Levels', color: '#667eea' },
    { id: 'beginner', name: 'Beginner', color: '#2ecc71' },
    { id: 'intermediate', name: 'Intermediate', color: '#f39c12' },
    { id: 'advanced', name: 'Advanced', color: '#e74c3c' }
];