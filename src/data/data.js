export const about = {
    name: "Dharan",
    role: "Full Stack Engineer",
    about: "I’m Dharan, a college student with a strong passion for coding and technology. I’m currently focused on learning full-stack development and building practical skills. I enjoy creating real-world projects that enhance my problem-solving abilities. I’m continuously exploring new tools and technologies to grow as a developer.",
    email: "dharanesh.rajms@gmail.com",
    image: "/my-profile.png",
};

export const seo = {
    title: `${about.name} | ${about.role}`,
    description: "Minimal, clean Next.js portfolio template for developers seeking a simple, professional online presence without extra complexity.",
    keywords: "portfolio, web developer, Next.js, developer portfolio, minimal portfolio",
}

export const forms = {
    formspreeUrl: "https://formspree.io/f/<url>",
}

export const skills = [
    { name: "Html", alt: "html logo", icon: "/html.svg" },
    { name: "Css", alt: "css logo", icon: "/css.svg" },
    { name: "Js", alt: "js logo", icon: "/js.svg" },
    { name: "Tailwind", alt: "tailwind logo", icon: "/tailwind.svg" },
    { name: "React Js", alt: "react logo", icon: "/react.svg" },
    { name: "Next Js", alt: "nextjs logo", icon: "/nextjs.svg" },
];

export const socials = {
    github: "https://github.com/dharan-ms",
    twitter: "https://x.com/shan_dharan",
    instagram: "https://www.instagram.com/shan_dharan_/",
    facebook: "https://www.facebook.com/share/1MzLFAKs9q/",
};

export const projects = {
    pinProjects: [
        {
            title: "Zylaaa",
            description:
                "A sleek workspace that lets you generate UI components using AI, preview them live, and access clean source code instantly.",
            tags: ["React Js", "AI", "Tailwind"],
            link: "https://zyyla.netlify.app/",
        },
        {
            title: "Typing Test App",
            description:
                "A clean, distraction-free typing interface that tracks your speed, accuracy, and performance live as you type.",
            tags: ["React Js"],
            link: "https://type-daw.netlify.app/",
        },
        {
            title: "DrawCell",
            description:
                "Create, edit, and export visuals effortlessly with a powerful canvas—featuring drawing tools, grid control, and real-time customization.",
            tags: ["React Js", "Canvas"],
            link: "https://drawcell1.netlify.app/",
        },
    ],
    otherProjects: [],
};


