/**
 * Blog Posts Data
 * Each post has id, title (zh & en), description, content preview, date, tags, readTime, and image placeholder
 */
const BLOG_POSTS = [
    {
        id: 1,
        title: { 'zh-CN': '从零搭建现代前端项目', en: 'Building a Modern Frontend Project from Scratch' },
        desc: {
            'zh-CN': '详细讲解如何使用 Vite + React + TypeScript 搭建一个生产级前端项目，涵盖常用工具链配置。',
            en: 'A detailed guide on setting up a production-grade frontend project with Vite + React + TypeScript, covering common toolchain configurations.'
        },
        date: '2026-06-15',
        tags: ['前端', 'React', 'TypeScript'],
        readTime: { 'zh-CN': '8 分钟', en: '8 min read' },
        icon: 'fa-brands fa-react'
    },
    {
        id: 2,
        title: { 'zh-CN': 'Python 异步编程实战指南', en: 'Python Async Programming Practical Guide' },
        desc: {
            'zh-CN': '深入理解 asyncio 库的核心概念，通过实际案例掌握异步编程的最佳实践和常见陷阱。',
            en: 'Deep dive into the core concepts of the asyncio library, mastering async programming best practices and common pitfalls through real-world examples.'
        },
        date: '2026-05-20',
        tags: ['Python', '后端'],
        readTime: { 'zh-CN': '10 分钟', en: '10 min read' },
        icon: 'fa-brands fa-python'
    },
    {
        id: 3,
        title: { 'zh-CN': '深入理解 Git 工作流', en: 'Understanding Git Workflows' },
        desc: {
            'zh-CN': '介绍几种常用的 Git 工作流模式，帮助你提升团队协作效率，避免常见的合并冲突。',
            en: 'Introducing several common Git workflow patterns to help improve team collaboration efficiency and avoid common merge conflicts.'
        },
        date: '2026-04-10',
        tags: ['Git', '工具', '团队协作'],
        readTime: { 'zh-CN': '6 分钟', en: '6 min read' },
        icon: 'fa-brands fa-git-alt'
    },
    {
        id: 4,
        title: { 'zh-CN': 'Docker 容器化部署入门', en: 'Getting Started with Docker Containerization' },
        desc: {
            'zh-CN': '从 Docker 基础概念到实际部署，带你快速掌握容器化技术的核心用法。',
            en: 'From Docker basics to practical deployment, quickly master the core usage of containerization technology.'
        },
        date: '2026-03-05',
        tags: ['Docker', 'DevOps'],
        readTime: { 'zh-CN': '7 分钟', en: '7 min read' },
        icon: 'fa-brands fa-docker'
    },
    {
        id: 5,
        title: { 'zh-CN': 'CSS Grid 布局完全指南', en: 'Complete Guide to CSS Grid Layout' },
        desc: {
            'zh-CN': '系统学习 CSS Grid 布局的全部知识点，从基础到高级技巧，附大量示例代码。',
            en: 'Systematically learn all aspects of CSS Grid layout, from basics to advanced techniques, with plenty of code examples.'
        },
        date: '2026-02-18',
        tags: ['CSS', '前端'],
        readTime: { 'zh-CN': '12 分钟', en: '12 min read' },
        icon: 'fa-brands fa-css3-alt'
    },
    {
        id: 6,
        title: { 'zh-CN': 'AI 辅助编程最佳实践', en: 'AI-Assisted Programming Best Practices' },
        desc: {
            'zh-CN': '分享如何高效利用 AI 编程助手提升开发效率，同时保持代码质量和可维护性。',
            en: 'Sharing how to effectively use AI coding assistants to boost development productivity while maintaining code quality and maintainability.'
        },
        date: '2026-01-22',
        tags: ['AI', '工具'],
        readTime: { 'zh-CN': '5 分钟', en: '5 min read' },
        icon: 'fa-solid fa-robot'
    }
];
