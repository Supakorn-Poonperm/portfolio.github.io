/* ==========================================================================
   SITE CONTENT
   --------------------------------------------------------------------------
   Edit the text on the website here. You do not need to touch the HTML.

   Rules:
   - Keep every text inside quotes: "like this".
   - Put a comma after each item in a list, as in the existing examples.
   - To use an apostrophe inside a text, write it as: Women's (it is fine
     inside "double quotes").
   - Images: upload the file next to index.html, with the file name shown below.
     If a file is missing, the site shows a labelled placeholder box instead.
   - Set an image to null to remove it completely.
   ========================================================================== */

window.SITE = {
  /* ------------------------------------------------------------------ */
  /* Personal details                                                     */
  /* ------------------------------------------------------------------ */
  person: {
    name: "Supakorn Poonperm",
    position: "Department Store Manager",
    company: "Central Department Store — EastVille",
    areas: ["Retail Management", "Operations", "People & Process Improvement"],
    location: "Bangkok, Thailand",
    email: "supakorn.poonperm.sp@gmail.com",
    phone: "+66 95 793 0019",
    phoneLink: "+66957930019", // used for click-to-call, no spaces
    linkedin: "" // optional: paste a full LinkedIn URL to show a link in Contact
  },

  /* Path to the CV file. Upload the PDF next to index.html with this exact name. */
  cv: {
    url: "Supakorn-Poonperm-CV.pdf"
  },

  /* ------------------------------------------------------------------ */
  /* Home                                                                 */
  /* ------------------------------------------------------------------ */
  home: {
    image: { src: "profile.jpg", label: "Profile photo", alt: "Portrait of Supakorn Poonperm" }
  },

  /* ------------------------------------------------------------------ */
  /* About                                                                */
  /* ------------------------------------------------------------------ */
  about: {
    paragraphs: [
      "I currently work as a Department Store Manager at Central Department Store, EastVille, where I joined through the Operations Management Trainee (OMT) programme in July 2025.",
      "My responsibilities include daily store operations, team management, workforce planning, sales performance and customer service standards. I also work with different departments and teams on service development and operational improvement.",
      "I enjoy finding practical ways to simplify work, improve existing processes and help teams work more effectively."
    ],
    image: { src: "central-eastville.jpg", label: "Photo at Central EastVille", alt: "Supakorn Poonperm at work at Central EastVille" }
  },

  /* ------------------------------------------------------------------ */
  /* Management Approach                                                  */
  /* ------------------------------------------------------------------ */
  approach: [
    { title: "Listen before making changes.", text: "Understand how people work and why existing processes are used before introducing changes." },
    { title: "Understand the problem first.", text: "Identify the cause of an issue rather than focusing only on its symptoms." },
    { title: "Keep processes simple.", text: "Reduce unnecessary steps and make daily work easier for employees." },
    { title: "Make decisions based on results.", text: "Be open to different approaches and adjust decisions when the results support a better solution." },
    { title: "Maintain what works.", text: "Improvement does not always require change. Successful practices should be maintained and shared with other teams where appropriate." }
  ],

  /* ------------------------------------------------------------------ */
  /* Experience (newest first)                                            */
  /* ------------------------------------------------------------------ */
  experience: [
    {
      company: "Central Department Store — Central EastVille",
      role: "Department Store Manager",
      programme: "Operations Management Trainee Programme",
      period: "July 2025 – Present",
      groups: [
        {
          heading: "Assigned Departments & Areas",
          style: "tags",
          items: ["Women's Apparel", "Women's Lingerie", "Sanrio", "Automotive Accessories", "Cosmetics", "KIS"]
        },
        {
          heading: "Management Scope",
          style: "text",
          text: "42 brands and 51 employees prior to the addition of KIS."
        },
        {
          heading: "Responsibilities",
          style: "list",
          items: [
            "Retail Operations",
            "People Management",
            "Workforce Planning",
            "Sales Performance Monitoring",
            "Merchandising Coordination",
            "Customer Service Standards",
            "Process Improvement",
            "Cross-functional Coordination"
          ]
        },
        {
          heading: "Additional Responsibility",
          style: "text",
          text: "Member of an eight-member Service Team supporting service development initiatives and coordination across branches."
        }
      ]
    },
    {
      company: "TEFANESO (THAILAND) CO., LTD.",
      role: "Head of Customer Service",
      programme: "",
      period: "April 2023 – December 2024",
      groups: [
        {
          heading: "",
          style: "text",
          text: "Led customer service operations for visa services supporting Thai and European clients. Managed customer cases, documentation coordination and communication throughout the visa application process, primarily supporting French–Thai clients."
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Projects                                                             */
  /* --------------------------------------------------------------------
     id        : used in the page address (project.html?id=...). Keep it
                 lowercase with hyphens; do not change it once shared.
     status    : the text shown on the badge. Update it at any time.
     stage     : badge colour — "completed", "active" or "planned".
     summary   : short text on the project card.
     meta      : extra facts shown at the top of the detail page.
     sections  : the detail page content, in order. Each section has a
                 heading and either "text" or "items" (a bulleted list).
     images    : screenshots / photos for the detail page.
     graphic   : used when there is no photo ("service" draws a simple
                 icon graphic). Leave as "" if not needed.
     ------------------------------------------------------------------ */
  projects: [
    {
      id: "duty-on-floor",
      number: "01",
      name: "Duty on Floor",
      category: "Service Development & Digital Operations",
      status: "Pilot Completed / Wider Rollout Planned",
      stage: "active",
      summary: "Improving an existing operational inspection process and developing a web-based inspection solution, piloted at Central EastVille.",
      meta: [
        { label: "Pilot", value: "15 days, November 2026 — Central EastVille" },
        { label: "Wider rollout", value: "Planned for January 2027" }
      ],
      sections: [
        { heading: "Background", text: "Duty on Floor is an existing operational inspection process used to monitor service and operational standards across department store branches." },
        { heading: "My Role", text: "As a member of the Service Team, I was responsible for contributing to the improvement of the inspection process and making it more structured and easier to monitor." },
        { heading: "Development", items: [
          "Contributed to process improvements over approximately six months.",
          "Supported the development of the inspection workflow used across Central and Robinson Department Store branches.",
          "Developed a web-based inspection solution.",
          "Piloted the application at Central EastVille for 15 days in November 2026."
        ] },
        { heading: "Current Progress", text: "The pilot showed positive initial operational results. A wider rollout of the new digital workflow is planned for January 2027." },
        { heading: "Business Benefits", items: [
          "Reduced manual administrative work.",
          "Improved performance monitoring.",
          "Improved inspection follow-up.",
          "More structured operational processes."
        ] }
      ],
      images: [
        { src: "duty-on-floor.jpg", label: "Duty on Floor — application screenshot", alt: "Screenshot of the Duty on Floor web application", caption: "Web-based inspection application (personal data hidden)." }
      ],
      graphic: ""
    },
    {
      id: "kis-eastville-opening",
      number: "02",
      name: "KIS EastVille Store Opening",
      category: "Retail Operations & Project Coordination",
      status: "Completed",
      stage: "completed",
      summary: "Supported the preparation and opening of KIS EastVille, from operational readiness and staffing to opening-day operations.",
      meta: [
        { label: "Opening date", value: "31 October 2026" }
      ],
      sections: [
        { heading: "Background", text: "Supported the preparation and opening of KIS EastVille." },
        { heading: "My Responsibilities", items: [
          "Store preparation and operational readiness.",
          "Workforce planning and staff allocation.",
          "Merchandise preparation.",
          "Coordination with internal teams and brand representatives.",
          "Opening-day operations."
        ] }
      ],
      images: [
        { src: "kis-preparation.jpg", label: "KIS — store preparation", alt: "KIS EastVille store during preparation before opening", caption: "Store preparation before opening." },
        { src: "kis-opening.jpg", label: "KIS — store after opening", alt: "KIS EastVille store after opening", caption: "Store after opening." }
      ],
      graphic: ""
    },
    {
      id: "workforce-scheduling",
      number: "03",
      name: "Workforce Scheduling System",
      category: "Workforce Management & Process Improvement",
      status: "In Use — Own Area of Responsibility",
      stage: "active",
      summary: "Replacing manual availability collection with a Google Forms and Sheets workflow, later developed into a web-based scheduling system.",
      meta: [],
      sections: [
        { heading: "Background", text: "Employee availability and scheduling previously required manual data collection and administrative follow-up." },
        { heading: "Approach", items: [
          "Redesigned the original workflow using Google Forms and Google Sheets.",
          "Introduced the improved workflow to other teams within the branch.",
          "Further developed a dedicated web-based scheduling system."
        ] },
        { heading: "Results", items: [
          "The Google Forms and Google Sheets workflow was adopted by other teams within the branch.",
          "The newer web-based scheduling system is currently used within my own area of responsibility."
        ] },
        { heading: "Business Benefits", items: [
          "Reduced manual data collection.",
          "Simplified scheduling.",
          "Improved accessibility of scheduling information."
        ] }
      ],
      images: [
        { src: "workforce-scheduling.jpg", label: "Workforce Scheduling — system screenshot", alt: "Screenshot of the workforce scheduling system", caption: "Web-based scheduling system (personal data hidden)." }
      ],
      graphic: ""
    },
    {
      id: "service-development",
      number: "04",
      name: "Service Development",
      category: "People Management & Customer Service",
      status: "Ongoing",
      stage: "active",
      summary: "Working as part of an eight-member Service Team on service assessment, training and the follow-up of service standards across branches.",
      meta: [],
      sections: [
        { heading: "Background", text: "Selected as a member of an eight-member Service Team supporting service development across branches." },
        { heading: "My Responsibilities", items: [
          "Service assessment coordination.",
          "Employee training and development.",
          "Service improvement activities.",
          "Employee engagement initiatives.",
          "Cross-functional coordination."
        ] },
        { heading: "Results", items: [
          "Improved Mystery Shopper performance.",
          "Improved monitoring and follow-up of service standards."
        ] }
      ],
      images: [],
      graphic: "service"
    },
    {
      id: "beauty-workshop-registration",
      number: "05",
      name: "Beauty Workshop Registration System",
      category: "Customer Experience & Digital Solutions",
      status: "Registration System Operational",
      stage: "planned",
      summary: "An online registration solution for beauty workshop activities at Central EastVille. The workshop is scheduled for December 2026.",
      meta: [
        { label: "Workshop", value: "Scheduled for December 2026" }
      ],
      sections: [
        { heading: "Background", text: "Developed an online registration solution to support beauty workshop activities at Central EastVille." },
        { heading: "System Features", items: [
          "Online customer registration.",
          "Session selection.",
          "Automated confirmation.",
          "Registration management.",
          "Administrative monitoring."
        ] },
        { heading: "Current Progress", text: "The registration system is operational. The workshop is scheduled for December 2026." }
      ],
      images: [
        { src: "beauty-workshop-registration.jpg", label: "Beauty Workshop — registration screenshot", alt: "Screenshot of the beauty workshop registration system", caption: "Online registration system (customer data hidden)." }
      ],
      graphic: ""
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Education                                                            */
  /* ------------------------------------------------------------------ */
  education: [
    {
      school: "Bangkok University",
      location: "Thailand",
      degree: "Bachelor of Business Administration in Management",
      period: "August 2019 – December 2022",
      details: ["First-Class Honours", "GPA: 3.88/4.00"],
      image: { src: "graduation.jpg", label: "Graduation photo", alt: "Supakorn Poonperm at graduation, Bangkok University" }
    },
    {
      school: "Lycée Hôtelier Guillaume Tirel",
      location: "Paris, France",
      degree: "Baccalauréat Professionnel (Bac Pro) in Culinary Arts",
      period: "September 2016 – July 2019",
      details: ["Average Grade: 14.08/20"],
      image: null // optional: { src: "lycee.jpg", label: "Lycée photo", alt: "..." }
    }
  ],

  /* ------------------------------------------------------------------ */
  /* Skills                                                               */
  /* ------------------------------------------------------------------ */
  skills: {
    management: [
      "Retail Operations",
      "People Management",
      "Sales Performance Monitoring",
      "Workforce Planning",
      "Service Development",
      "Merchandising Coordination",
      "Process Improvement",
      "Project Coordination",
      "Cross-functional Collaboration",
      "Problem Solving"
    ],
    tools: [
      "Microsoft Excel",
      "Microsoft PowerPoint",
      "Microsoft Word",
      "Google Docs",
      "Google Sheets",
      "Google Forms",
      "Google Apps Script",
      "Adobe Illustrator",
      "ChatGPT"
    ],
    languages: [
      { name: "Thai", level: "Native" },
      { name: "French", level: "Advanced" },
      { name: "English", level: "Intermediate" }
    ]
  }
};
