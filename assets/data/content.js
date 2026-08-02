/**
 * Site Content Data
 * Skills, Projects, Experience data for dynamic rendering
 */

// ==================== Skills ====================
const SKILLS = [
    { name: 'JavaScript', icon: 'fa-brands fa-js', color: '#f7df1e' },
    { name: 'TypeScript', icon: 'fa-brands fa-typescript', color: '#3178c6' },
    { name: 'React', icon: 'fa-brands fa-react', color: '#61dafb' },
    { name: 'Vue.js', icon: 'fa-brands fa-vuejs', color: '#4fc08d' },
    { name: 'Node.js', icon: 'fa-brands fa-node-js', color: '#339933' },
    { name: 'Python', icon: 'fa-brands fa-python', color: '#3776ab' },
    { name: 'Docker', icon: 'fa-brands fa-docker', color: '#2496ed' },
    { name: 'Git', icon: 'fa-brands fa-git-alt', color: '#f05032' },
    { name: 'HTML5', icon: 'fa-brands fa-html5', color: '#e34f26' },
    { name: 'CSS3', icon: 'fa-brands fa-css3-alt', color: '#1572b6' },
    { name: 'MongoDB', icon: 'fa-solid fa-database', color: '#47a248' },
    { name: 'PostgreSQL', icon: 'fa-solid fa-database', color: '#336791' },
    { name: 'Linux', icon: 'fa-brands fa-linux', color: '#fcc624' },
    { name: 'VS Code', icon: 'fa-solid fa-code', color: '#007acc' },
    { name: 'Figma', icon: 'fa-brands fa-figma', color: '#f24e1e' },
    { name: 'AWS', icon: 'fa-brands fa-aws', color: '#ff9900' },
];

// ==================== Projects ====================
const PROJECTS = [
    {
        title: { 'zh-CN': '智能任务管理', en: 'Smart Task Manager' },
        desc: {
            'zh-CN': '一个基于 AI 的智能任务管理应用，支持自然语言创建任务、自动优先级排序和团队协作。',
            en: 'An AI-powered smart task management app with natural language task creation, automatic priority sorting, and team collaboration.'
        },
        tags: ['React', 'Node.js', 'AI', 'Web'],
        category: 'web',
        icon: 'fa-solid fa-tasks',
        github: '#',
        demo: '#',
    },
    {
        title: { 'zh-CN': '代码片段分享平台', en: 'Code Snippet Share' },
        desc: {
            'zh-CN': '简洁优雅的代码片段分享平台，支持语法高亮、一键复制和多语言。',
            en: 'A clean and elegant code snippet sharing platform with syntax highlighting, one-click copy, and multi-language support.'
        },
        tags: ['Vue.js', 'TypeScript', 'Web'],
        category: 'web',
        icon: 'fa-solid fa-code',
        github: '#',
        demo: '#',
    },
    {
        title: { 'zh-CN': 'DevOps 监控仪表盘', en: 'DevOps Monitor Dashboard' },
        desc: {
            'zh-CN': '实时监控服务器状态、应用性能和日志的 DevOps 仪表盘工具。',
            en: 'A DevOps dashboard tool for real-time monitoring of server status, application performance, and logs.'
        },
        tags: ['Python', 'Docker', 'Tool'],
        category: 'tool',
        icon: 'fa-solid fa-chart-line',
        github: '#',
        demo: '#',
    },
    {
        title: { 'zh-CN': 'AI 聊天助手', en: 'AI Chat Assistant' },
        desc: {
            'zh-CN': '基于大语言模型的智能聊天助手，支持多轮对话、上下文记忆和插件扩展。',
            en: 'An intelligent chat assistant based on large language models with multi-turn dialogue, context memory, and plugin extensions.'
        },
        tags: ['Python', 'AI', 'LLM'],
        category: 'ai',
        icon: 'fa-solid fa-robot',
        github: '#',
        demo: '#',
    },
    {
        title: { 'zh-CN': '个人博客系统', en: 'Personal Blog System' },
        desc: {
            'zh-CN': '支持 Markdown 编辑、标签分类、全文搜索的现代化个人博客系统。',
            en: 'A modern personal blog system with Markdown editing, tag classification, and full-text search.'
        },
        tags: ['Next.js', 'TypeScript', 'Web'],
        category: 'web',
        icon: 'fa-solid fa-blog',
        github: '#',
        demo: '#',
    },
    {
        title: { 'zh-CN': 'CLI 脚手架工具', en: 'CLI Scaffold Tool' },
        desc: {
            'zh-CN': '快速生成项目模板的命令行工具，支持自定义模板和交互式配置。',
            en: 'A CLI tool for quickly generating project templates with custom templates and interactive configuration.'
        },
        tags: ['Node.js', 'Tool', 'CLI'],
        category: 'tool',
        icon: 'fa-solid fa-terminal',
        github: '#',
        demo: '#',
    },
];

// ==================== Experience ====================
const EXPERIENCES = [
    {
        title: { 'zh-CN': '高级前端工程师', en: 'Senior Frontend Engineer' },
        company: { 'zh-CN': '某科技公司', en: 'Tech Company' },
        date: { 'zh-CN': '2024 - 至今', en: '2024 - Present' },
        desc: {
            'zh-CN': '负责核心产品的前端架构设计与开发，推动团队技术升级和代码质量改进。',
            en: 'Responsible for frontend architecture design and development of core products, driving team technology upgrades and code quality improvements.'
        }
    },
    {
        title: { 'zh-CN': '全栈开发者', en: 'Full-Stack Developer' },
        company: { 'zh-CN': '某互联网初创公司', en: 'Internet Startup' },
        date: { 'zh-CN': '2022 - 2024', en: '2022 - 2024' },
        desc: {
            'zh-CN': '从零搭建产品后端服务与前端应用，参与需求分析、技术选型到上线运维全流程。',
            en: 'Built backend services and frontend applications from scratch, participated in the full process from requirements analysis and technology selection to deployment and operations.'
        }
    },
    {
        title: { 'zh-CN': '初级开发者', en: 'Junior Developer' },
        company: { 'zh-CN': '某软件公司', en: 'Software Company' },
        date: { 'zh-CN': '2020 - 2022', en: '2020 - 2022' },
        desc: {
            'zh-CN': '参与 Web 应用程序开发与维护，学习并实践敏捷开发流程和团队协作工具。',
            en: 'Participated in web application development and maintenance, learned and practiced agile development processes and team collaboration tools.'
        }
    }
];
