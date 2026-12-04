document.addEventListener("DOMContentLoaded", () => {

    // =========================================================
    // 1. TOP SCROLL PROGRESS BAR & STICKY NAV SHADOW
    // =========================================================
    const scrollProgress = document.getElementById("scrollProgress");
    const topNav = document.getElementById("topNav");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (scrollProgress) scrollProgress.style.width = `${scrolled}%`;

        if (topNav) {
            if (scrollTop > 30) topNav.classList.add("scrolled");
            else topNav.classList.remove("scrolled");
        }
    });

    // =========================================================
    // 2. MOBILE MENU & "MORE" DROPDOWN NAVIGATION
    // =========================================================
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    const navMoreDropdown = document.getElementById("navMoreDropdown");
    const navMoreBtn = document.getElementById("navMoreBtn");

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("open");
            const icon = mobileMenuBtn.querySelector("i");
            if (icon) {
                icon.className = navLinks.classList.contains("open") ? "fa-solid fa-xmark" : "fa-solid fa-bars";
            }
        });
    }

    if (navMoreBtn && navMoreDropdown) {
        navMoreBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = navMoreDropdown.classList.toggle("open");
            navMoreBtn.setAttribute("aria-expanded", String(isOpen));
        });

        document.addEventListener("click", (e) => {
            if (!navMoreDropdown.contains(e.target)) {
                navMoreDropdown.classList.remove("open");
                navMoreBtn.setAttribute("aria-expanded", "false");
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                navMoreDropdown.classList.remove("open");
                navMoreBtn.setAttribute("aria-expanded", "false");
            }
        });
    }

    if (navLinks) {
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                if (navMoreDropdown) navMoreDropdown.classList.remove("open");
                if (navMoreBtn) navMoreBtn.setAttribute("aria-expanded", "false");
                const icon = mobileMenuBtn?.querySelector("i");
                if (icon) icon.className = "fa-solid fa-bars";
            });
        });
    }

    // =========================================================
    // 3. CUSTOM CURSOR AURA + CARD SPOTLIGHT + HERO PARALLAX
    // =========================================================
    const cursorAura = document.getElementById("cursorGoldAura");
    const heroStage = document.getElementById("heroPortraitStage");
    const floatingBadges = document.querySelectorAll(".floating-hero-badge");

    window.addEventListener("mousemove", (e) => {
        if (cursorAura) {
            cursorAura.style.left = `${e.clientX}px`;
            cursorAura.style.top = `${e.clientY}px`;
        }

        if (heroStage && window.innerWidth > 992) {
            const rect = heroStage.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const relX = (e.clientX / window.innerWidth - 0.5) * 2;
                const relY = (e.clientY / window.innerHeight - 0.5) * 2;
                floatingBadges.forEach(badge => {
                    const depth = parseFloat(badge.getAttribute("data-depth")) || 15;
                    badge.style.transform = `translate3d(${relX * depth}px, ${relY * depth}px, 0)`;
                });
            }
        }
    });

    document.querySelectorAll(".spotlight-card").forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });

    // =========================================================
    // 4. FLOATING JEWEL & CHAMPAGNE SPARKLES CANVAS
    // =========================================================
    const sparkleCanvas = document.getElementById("goldSparkleCanvas");
    if (sparkleCanvas) {
        const ctx = sparkleCanvas.getContext("2d");
        let sparkles = [];
        const palette = [
            [212, 154, 42],  // Gold
            [30, 107, 123],  // Sapphire
            [200, 75, 49],   // Copper
            [27, 122, 92]    // Emerald
        ];

        function resizeCanvas() {
            sparkleCanvas.width = window.innerWidth;
            sparkleCanvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        for (let i = 0; i < 42; i++) {
            const rgb = palette[i % palette.length];
            sparkles.push({
                x: Math.random() * sparkleCanvas.width,
                y: Math.random() * sparkleCanvas.height,
                r: Math.random() * 2.1 + 0.8,
                speedY: -(Math.random() * 0.32 + 0.1),
                speedX: (Math.random() - 0.5) * 0.2,
                alpha: Math.random() * 0.45 + 0.15,
                rgb
            });
        }

        function animateSparkles() {
            ctx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
            sparkles.forEach(p => {
                p.y += p.speedY;
                p.x += p.speedX;
                if (p.y < -10) {
                    p.y = sparkleCanvas.height + 10;
                    p.x = Math.random() * sparkleCanvas.width;
                }
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.rgb[0]}, ${p.rgb[1]}, ${p.rgb[2]}, ${p.alpha})`;
                ctx.fill();
            });
            requestAnimationFrame(animateSparkles);
        }
        animateSparkles();
    }

    // =========================================================
    // 5. HERO TYPEWRITER TEXT ROTATION
    // =========================================================
    const heroRotatingEl = document.getElementById("rotating-text");
    const heroPhrases = [
        "Problem Solver & Competitive Programmer",
        "Algorithms & Data Structures Enthusiast",
        "Full-Stack Java & Next.js Builder",
        "Exploring AI & Machine Learning"
    ];

    if (heroRotatingEl) {
        let pIndex = 0;
        let cIndex = 0;
        let isDeleting = false;

        function typeHeroPhrase() {
            const currentPhrase = heroPhrases[pIndex];
            if (!isDeleting) {
                heroRotatingEl.textContent = currentPhrase.substring(0, cIndex + 1);
                cIndex++;
                if (cIndex === currentPhrase.length) {
                    isDeleting = true;
                    setTimeout(typeHeroPhrase, 2100);
                    return;
                }
            } else {
                heroRotatingEl.textContent = currentPhrase.substring(0, cIndex - 1);
                cIndex--;
                if (cIndex === 0) {
                    isDeleting = false;
                    pIndex = (pIndex + 1) % heroPhrases.length;
                }
            }
            setTimeout(typeHeroPhrase, isDeleting ? 35 : 68);
        }
        setTimeout(typeHeroPhrase, 600);
    }

    // =========================================================
    // 6. SCROLL REVEAL & 400+ COUNTER ANIMATION
    // =========================================================
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");

                const counterEl = entry.target.querySelector(".problems-counter-val");
                if (counterEl && !counterEl.dataset.counted) {
                    counterEl.dataset.counted = "true";
                    let val = 0;
                    const target = 400;
                    const timer = setInterval(() => {
                        val += 12;
                        if (val >= target) {
                            counterEl.textContent = "400+";
                            clearInterval(timer);
                        } else {
                            counterEl.textContent = `${val}+`;
                        }
                    }, 28);
                }

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // =========================================================
    // 7. WHAT I WORK WITH: ORBITING TECH MATRIX
    // =========================================================
    const techData = {
        cpp: {
            title: "C++",
            category: "CORE LANGUAGE & CP",
            icon: '<i class="fa-solid fa-code"></i>',
            desc: "Building strong foundations in problem solving, data structures, algorithms, and competitive programming using C++.",
            tags: ["OOP", "Pointers", "Memory Mgmt", "STL"],
            proficiency: 92,
            color: "#b87a14"
        },
        java: {
            title: "Java",
            category: "ENTERPRISE & SPRING BOOT",
            icon: '<i class="fa-brands fa-java"></i>',
            desc: "Developing scalable backend architectures with Java 21, Spring Boot, JWT security, and solid object-oriented design patterns.",
            tags: ["Java 21", "Spring Boot", "OOP", "PostgreSQL"],
            proficiency: 86,
            color: "#c84b31"
        },
        dsa: {
            title: "Data Structures & Algorithms",
            category: "COMPUTER SCIENCE CORE",
            icon: '<i class="fa-solid fa-diagram-project"></i>',
            desc: "Engineering efficient solutions using Trees, Graphs, Shortest Paths (Dijkstra, MST), Dynamic Programming, and Complexity Analysis.",
            tags: ["Trees & Graphs", "Dijkstra / MST", "DP", "Big-O"],
            proficiency: 90,
            color: "#1b7a5c"
        },
        python: {
            title: "Python",
            category: "SCRIPTING & AI EXPLORATION",
            icon: '<i class="fa-brands fa-python"></i>',
            desc: "Exploring Python for fast algorithmic prototyping, automation workflows, and machine learning foundations.",
            tags: ["Scripting", "Automation", "Data Processing", "ML Ready"],
            proficiency: 78,
            color: "#d49a2a"
        },
        cp: {
            title: "Competitive Programming",
            category: "ONLINE JUDGES & CONTESTS",
            icon: '<i class="fa-solid fa-trophy"></i>',
            desc: "400+ algorithmic problems solved across Codeforces, LeetCode, Beecrowd, HackerRank, and Vjudge under timed contest conditions.",
            tags: ["Codeforces", "LeetCode", "Greedy", "Graph Theory"],
            proficiency: 90,
            color: "#a83246"
        },
        webdev: {
            title: "Web Development",
            category: "FULL-STACK INTERACTIVE UI",
            icon: '<i class="fa-solid fa-globe"></i>',
            desc: "Crafting modern full-stack web experiences with React, Next.js, TypeScript, Vite, and bespoke animated frontends.",
            tags: ["React", "Next.js", "TypeScript", "Modern CSS"],
            proficiency: 84,
            color: "#1e6b7b"
        },
        ai: {
            title: "Artificial Intelligence",
            category: "INTELLIGENT SYSTEMS",
            icon: '<i class="fa-solid fa-brain"></i>',
            desc: "Exploring search heuristics, logic modeling, and intelligent agent architectures to bridge algorithms with smart systems.",
            tags: ["Heuristics", "A* Search", "Decision Trees", "Logic"],
            proficiency: 72,
            color: "#734488"
        },
        ml: {
            title: "Machine Learning",
            category: "PREDICTIVE MODELING",
            icon: '<i class="fa-solid fa-robot"></i>',
            desc: "Building the statistical and mathematical foundation to train, evaluate, and deploy predictive machine learning models.",
            tags: ["Linear Algebra", "Regression", "Classification", "Scikit-Learn"],
            proficiency: 68,
            color: "#b54865"
        }
    };

    const orbitNodes = document.querySelectorAll(".ss-node");
    const orbitContainer = document.getElementById("orbit-container");
    const activeLine = document.getElementById("tech-active-line");
    const panelIcon = document.getElementById("panel-icon");
    const panelTitle = document.getElementById("panel-title");
    const panelCategory = document.getElementById("panel-category");
    const panelProfText = document.getElementById("panel-prof-text");
    const panelDesc = document.getElementById("panel-desc");
    const panelTags = document.getElementById("panel-tags");
    const panelProfFill = document.getElementById("panel-prof-fill");

    function updateTechPanel(id) {
        const data = techData[id];
        if (!data) return;

        if (panelIcon) {
            panelIcon.innerHTML = data.icon;
            panelIcon.style.color = data.color;
            panelIcon.style.borderColor = data.color;
        }
        if (panelTitle) panelTitle.textContent = data.title;
        if (panelCategory) {
            panelCategory.textContent = data.category;
            panelCategory.style.color = data.color;
        }
        if (panelProfText) panelProfText.textContent = `${data.proficiency}%`;
        if (panelDesc) panelDesc.textContent = data.desc;
        if (panelTags) {
            panelTags.innerHTML = data.tags.map(tag => `<span>${tag}</span>`).join("");
        }
        if (panelProfFill) {
            panelProfFill.style.width = `${data.proficiency}%`;
            panelProfFill.style.background = `linear-gradient(90deg, ${data.color}, #f3c669)`;
        }
        if (activeLine) {
            activeLine.setAttribute("stroke", data.color);
        }
    }

    orbitNodes.forEach(node => {
        node.addEventListener("click", () => {
            orbitNodes.forEach(n => n.classList.remove("active"));
            node.classList.add("active");
            updateTechPanel(node.getAttribute("data-id"));
        });
    });

    updateTechPanel("cpp");

    function updateOrbitBeam() {
        const activeNode = document.querySelector(".ss-node.active");
        if (activeNode && orbitContainer && activeLine) {
            const containerRect = orbitContainer.getBoundingClientRect();
            const nodeRect = activeNode.getBoundingClientRect();
            if (containerRect.width > 0) {
                const centerX = containerRect.width / 2;
                const centerY = containerRect.height / 2;
                const nodeX = (nodeRect.left - containerRect.left) + (nodeRect.width / 2);
                const nodeY = (nodeRect.top - containerRect.top) + (nodeRect.height / 2);

                activeLine.setAttribute("x1", centerX);
                activeLine.setAttribute("y1", centerY);
                activeLine.setAttribute("x2", nodeX);
                activeLine.setAttribute("y2", nodeY);
            }
        }
        requestAnimationFrame(updateOrbitBeam);
    }
    requestAnimationFrame(updateOrbitBeam);

    // =========================================================
    // 8. THE JOURNEY: SCROLL-DRIVEN SVG GOLDEN PATH
    // =========================================================
    const journeyMap = document.getElementById("journeyMap");
    const journeyPathGlow = document.getElementById("journeyPathGlow");
    const milestones = document.querySelectorAll(".journey-milestone");

    if (journeyMap && journeyPathGlow) {
        const pathLength = journeyPathGlow.getTotalLength();
        journeyPathGlow.style.strokeDasharray = pathLength;
        journeyPathGlow.style.strokeDashoffset = pathLength;

        function animateJourneyOnScroll() {
            const rect = journeyMap.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            let progress = (windowHeight * 0.72 - rect.top) / (rect.height + windowHeight * 0.25);
            progress = Math.max(0, Math.min(1, progress));

            journeyPathGlow.style.strokeDashoffset = pathLength * (1 - progress);

            milestones.forEach((m, index) => {
                const threshold = index / Math.max(1, milestones.length - 0.5);
                if (progress >= threshold - 0.05) {
                    m.classList.add("active");
                }
            });
        }

        window.addEventListener("scroll", animateJourneyOnScroll);
        animateJourneyOnScroll();
    }

    // =========================================================
    // 9. INTERACTIVE TERMINAL + DIJKSTRA VISUALIZER
    // =========================================================
    const terminalInput = document.getElementById("terminalInput");
    const interactiveHistory = document.getElementById("interactiveHistory");
    const terminalBody = document.getElementById("terminalOutput");

    const terminalCommands = {
        help: "Commands: help | whoami | skills | projects | contact | clear | ls | cat about.txt | cat skills.json | run bubble | run dijkstra | open skills | open projects | open lab | open memory | open contact | theme gold | theme royal",
        whoami: "Abu Sadid — B.Sc. CSE Undergraduate @ Daffodil International University",
        skills: "Core: C++, Java 21 (Spring Boot), DSA, Next.js, React, Python, PostgreSQL, AI/ML",
        projects: "1. Confused Bank PLC  |  2. EverMate-Care  |  3. Campus Cable Planner  |  4. Land Management  |  5. HomeWise",
        contact: "Email: abusadid01@gmail.com | GitHub: @Sadid-Tasin | Codeforces: @SadidTasin"
    };

    function runTerminalCmd(rawCmd) {
        const cmd = rawCmd.trim().toLowerCase();
        if (!cmd || !interactiveHistory) return;

        if (cmd === "clear") {
            interactiveHistory.innerHTML = "";
            return;
        }

        const cmdLine = document.createElement("div");
        cmdLine.className = "terminal-line";
        cmdLine.innerHTML = `<span class="prompt">$</span> <span class="cmd">${rawCmd}</span>`;
        interactiveHistory.appendChild(cmdLine);

        const respLine = document.createElement("div");
        respLine.className = "terminal-line response";

        if (terminalCommands[cmd]) {
            respLine.textContent = terminalCommands[cmd];
        } else {
            respLine.textContent = `Command not found: '${cmd}'. Type 'help' to see available commands.`;
        }

        interactiveHistory.appendChild(respLine);
        if (terminalBody) terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    if (terminalInput) {
        terminalInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                runTerminalCmd(terminalInput.value);
                terminalInput.value = "";
            }
        });
    }

    document.querySelectorAll(".cmd-pill").forEach(pill => {
        pill.addEventListener("click", () => {
            runTerminalCmd(pill.getAttribute("data-cmd"));
        });
    });

    // Dijkstra Animated Graph Loop
    const pathPolyline = document.getElementById("animatedPathPolyline");
    const dataPulse = document.getElementById("algoDataPulse");
    const statusBadge = document.getElementById("pathStatusBadge");
    const successLabel = document.getElementById("pathSuccessLabel");
    const gStart = document.querySelector(".node-start");
    const gA = document.querySelector(".node-a");
    const gB = document.querySelector(".node-b");
    const gC = document.querySelector(".node-c");
    const gTarget = document.querySelector(".node-target");

    if (pathPolyline && dataPulse) {
        const polyLength = pathPolyline.getTotalLength();
        pathPolyline.style.strokeDasharray = polyLength;
        pathPolyline.style.strokeDashoffset = polyLength;

        function runDijkstraLoop() {
            [gStart, gA, gB, gC, gTarget].forEach(n => {
                if (n) n.classList.remove("active-node", "visited-node");
            });
            pathPolyline.style.transition = "none";
            pathPolyline.style.strokeDashoffset = polyLength;
            dataPulse.setAttribute("opacity", "0");
            if (successLabel) successLabel.style.opacity = "0";

            if (statusBadge) {
                statusBadge.textContent = "EXPLORING NODES...";
                statusBadge.style.color = "#9e6b14";
                statusBadge.style.background = "rgba(212, 154, 42, 0.16)";
            }

            setTimeout(() => { if (gStart) gStart.classList.add("active-node"); }, 350);
            setTimeout(() => { if (gA) gA.classList.add("visited-node"); }, 850);
            setTimeout(() => { if (gB) gB.classList.add("active-node"); }, 1350);
            setTimeout(() => { if (gC) gC.classList.add("active-node"); }, 1850);

            setTimeout(() => {
                if (gTarget) gTarget.classList.add("active-node");
                pathPolyline.style.transition = "stroke-dashoffset 1.3s ease-in-out";
                pathPolyline.style.strokeDashoffset = "0";
                dataPulse.setAttribute("opacity", "1");

                let startTime = null;
                function animateDot(ts) {
                    if (!startTime) startTime = ts;
                    const p = Math.min((ts - startTime) / 1300, 1);
                    const pt = pathPolyline.getPointAtLength(p * polyLength);
                    dataPulse.setAttribute("cx", pt.x);
                    dataPulse.setAttribute("cy", pt.y);
                    if (p < 1) requestAnimationFrame(animateDot);
                }
                requestAnimationFrame(animateDot);

                if (statusBadge) {
                    statusBadge.textContent = "PATH OPTIMIZED";
                    statusBadge.style.color = "#1b7a5c";
                    statusBadge.style.background = "rgba(27, 122, 92, 0.16)";
                }
                if (successLabel) successLabel.style.opacity = "1";
            }, 2300);

            setTimeout(runDijkstraLoop, 6000);
        }

        runDijkstraLoop();
    }

    // =========================================================
    // 10. CURRENTLY EXPLORING: INTERACTIVE SPLIT SWITCHER
    // =========================================================
    const exploreData = {
        ai: {
            icon: "fa-solid fa-brain",
            title: "Artificial Intelligence",
            desc: "Exploring the core concepts behind intelligent systems, search algorithms, and heuristic problem-solving models.",
            tags: ["Heuristics", "Search Algorithms", "Logic Models"]
        },
        ml: {
            icon: "fa-solid fa-robot",
            title: "Machine Learning",
            desc: "Understanding mathematical foundations, feature engineering, regression, and classification pipelines.",
            tags: ["Linear Algebra", "Supervised Learning", "Model Evaluation"]
        },
        dsa: {
            icon: "fa-solid fa-diagram-project",
            title: "Advanced DSA",
            desc: "Mastering Segment Trees, Graph Shortest Paths, Dynamic Programming optimizations, and greedy heuristics.",
            tags: ["Graph Theory", "Dynamic Programming", "Trees"]
        },
        python: {
            icon: "fa-brands fa-python",
            title: "Python",
            desc: "Leveraging Python for algorithmic prototyping, clean data workflows, and machine learning toolkits.",
            tags: ["NumPy", "Pandas", "Automation"]
        },
        web: {
            icon: "fa-solid fa-globe",
            title: "Web Development",
            desc: "Designing expressive full-stack interfaces with React, Next.js, TypeScript, and fluid CSS architecture.",
            tags: ["Next.js", "React", "TypeScript", "UI Motion"]
        },
        java: {
            icon: "fa-brands fa-java",
            title: "Java OOP & Spring Boot",
            desc: "Building clean enterprise REST APIs, relational schemas, JWT authentication, and scalable backend services.",
            tags: ["Java 21", "Spring Security", "REST APIs"]
        }
    };

    const exploreItems = document.querySelectorAll(".explore-item");
    const expIcon = document.getElementById("exp-icon");
    const expTitle = document.getElementById("exp-title");
    const expDesc = document.getElementById("exp-desc");
    const expTags = document.getElementById("exp-tags");

    exploreItems.forEach(item => {
        item.addEventListener("click", () => {
            exploreItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
            const data = exploreData[item.getAttribute("data-exp")];
            if (!data) return;

            if (expIcon) expIcon.className = data.icon;
            if (expTitle) expTitle.textContent = data.title;
            if (expDesc) expDesc.textContent = data.desc;
            if (expTags) expTags.innerHTML = data.tags.map(t => `<span>${t}</span>`).join("");
        });
    });

    // =========================================================
    // 11. ONE-CLICK EMAIL COPY + ROYAL TOAST NOTIFICATION
    // =========================================================
    const copyEmailCard = document.getElementById("copyEmailCard");
    const toastNotification = document.getElementById("toastNotification");

    if (copyEmailCard && toastNotification) {
        copyEmailCard.addEventListener("click", (e) => {
            e.preventDefault();
            navigator.clipboard.writeText("abusadid01@gmail.com").then(() => {
                toastNotification.classList.add("show");
                setTimeout(() => toastNotification.classList.remove("show"), 3200);
            }).catch(() => {
                window.location.href = "mailto:abusadid01@gmail.com";
            });
        });
    }

});

// =====================================================================
// UPGRADE SUITE (3D Studio, Multicolor Algo Lab, Animated Memory Wall,
// Project X-Ray, Terminal 2.0)
// =====================================================================
(() => {
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
    const load = (id, src) => new Promise((ok, no) => {
        if ($(`#${id}`)) return ok();
        const s = document.createElement('script');
        s.id = id;
        s.src = src;
        s.onload = ok;
        s.onerror = no;
        document.head.appendChild(s);
    });

    // ===================== 1. REDESIGNED 3D DIGITAL IDENTITY =====================
    (() => {
        const box = $('#idScene'), info = $('#idInfo'), fb = $('#idFallback'), wrap = $('#idWrap');
        if (!box) return;

        const SKILLS = [
            { id: 'cpp', n: 'C++', c: 'Core Language & CP', d: 'Strong foundations in problem solving, data structures, algorithms, and competitive programming.', p: 92, col: '#b87a14', ic: 'fa-solid fa-code', tags: ['OOP', 'Pointers', 'STL'] },
            { id: 'java', n: 'Java', c: 'Enterprise & Spring Boot', d: 'Scalable backend systems with Java 21, Spring Boot, JWT security, and OOP design.', p: 86, col: '#c84b31', ic: 'fa-brands fa-java', tags: ['Java 21', 'Spring Boot', 'PostgreSQL'] },
            { id: 'dsa', n: 'DSA', c: 'Computer Science Core', d: 'Trees, Graphs, Shortest Paths (Dijkstra, MST), Dynamic Programming, and Big-O optimization.', p: 90, col: '#1b7a5c', ic: 'fa-solid fa-diagram-project', tags: ['Graphs', 'Dijkstra', 'DP'] },
            { id: 'python', n: 'Python', c: 'Scripting & AI Ready', d: 'Fast algorithmic prototyping, automation workflows, and machine learning foundations.', p: 78, col: '#d49a2a', ic: 'fa-brands fa-python', tags: ['NumPy', 'Automation', 'ML'] },
            { id: 'cp', n: 'Comp. Prog', c: '400+ Problems Solved', d: 'Active across Codeforces, LeetCode, Beecrowd, HackerRank, and Vjudge timed contests.', p: 90, col: '#a83246', ic: 'fa-solid fa-trophy', tags: ['Codeforces', 'LeetCode', 'Greedy'] },
            { id: 'webdev', n: 'Web Dev', c: 'Full-Stack Interactive UI', d: 'Modern interactive applications with React, Next.js, TypeScript, and Vite.', p: 84, col: '#1e6b7b', ic: 'fa-solid fa-globe', tags: ['React', 'Next.js', 'TypeScript'] },
            { id: 'ai', n: 'AI', c: 'Intelligent Systems', d: 'Exploring search heuristics, logic models, and intelligent agent architectures.', p: 72, col: '#734488', ic: 'fa-solid fa-brain', tags: ['Heuristics', 'A* Search', 'Logic'] },
            { id: 'ml', n: 'ML', c: 'Predictive Modeling', d: 'Building statistical & mathematical foundations for regression and classification models.', p: 68, col: '#b54865', ic: 'fa-solid fa-robot', tags: ['Linear Algebra', 'Regression', 'Scikit-Learn'] }
        ];

        let motion = !reduced(), vis = true, reset = () => { }, on = false;

        $('#idMotion').onclick = e => {
            motion = !motion;
            e.currentTarget.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> Motion: ${motion ? 'On' : 'Off'}`;
        };
        $('#idReset').onclick = () => reset();
        $('#idFull').onclick = () => document.fullscreenElement ? document.exitFullscreen() : wrap.requestFullscreen?.();
        $('#idSkills').onclick = () => $('#tech-stack')?.scrollIntoView({ behavior: 'smooth' });
        $('#idProjects').onclick = () => $('#works')?.scrollIntoView({ behavior: 'smooth' });

        function renderPicked(s) {
            info.innerHTML = `
                <div class="id-picked-grid">
                    <div class="id-picked-left">
                        <div class="id-picked-badge" style="background:linear-gradient(135deg,${s.col},#f3c669)">
                            <i class="${s.ic}"></i>
                        </div>
                        <div>
                            <span class="id-picked-meta" style="color:${s.col}">${esc(s.c)} &bull; ${s.p}% MASTERY</span>
                            <h4 class="id-picked-title">${esc(s.n)}</h4>
                            <p class="id-picked-desc">${esc(s.d)}</p>
                        </div>
                    </div>
                    <div class="id-picked-tags">
                        ${s.tags.map(t => `<span>${esc(t)}</span>`).join('')}
                    </div>
                </div>`;
        }

        const makePillLabel = (txt, accentColor) => {
            const c = document.createElement('canvas');
            c.width = 280;
            c.height = 76;
            const g = c.getContext('2d');

            // Frosted ivory rounded pill with jewel border
            const r = 28, x = 14, y = 12, w = 252, h = 52;
            g.beginPath();
            g.moveTo(x + r, y);
            g.arcTo(x + w, y, x + w, y + h, r);
            g.arcTo(x + w, y + h, x, y + h, r);
            g.arcTo(x, y + h, x, y, r);
            g.arcTo(x, y, x + w, y, r);
            g.closePath();
            g.fillStyle = 'rgba(255, 253, 249, 0.94)';
            g.fill();
            g.lineWidth = 3;
            g.strokeStyle = accentColor;
            g.stroke();

            // Colored dot
            g.beginPath();
            g.arc(x + 26, y + h / 2, 7, 0, Math.PI * 2);
            g.fillStyle = accentColor;
            g.fill();

            // Crisp dark espresso text
            g.font = '700 25px "JetBrains Mono", monospace';
            g.fillStyle = '#1a1410';
            g.textAlign = 'left';
            g.textBaseline = 'middle';
            g.fillText(txt, x + 44, y + h / 2 + 1);

            const sp = new THREE.Sprite(new THREE.SpriteMaterial({
                map: new THREE.CanvasTexture(c),
                transparent: true,
                depthTest: false
            }));
            sp.scale.set(1.65, 0.45, 1);
            return sp;
        };

        const boot = async () => {
            if (on) return;
            on = true;
            try {
                await load('three-js', 'https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js');
                const T = window.THREE;
                if (!T) throw 0;

                const ren = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
                ren.setPixelRatio(Math.min(devicePixelRatio, 2));
                ren.setClearColor(0x000000, 0);
                ren.toneMapping = T.ACESFilmicToneMapping;
                ren.toneMappingExposure = 1.15;
                box.appendChild(ren.domElement);

                const sc = new T.Scene();
                const cam = new T.PerspectiveCamera(44, 1, 0.1, 100);
                cam.position.set(0, 1.35, 7.6);
                cam.lookAt(0, 0, 0);

                // Warm luxury studio 3-point lighting
                sc.add(new T.AmbientLight(0xfffaf0, 0.95));
                const keyLight = new T.DirectionalLight(0xffe8b6, 1.6);
                keyLight.position.set(5, 7, 6);
                sc.add(keyLight);

                const fillLight = new T.PointLight(0x1e6b7b, 1.3, 18);
                fillLight.position.set(-6, 2, 4);
                sc.add(fillLight);

                const rimLight = new T.PointLight(0xc84b31, 1.2, 18);
                rimLight.position.set(4, -4, -4);
                sc.add(rimLight);

                const root = new T.Group();
                sc.add(root);

                // Faceted Crystal-Gold Core
                const coreGeo = new T.IcosahedronGeometry(1.18, 1);
                const coreMat = new T.MeshPhysicalMaterial({
                    color: 0xe6b450,
                    emissive: 0x6b3e0a,
                    emissiveIntensity: 0.25,
                    metalness: 0.72,
                    roughness: 0.18,
                    clearcoat: 1.0,
                    clearcoatRoughness: 0.12,
                    flatShading: true
                });
                const core = new T.Mesh(coreGeo, coreMat);
                root.add(core);

                // Shimmering Outer Geodesic Wireframe Cage
                const cage = new T.Mesh(
                    new T.IcosahedronGeometry(1.48, 1),
                    new T.MeshBasicMaterial({ color: 0xb87a14, wireframe: true, transparent: true, opacity: 0.28 })
                );
                root.add(cage);

                // Dual Tilted Metallic Orbital Rings (Gold + Sapphire-Teal)
                const ringGold = new T.Mesh(
                    new T.TorusGeometry(2.55, 0.028, 16, 120),
                    new T.MeshStandardMaterial({ color: 0xd49a2a, metalness: 0.85, roughness: 0.22 })
                );
                ringGold.rotation.x = Math.PI / 2.25;
                root.add(ringGold);

                const ringTeal = new T.Mesh(
                    new T.TorusGeometry(3.25, 0.02, 16, 120),
                    new T.MeshStandardMaterial({ color: 0x1e6b7b, metalness: 0.75, roughness: 0.28, transparent: true, opacity: 0.55 })
                );
                ringTeal.rotation.set(Math.PI / 2.8, 0.35, 0);
                root.add(ringTeal);

                // Multicolor Orbiting Jewel Skill Nodes
                const hits = [], nodes = [];
                SKILLS.forEach((s, i) => {
                    const g = new T.Group();
                    const gemColor = new T.Color(s.col);

                    // Faceted jewel octahedron/dodecahedron
                    const gem = new T.Mesh(
                        new T.OctahedronGeometry(0.32, 1),
                        new T.MeshPhysicalMaterial({
                            color: gemColor,
                            emissive: gemColor,
                            emissiveIntensity: 0.22,
                            metalness: 0.35,
                            roughness: 0.15,
                            clearcoat: 1.0
                        })
                    );
                    gem.userData = { skill: s, group: g, baseColor: gemColor };

                    // Subtle gold halo ring around each gem
                    const halo = new T.Mesh(
                        new T.TorusGeometry(0.45, 0.016, 10, 48),
                        new T.MeshBasicMaterial({ color: gemColor, transparent: true, opacity: 0.45 })
                    );
                    halo.rotation.x = Math.PI / 2.4;

                    const lb = makePillLabel(s.n, s.col);
                    lb.position.y = 0.68;

                    g.add(gem, halo, lb);
                    g.userData = {
                        a: i * Math.PI * 2 / SKILLS.length,
                        r: i % 2 ? 3.25 : 2.55,
                        y: (i % 3 - 1) * 0.52,
                        sp: i % 2 ? 0.22 : -0.28,
                        gem,
                        halo
                    };
                    root.add(g);
                    hits.push(gem);
                    nodes.push(g);
                });

                // Floating Multicolor Light Motes
                const motesCount = 90;
                const pos = new Float32Array(motesCount * 3);
                const cols = new Float32Array(motesCount * 3);
                const motePalette = [new T.Color('#d49a2a'), new T.Color('#1e6b7b'), new T.Color('#c84b31'), new T.Color('#1b7a5c')];
                for (let i = 0; i < motesCount; i++) {
                    const r = 2.0 + Math.random() * 4.0;
                    const th = Math.random() * Math.PI * 2;
                    const ph = Math.acos(2 * Math.random() - 1);
                    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
                    pos[i * 3 + 1] = r * Math.cos(ph) * 0.6;
                    pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
                    const mc = motePalette[i % motePalette.length];
                    cols[i * 3] = mc.r;
                    cols[i * 3 + 1] = mc.g;
                    cols[i * 3 + 2] = mc.b;
                }
                const ptsGeo = new T.BufferGeometry();
                ptsGeo.setAttribute('position', new T.BufferAttribute(pos, 3));
                ptsGeo.setAttribute('color', new T.BufferAttribute(cols, 3));
                const pts = new T.Points(ptsGeo, new T.PointsMaterial({ size: 0.065, vertexColors: true, transparent: true, opacity: 0.72 }));
                root.add(pts);

                // Orbit & Pick Controls
                let rx = 0.14, ry = 0, tx = 0.14, ty = 0, drag = false, px = 0, py = 0, moved = 0, picked = null;
                reset = () => {
                    tx = 0.14; ty = 0; picked = null;
                    hits.forEach(m => { m.scale.setScalar(1); m.material.emissiveIntensity = 0.22; });
                    info.innerHTML = `<div class="id-info-empty"><div class="id-info-icon"><i class="fa-solid fa-gem"></i></div><div><h4>Inspect a 3D Skill Node</h4><p>Click any orbiting gem inside the 3D constellation above to view its mastery level, focus area, and tech tags.</p></div></div>`;
                };

                const ray = new T.Raycaster(), pt = new T.Vector2();
                const el = ren.domElement;

                const getHit = (clientX, clientY) => {
                    const b = el.getBoundingClientRect();
                    pt.x = (clientX - b.left) / b.width * 2 - 1;
                    pt.y = -(clientY - b.top) / b.height * 2 + 1;
                    ray.setFromCamera(pt, cam);
                    return ray.intersectObjects(hits)[0] || null;
                };

                el.onpointerdown = e => {
                    drag = true; px = e.clientX; py = e.clientY; moved = 0;
                    box.style.cursor = 'grabbing';
                };

                addEventListener('pointermove', e => {
                    if (drag) {
                        const dx = e.clientX - px, dy = e.clientY - py;
                        px = e.clientX; py = e.clientY;
                        moved += Math.hypot(dx, dy);
                        ty += dx * 0.007;
                        tx = Math.max(-0.85, Math.min(0.85, tx + dy * 0.007));
                    } else if (e.target === el) {
                        box.style.cursor = getHit(e.clientX, e.clientY) ? 'pointer' : 'grab';
                    }
                });

                addEventListener('pointerup', e => {
                    if (!drag) return;
                    drag = false;
                    box.style.cursor = 'grab';
                    if (moved < 6) {
                        const hit = getHit(e.clientX, e.clientY);
                        if (hit) {
                            picked = hit.object;
                            hits.forEach(m => {
                                const isSel = m === picked;
                                m.scale.setScalar(isSel ? 1.4 : 1);
                                m.material.emissiveIntensity = isSel ? 0.55 : 0.22;
                            });
                            const s = picked.userData.skill;
                            renderPicked(s);
                            // Also sync What I Work With matrix if clicked!
                            const matrixNode = document.querySelector(`.ss-node[data-id="${s.id}"]`);
                            if (matrixNode) matrixNode.click();
                        }
                    }
                });

                const fit = () => {
                    const w = box.clientWidth || 640, h = box.clientHeight || 470;
                    cam.aspect = w / h;
                    cam.updateProjectionMatrix();
                    ren.setSize(w, h);
                };
                fit();
                new ResizeObserver(fit).observe(box);

                let t = 0;
                const loop = () => {
                    requestAnimationFrame(loop);
                    if (!vis) return;
                    if (motion) {
                        t += 0.011;
                        if (!drag) ty += 0.0022;
                    }
                    rx += (tx - rx) * 0.08;
                    ry += (ty - ry) * 0.08;
                    root.rotation.set(rx, ry, 0);
                    core.rotation.y = t * 0.45;
                    core.rotation.x = Math.sin(t * 0.5) * 0.15;
                    cage.rotation.y = -t * 0.25;
                    ringGold.rotation.z = t * 0.18;
                    ringTeal.rotation.z = -t * 0.14;
                    pts.rotation.y = t * 0.07;

                    nodes.forEach((g, idx) => {
                        const u = g.userData, a = u.a + t * u.sp;
                        g.position.set(Math.cos(a) * u.r, u.y + Math.sin(t * 1.4 + idx) * 0.12, Math.sin(a) * u.r);
                        u.gem.rotation.y = t * 1.2 + idx;
                        u.halo.rotation.z = t * 0.9;
                    });
                    ren.render(sc, cam);
                };
                loop();
            } catch {
                box.hidden = true;
                fb.hidden = false;
            }
        };

        new IntersectionObserver(es => {
            vis = es[0].isIntersecting;
            if (vis) boot();
        }, { threshold: 0.05 }).observe(box);
    })();

    // ===================== 2. REDESIGNED MULTICOLOR ALGORITHM PLAYGROUND =====================
    (() => {
        const sel = $('#algSel'), stage = $('#algStage'), gSvg = $('#algGraph'), code = $('#algCode'),
            info = $('#algInfo'), prog = $('#algProg'), stat = $('#algStatus');
        const stepNumEl = $('#algStepNum'), cmpCountEl = $('#algCmpCount'), opCountEl = $('#algOpCount');
        if (!sel || !stage) return;

        // Multicolor jewel bar gradients so default bars look vibrant & refined
        const BAR_PALETTE = [
            'linear-gradient(180deg, #f3c669, #c48417)',
            'linear-gradient(180deg, #e78a5d, #c84b31)',
            'linear-gradient(180deg, #4db6ac, #1b7a5c)',
            'linear-gradient(180deg, #56a8be, #1e6b7b)',
            'linear-gradient(180deg, #a87cc2, #734488)',
            'linear-gradient(180deg, #de7c95, #b54865)'
        ];

        const A = {
            bubble: {
                c: 'sort', n: 'Bubble Sort', d: 'Repeatedly compares adjacent pairs and swaps out-of-order elements so the largest values rise to the top.',
                tc: 'O(n²)', sc: 'O(1)', b: 'O(n)', lv: 'Beginner',
                code: ['for i = 0 .. n-2', '  for j = 0 .. n-i-2', '    if a[j] > a[j+1]', '      swap(a[j], a[j+1])'],
                run: a => {
                    const s = [], n = a.length, done = new Set();
                    let cmp = 0, ops = 0;
                    for (let i = 0; i < n; i++) {
                        for (let j = 0; j < n - i - 1; j++) {
                            cmp++;
                            s.push({ a: [...a], c: [j, j + 1], d: [...done], l: 2, m: `Compare ${a[j]} & ${a[j + 1]}`, cmp, ops });
                            if (a[j] > a[j + 1]) {
                                [a[j], a[j + 1]] = [a[j + 1], a[j]];
                                ops++;
                                s.push({ a: [...a], w: [j, j + 1], d: [...done], l: 3, m: `Swap ${a[j + 1]} ↔ ${a[j]}`, cmp, ops });
                            }
                        }
                        done.add(n - 1 - i);
                    }
                    s.push({ a: [...a], d: a.map((_, i) => i), l: 0, m: 'Array Sorted!', cmp, ops });
                    return s;
                }
            },
            selection: {
                c: 'sort', n: 'Selection Sort', d: 'Scans the unsorted region for the minimum value and places it directly at the front boundary.',
                tc: 'O(n²)', sc: 'O(1)', b: 'O(n²)', lv: 'Beginner',
                code: ['for i = 0 .. n-2', '  m = i', '  for j = i+1 .. n-1', '    if a[j] < a[m]: m = j', '  swap(a[i], a[m])'],
                run: a => {
                    const s = [], n = a.length, done = [];
                    let cmp = 0, ops = 0;
                    for (let i = 0; i < n; i++) {
                        let m = i;
                        for (let j = i + 1; j < n; j++) {
                            cmp++;
                            s.push({ a: [...a], c: [m, j], p: [m], d: [...done], l: 3, m: `Scan min: ${a[m]} vs ${a[j]}`, cmp, ops });
                            if (a[j] < a[m]) m = j;
                        }
                        if (m !== i) {
                            [a[i], a[m]] = [a[m], a[i]];
                            ops++;
                            s.push({ a: [...a], w: [i, m], d: [...done], l: 4, m: `Place min ${a[i]} at idx ${i}`, cmp, ops });
                        }
                        done.push(i);
                    }
                    s.push({ a: [...a], d: a.map((_, i) => i), l: 0, m: 'Array Sorted!', cmp, ops });
                    return s;
                }
            },
            insertion: {
                c: 'sort', n: 'Insertion Sort', d: 'Builds the sorted prefix one element at a time by shifting larger items to the right.',
                tc: 'O(n²)', sc: 'O(1)', b: 'O(n)', lv: 'Beginner',
                code: ['for i = 1 .. n-1', '  key = a[i]; j = i - 1', '  while j >= 0 && a[j] > key', '    a[j+1] = a[j]; j--', '  a[j+1] = key'],
                run: a => {
                    const s = [];
                    let cmp = 0, ops = 0;
                    for (let i = 1; i < a.length; i++) {
                        let k = a[i], j = i - 1;
                        s.push({ a: [...a], p: [i], l: 1, m: `Pick key = ${k}`, cmp, ops });
                        while (j >= 0 && a[j] > k) {
                            cmp++;
                            a[j + 1] = a[j];
                            ops++;
                            s.push({ a: [...a], w: [j, j + 1], l: 3, m: `Shift ${a[j]} right`, cmp, ops });
                            j--;
                        }
                        a[j + 1] = k;
                        s.push({ a: [...a], d: Array.from({ length: i + 1 }, (_, x) => x), l: 4, m: `Insert ${k} at idx ${j + 1}`, cmp, ops });
                    }
                    s.push({ a: [...a], d: a.map((_, i) => i), l: 0, m: 'Array Sorted!', cmp, ops });
                    return s;
                }
            },
            merge: {
                c: 'sort', n: 'Merge Sort', d: 'Divide-and-conquer sorting that splits the array recursively and merges sorted halves in linear time.',
                tc: 'O(n log n)', sc: 'O(n)', b: 'O(n log n)', lv: 'Intermediate',
                code: ['mergeSort(l, r):', '  mid = (l + r) / 2', '  mergeSort(l, mid)', '  mergeSort(mid+1, r)', '  merge(l, mid, r)'],
                run: a => {
                    const s = [];
                    let cmp = 0, ops = 0;
                    const ms = (l, r) => {
                        if (l >= r) return;
                        const m = l + r >> 1;
                        ms(l, m); ms(m + 1, r);
                        const L = a.slice(l, m + 1), R = a.slice(m + 1, r + 1);
                        let i = 0, j = 0, k = l;
                        while (i < L.length && j < R.length) {
                            cmp++;
                            s.push({ a: [...a], c: [l + i, m + 1 + j], l: 4, m: `Merge ${L[i]} vs ${R[j]}`, cmp, ops });
                            a[k++] = L[i] <= R[j] ? L[i++] : R[j++];
                            ops++;
                            s.push({ a: [...a], w: [k - 1], l: 4, m: `Write ${a[k - 1]} at idx ${k - 1}`, cmp, ops });
                        }
                        while (i < L.length) { a[k++] = L[i++]; ops++; s.push({ a: [...a], w: [k - 1], l: 4, m: `Flush left ${a[k - 1]}`, cmp, ops }); }
                        while (j < R.length) { a[k++] = R[j++]; ops++; s.push({ a: [...a], w: [k - 1], l: 4, m: `Flush right ${a[k - 1]}`, cmp, ops }); }
                    };
                    ms(0, a.length - 1);
                    s.push({ a: [...a], d: a.map((_, i) => i), l: 0, m: 'Array Sorted!', cmp, ops });
                    return s;
                }
            },
            quick: {
                c: 'sort', n: 'Quick Sort', d: 'Partitions elements around a pivot value and sorts sub-partitions in place.',
                tc: 'O(n log n)', sc: 'O(log n)', b: 'O(n log n)', lv: 'Intermediate',
                code: ['quickSort(l, r):', '  pivot = a[r]; i = l', '  for j = l .. r-1', '    if a[j] < pivot: swap(i++, j)', '  swap(a[i], a[r])'],
                run: a => {
                    const s = [], done = new Set();
                    let cmp = 0, ops = 0;
                    const qs = (l, r) => {
                        if (l > r) return;
                        if (l === r) { done.add(l); return; }
                        let p = a[r], i = l;
                        for (let j = l; j < r; j++) {
                            cmp++;
                            s.push({ a: [...a], c: [j, r], p: [r], d: [...done], l: 3, m: `Compare ${a[j]} < pivot ${p}`, cmp, ops });
                            if (a[j] < p) {
                                [a[i], a[j]] = [a[j], a[i]];
                                ops++;
                                s.push({ a: [...a], w: [i, j], p: [r], d: [...done], l: 3, m: `Swap ${a[i]} & ${a[j]}`, cmp, ops });
                                i++;
                            }
                        }
                        [a[i], a[r]] = [a[r], a[i]];
                        ops++;
                        done.add(i);
                        s.push({ a: [...a], w: [i, r], d: [...done], l: 4, m: `Pivot ${p} locked at idx ${i}`, cmp, ops });
                        qs(l, i - 1); qs(i + 1, r);
                    };
                    qs(0, a.length - 1);
                    s.push({ a: [...a], d: a.map((_, i) => i), l: 0, m: 'Array Sorted!', cmp, ops });
                    return s;
                }
            },
            linear: {
                c: 'search', n: 'Linear Search', d: 'Checks each element sequentially until the target value is located.',
                tc: 'O(n)', sc: 'O(1)', b: 'O(1)', lv: 'Beginner',
                code: ['for i = 0 .. n-1', '  if a[i] == target', '    return i', 'return -1'],
                run: (a, t) => {
                    const s = [];
                    let cmp = 0;
                    for (let i = 0; i < a.length; i++) {
                        cmp++;
                        s.push({ a: [...a], c: [i], l: 1, m: `Inspect idx ${i}: ${a[i]} == ${t}?`, cmp, ops: i + 1 });
                        if (a[i] === t) {
                            s.push({ a: [...a], d: [i], l: 2, m: `Found ${t} at index ${i}!`, cmp, ops: i + 1 });
                            return s;
                        }
                    }
                    s.push({ a: [...a], l: 3, m: `${t} not found in array`, cmp, ops: a.length });
                    return s;
                }
            },
            binary: {
                c: 'search', n: 'Binary Search', d: 'Repeatedly halves a sorted array to locate the target in logarithmic time.',
                tc: 'O(log n)', sc: 'O(1)', b: 'O(1)', lv: 'Beginner',
                code: ['l = 0; r = n - 1', 'while l <= r:', '  mid = (l + r) / 2', '  if a[mid] == target: return mid', '  if a[mid] < target: l = mid+1 else r = mid-1'],
                run: (a, t) => {
                    a.sort((x, y) => x - y);
                    const s = [];
                    let l = 0, r = a.length - 1, cmp = 0;
                    while (l <= r) {
                        const m = l + r >> 1;
                        cmp++;
                        s.push({ a: [...a], p: [m], c: [l, r], l: 2, m: `Mid idx ${m} (${a[m]}) in [${l}..${r}]`, cmp, ops: cmp });
                        if (a[m] === t) {
                            s.push({ a: [...a], d: [m], l: 3, m: `Found ${t} at index ${m}!`, cmp, ops: cmp });
                            return s;
                        }
                        if (a[m] < t) l = m + 1; else r = m - 1;
                    }
                    s.push({ a: [...a], l: 1, m: `${t} not found`, cmp, ops: cmp });
                    return s;
                }
            },
            bfs: {
                c: 'graph', n: 'Breadth-First Search', d: 'Explores graph nodes level-by-level using a FIFO queue to guarantee minimum hop count.',
                tc: 'O(V + E)', sc: 'O(V)', b: 'O(V + E)', lv: 'Intermediate',
                code: ['queue = [start]', 'while queue not empty:', '  u = queue.shift()', '  for each neighbor v of u:', '    if unvisited: enqueue(v)']
            },
            dfs: {
                c: 'graph', n: 'Depth-First Search', d: 'Traverses as deep as possible along each branch before backtracking via a LIFO stack.',
                tc: 'O(V + E)', sc: 'O(V)', b: 'O(V + E)', lv: 'Intermediate',
                code: ['stack = [start]', 'while stack not empty:', '  u = stack.pop()', '  for each neighbor v of u:', '    if unvisited: push(v)']
            },
            dijkstra: {
                c: 'graph', n: "Dijkstra's Shortest Path", d: 'Finds the minimum weighted path between two nodes using greedy edge relaxation.',
                tc: 'O((V+E) log V)', sc: 'O(V)', b: 'O((V+E) log V)', lv: 'Advanced',
                code: ['dist[start] = 0', 'while unvisited nodes:', '  u = minDistNode()', '  for (v, w) of adj[u]:', '    if dist[u] + w < dist[v]: relax()']
            }
        };

        const N = [
            { id: 'A', x: 55, y: 150 }, { id: 'B', x: 155, y: 55 }, { id: 'C', x: 165, y: 245 },
            { id: 'D', x: 270, y: 95 }, { id: 'E', x: 275, y: 220 }, { id: 'F', x: 375, y: 150 }
        ];
        const E = [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'E', 8], ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 3]];
        const adj = Object.fromEntries(N.map(n => [n.id, []]));
        E.forEach(([u, v, w]) => { adj[u].push([v, w]); adj[v].push([u, w]); });

        const runGraph = (k, src, dst) => {
            const s = [], vis = new Set(), par = {};
            let cmp = 0, ops = 0;
            if (k === 'dijkstra') {
                const d = Object.fromEntries(N.map(n => [n.id, 1e9]));
                d[src] = 0;
                const q = N.map(n => n.id);
                while (q.length) {
                    q.sort((a, b) => d[a] - d[b]);
                    const u = q.shift();
                    if (d[u] >= 1e9) break;
                    vis.add(u);
                    ops++;
                    s.push({ v: [...vis], cur: u, p: [], l: 2, m: `Visit ${u} (dist = ${d[u]})`, cmp, ops });
                    if (u === dst) break;
                    for (const [v, w] of adj[u]) {
                        cmp++;
                        if (d[u] + w < d[v]) {
                            d[v] = d[u] + w;
                            par[v] = u;
                            s.push({ v: [...vis], cur: v, p: [], l: 4, m: `Relax ${u} → ${v} (cost ${d[v]})`, cmp, ops });
                        }
                    }
                }
            } else {
                const q = [src];
                while (q.length) {
                    const u = k === 'bfs' ? q.shift() : q.pop();
                    if (vis.has(u)) continue;
                    vis.add(u);
                    ops++;
                    s.push({ v: [...vis], cur: u, p: [], l: 2, m: `Visit node ${u}`, cmp, ops });
                    if (u === dst) break;
                    for (const [v] of adj[u]) {
                        cmp++;
                        if (!vis.has(v)) {
                            if (!(v in par) && v !== src) par[v] = u;
                            q.push(v);
                        }
                    }
                }
            }
            const path = [];
            for (let x = dst; x && (x === src || par[x]); x = par[x]) {
                path.unshift(x);
                if (x === src) break;
            }
            s.push({
                v: [...vis],
                cur: dst,
                p: path[0] === src ? path : [],
                l: 4,
                m: path[0] === src ? `Shortest Path: ${path.join(' → ')}` : 'Target unreachable',
                cmp,
                ops
            });
            return s;
        };

        let cat = 'all', key = 'bubble', arr = [], steps = [], idx = 0, timer = null, src = 'A', dst = 'F', tgt = 0;

        const fillSel = () => {
            const ks = Object.keys(A).filter(k => cat === 'all' || A[k].c === cat);
            sel.innerHTML = ks.map(k => `<option value="${k}">${A[k].n}</option>`).join('');
            if (!ks.includes(key)) key = ks[0];
            sel.value = key;
        };

        const fillNodes = () => {
            $('#algSrc').innerHTML = $('#algDst').innerHTML = N.map(n => `<option>${n.id}</option>`).join('');
            $('#algSrc').value = src;
            $('#algDst').value = dst;
        };

        const gen = () => {
            const raw = $('#algCustom').value.trim();
            if (raw) {
                const p = raw.split(/[,\s]+/).map(Number).filter(Number.isFinite).slice(0, 40);
                if (p.length >= 2) {
                    arr = p;
                    tgt = p[p.length >> 1];
                    $('#algTarget').value = tgt;
                    return;
                }
            }
            arr = Array.from({ length: +$('#algSize').value }, () => 12 + Math.floor(Math.random() * 88));
            tgt = arr[arr.length >> 1];
            $('#algTarget').value = tgt;
        };

        const build = () => {
            stop();
            const a = A[key], g = a.c === 'graph';
            stage.hidden = g;
            gSvg.hidden = !g;
            $$('.only-arr').forEach(x => x.hidden = g);
            $$('.only-graph').forEach(x => x.hidden = !g);
            $$('.only-search').forEach(x => x.hidden = a.c !== 'search');

            info.innerHTML = `
                <h3>${a.n}</h3>
                <p class="d">${a.d}</p>
                <div class="chips">
                    <div><small>Time</small><b>${a.tc}</b></div>
                    <div><small>Space</small><b>${a.sc}</b></div>
                    <div><small>Best</small><b>${a.b}</b></div>
                    <div><small>Level</small><b>${a.lv}</b></div>
                </div>`;
            code.innerHTML = a.code.map((l, i) => `<span class="ln" data-l="${i}">${esc(l)}</span>`).join('');
            steps = g ? runGraph(key, src, dst) : a.run([...arr], +$('#algTarget').value || tgt);
            idx = 0;
            draw();
        };

        const draw = () => {
            const st = steps[idx] || {};
            const a = A[key];
            $$('.ln', code).forEach(x => x.classList.toggle('hl', +x.dataset.l === st.l));
            stat.textContent = st.m || 'Ready';
            prog.style.width = (steps.length > 1 ? idx / (steps.length - 1) * 100 : 100) + '%';

            if (stepNumEl) stepNumEl.textContent = `${idx + 1} / ${Math.max(1, steps.length)}`;
            if (cmpCountEl) cmpCountEl.textContent = st.cmp ?? 0;
            if (opCountEl) opCountEl.textContent = st.ops ?? 0;

            if (a.c === 'graph') {
                const pe = new Set();
                (st.p || []).forEach((x, i, ar) => {
                    if (ar[i + 1]) {
                        pe.add(x + ar[i + 1]);
                        pe.add(ar[i + 1] + x);
                    }
                });
                const byId = Object.fromEntries(N.map(n => [n.id, n]));
                const visSet = new Set(st.v || []);
                gSvg.innerHTML =
                    E.map(([u, v, w]) => {
                        const U = byId[u], V = byId[v];
                        const mx = (U.x + V.x) / 2, my = (U.y + V.y) / 2;
                        return `<line x1="${U.x}" y1="${U.y}" x2="${V.x}" y2="${V.y}" class="${pe.has(u + v) ? 'path' : ''}"/>` +
                            `<rect x="${mx - 11}" y="${my - 10}" width="22" height="18" rx="6" fill="#fffdf9" stroke="rgba(212,154,42,0.45)" stroke-width="1"/>` +
                            `<text class="edge-w" x="${mx}" y="${my + 3}">${w}</text>`;
                    }).join('') +
                    N.map(n => {
                        const isCur = st.cur === n.id;
                        const isVis = visSet.has(n.id);
                        const cl = [isVis ? 'vis' : '', isCur ? 'cur' : '', n.id === src ? 'src' : '', n.id === dst ? 'tgt' : ''].join(' ');
                        const txtCls = (isVis || isCur) ? 'node-lbl on-dark' : 'node-lbl';
                        return `<circle cx="${n.x}" cy="${n.y}" r="22" class="${cl}" data-id="${n.id}"/><text class="${txtCls}" x="${n.x}" y="${n.y + 4}">${n.id}</text>`;
                    }).join('');
                return;
            }

            const ar = st.a || arr, mx = Math.max(...ar, 1);
            stage.innerHTML = ar.map((v, i) => {
                const cl = [
                    'bar',
                    st.c?.includes(i) ? 'cmp' : '',
                    st.w?.includes(i) ? 'swap' : '',
                    st.p?.includes(i) ? 'piv' : '',
                    st.d?.includes(i) ? 'done' : ''
                ].join(' ');
                const grad = BAR_PALETTE[i % BAR_PALETTE.length];
                return `<div class="${cl}" style="height:${Math.max(10, v / mx * 92)}%;--bar-grad:${grad}">${ar.length <= 24 ? `<i>${v}</i>` : ''}</div>`;
            }).join('');
        };

        const stop = () => {
            clearInterval(timer);
            timer = null;
            $('#algPlay').innerHTML = '<i class="fa-solid fa-play"></i> Play';
        };
        const play = () => {
            if (timer) return stop();
            if (idx >= steps.length - 1) idx = 0;
            $('#algPlay').innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
            const ms = Math.max(25, 650 - $('#algSpeed').value * 6);
            timer = setInterval(() => {
                if (idx >= steps.length - 1) return stop();
                idx++;
                draw();
            }, ms);
        };

        $('#algCats').onclick = e => {
            const b = e.target.closest('button');
            if (!b) return;
            cat = b.dataset.c;
            $$('#algCats button').forEach(x => x.classList.toggle('on', x === b));
            fillSel();
            build();
        };
        sel.onchange = () => { key = sel.value; build(); };
        $('#algPlay').onclick = play;
        $('#algNext').onclick = () => { stop(); if (idx < steps.length - 1) { idx++; draw(); } };
        $('#algPrev').onclick = () => { stop(); if (idx > 0) { idx--; draw(); } };
        $('#algReset').onclick = () => { stop(); idx = 0; draw(); };
        $('#algNew').onclick = () => { $('#algCustom').value = ''; gen(); build(); };
        $('#algSize').oninput = () => { $('#algCustom').value = ''; gen(); build(); };
        $('#algSpeed').oninput = () => { if (timer) { stop(); play(); } };
        $('#algCustom').onchange = () => { gen(); build(); };
        $('#algTarget').onchange = build;
        $('#algSrc').onchange = e => { src = e.target.value; build(); };
        $('#algDst').onchange = e => { dst = e.target.value; build(); };
        $('#algCopy').onclick = () => navigator.clipboard?.writeText(A[key].code.join('\n')).then(() => {
            const btn = $('#algCopy');
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
            setTimeout(() => btn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy', 1400);
        });
        gSvg.onclick = e => {
            const id = e.target.dataset?.id;
            if (!id) return;
            if (id !== src) { dst = id; $('#algDst').value = dst; build(); }
        };

        fillSel();
        fillNodes();
        gen();
        build();
        window.uvRunAlg = k => {
            if (!A[k]) return;
            key = k;
            cat = 'all';
            fillSel();
            build();
            $('#algo-lab').scrollIntoView({ behavior: 'smooth' });
            setTimeout(play, 400);
        };
    })();

    // ===================== 3. REDESIGNED ANIMATED DIGITAL MEMORY WALL =====================
    (() => {
        const wall = $('#memWall'), q = $('#memQ'), pillsWrap = $('#memCatPills');
        if (!wall) return;

        const ACCENTS = ['#d49a2a', '#c84b31', '#1b7a5c', '#1e6b7b', '#734488', '#b54865'];
        const ICONS = [
            'fa-solid fa-compass', 'fa-solid fa-graduation-cap', 'fa-solid fa-code',
            'fa-solid fa-brain', 'fa-solid fa-layer-group', 'fa-solid fa-robot',
            'fa-solid fa-rocket', 'fa-solid fa-trophy', 'fa-solid fa-unlock-keyhole',
            'fa-solid fa-square-root-variable'
        ];

        const M = [];
        $$('#journey .journey-milestone').forEach((m) => M.push({
            t: $('.milestone-title', m)?.textContent.trim() || 'Milestone',
            d: $('.milestone-desc', m)?.textContent.trim() || '',
            dt: $('.milestone-label', m)?.textContent.trim() || 'Journey',
            c: 'Journey',
            tags: ['Milestone', 'Growth']
        }));
        $$('#awards .award-card').forEach((a) => M.push({
            t: $('h3', a)?.textContent.trim() || 'Award',
            d: $('.award-desc', a)?.textContent.trim() || '',
            dt: $('.award-org', a)?.textContent.trim() || 'Competition',
            c: 'Competitions',
            tags: $$('.badge', a).map(b => b.textContent.trim())
        }));

        const categories = ['All', ...new Set(M.map(x => x.c))];
        let activeCat = 'All', list = M, jIdx = -1, jTimer = null;

        if (pillsWrap) {
            pillsWrap.innerHTML = categories.map(c =>
                `<button type="button" class="mem-cat-btn ${c === 'All' ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`
            ).join('');
            pillsWrap.addEventListener('click', (e) => {
                const btn = e.target.closest('.mem-cat-btn');
                if (!btn) return;
                activeCat = btn.dataset.cat;
                $$('.mem-cat-btn', pillsWrap).forEach(b => b.classList.toggle('active', b === btn));
                render();
            });
        }

        const render = () => {
            const s = (q?.value || '').toLowerCase();
            list = M.filter(x =>
                (activeCat === 'All' || x.c === activeCat) &&
                (x.t + x.d + x.dt + x.tags.join(' ')).toLowerCase().includes(s)
            );

            wall.innerHTML = list.map((x, i) => {
                const accent = ACCENTS[i % ACCENTS.length];
                const icon = ICONS[i % ICONS.length];
                const num = String(i + 1).padStart(2, '0');
                return `
                <article class="mem luxury-card spotlight-card" data-i="${i}" style="--mem-accent:${accent};--mem-delay:${Math.min(i * 55, 380)}ms">
                    <div class="mem-top-row">
                        <div class="mem-icon-badge"><i class="${icon}"></i></div>
                        <span class="mem-num-tag">${num}</span>
                    </div>
                    <small>${esc(x.c)} &middot; ${esc(x.dt)}</small>
                    <h4>${esc(x.t)}</h4>
                    <div class="mem-body-wrap">
                        <div class="mem-body-inner">
                            <p>${esc(x.d)}</p>
                            <div class="mem-tags">${x.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
                        </div>
                    </div>
                    <div class="mem-footer-cue">
                        <span class="mem-cue-lbl">Tap to unfold</span>
                        <i class="fa-solid fa-chevron-down"></i>
                    </div>
                </article>`;
            }).join('') || '<p style="color:var(--text-taupe);grid-column:1/-1;text-align:center;padding:28px;">No matching memories found.</p>';

            // Re-bind spotlight mouse glare on newly rendered memory cards
            $$('.mem', wall).forEach(card => {
                card.addEventListener('mousemove', e => {
                    const r = card.getBoundingClientRect();
                    card.style.setProperty('--mouse-x', `${e.clientX - r.left}px`);
                    card.style.setProperty('--mouse-y', `${e.clientY - r.top}px`);
                });
            });
        };

        wall.onclick = e => {
            const card = e.target.closest('.mem');
            if (!card) return;
            const isOpen = card.classList.toggle('open');
            const lbl = $('.mem-cue-lbl', card);
            if (lbl) lbl.textContent = isOpen ? 'Tap to fold' : 'Tap to unfold';
        };

        const focusCard = i => {
            if (!list.length) return;
            jIdx = (i + list.length) % list.length;
            $$('.mem', wall).forEach((el, k) => {
                const isCur = k === jIdx;
                el.classList.toggle('cur', isCur);
                if (isCur) {
                    el.classList.add('open');
                    const lbl = $('.mem-cue-lbl', el);
                    if (lbl) lbl.textContent = 'Tap to fold';
                    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });
        };

        $('#memJourney').onclick = e => {
            if (jTimer) {
                clearInterval(jTimer);
                jTimer = null;
                e.currentTarget.innerHTML = '<i class="fa-solid fa-route"></i> Journey Mode';
                return;
            }
            e.currentTarget.innerHTML = '<i class="fa-solid fa-stop"></i> Stop Journey';
            focusCard(0);
            jTimer = setInterval(() => focusCard(jIdx + 1), 3200);
        };
        $('#memNext').onclick = () => focusCard(jIdx + 1);
        $('#memPrev').onclick = () => focusCard(jIdx - 1);
        q.oninput = render;
        render();
    })();

    // ===================== 4. PROJECT X-RAY MODAL =====================
    (() => {
        const items = $$('#works .showcase-item');
        if (!items.length) return;
        const m = document.createElement('div');
        m.id = 'xrModal';
        m.innerHTML = '<div class="uv-box" role="dialog" aria-modal="true"><button class="x" aria-label="Close">&times;</button><div id="xrBody"></div></div>';
        document.body.appendChild(m);
        const close = () => m.classList.remove('show');
        m.onclick = e => { if (e.target === m || e.target.classList.contains('x')) close(); };
        addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

        const open = it => {
            const t = $('.project-title', it)?.textContent.trim() || 'Project',
                d = $('.project-description', it)?.textContent.trim() || '',
                tags = $$('.project-tech-tags span', it).map(s => s.textContent.trim()),
                links = $$('.project-action a', it).map(a => `<a href="${a.href}" target="_blank" rel="noopener">${esc(a.textContent.trim())}</a>`).join('');
            const nodes = [
                ['Client / UI', 'Interactive presentation layer using ' + (tags[0] || 'Core Stack')],
                ['Application Logic', 'Core algorithms & validation for ' + t],
                ['Data / State', 'Structured persistence & state layer (' + (tags.slice(1, 3).join(', ') || 'Memory') + ')']
            ];
            $('#xrBody').innerHTML = `<h3>${esc(t)}</h3><p>${esc(d)}</p><h5>Interactive Architecture</h5><div class="arch">${nodes.map((n, i) => `<span class="n${i ? '' : ' on'}" data-i="${i}">${n[0]}</span>`).join('<span>&rarr;</span>')}</div><div id="xrInfo">${esc(nodes[0][1])}</div><h5>Technologies</h5><div class="tg">${tags.map(x => `<span>${esc(x)}</span>`).join('')}</div><h5>Links</h5><div class="lk">${links || 'No public link'}</div>`;
            $$('.arch .n', m).forEach(n => n.onclick = () => {
                $$('.arch .n', m).forEach(x => x.classList.remove('on'));
                n.classList.add('on');
                $('#xrInfo').textContent = nodes[+n.dataset.i][1];
            });
            m.classList.add('show');
        };

        items.forEach(it => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'xr-btn';
            b.innerHTML = '<i class="fa-solid fa-microscope"></i> Inspect Project';
            b.onclick = () => open(it);
            ($('.project-details', it) || it).appendChild(b);
        });
    })();

    // ===================== 5. TERMINAL 2.0 ENHANCEMENTS =====================
    (() => {
        const inp = $('#terminalInput'), hist = $('#interactiveHistory'), out = $('#terminalOutput');
        if (!inp || !hist) return;

        const fab = document.createElement('button');
        fab.className = 'term-open';
        fab.type = 'button';
        fab.innerHTML = '<i class="fa-solid fa-terminal"></i> Terminal (~)';
        fab.onclick = () => {
            $('#dev-workspace')?.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => inp.focus(), 450);
        };
        document.body.appendChild(fab);

        addEventListener('keydown', e => {
            if ((e.key === '`' || (e.ctrlKey && e.key.toLowerCase() === 'k')) && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
                e.preventDefault();
                fab.click();
            }
        });

        const CMDS = {
            ls: () => 'about.txt  skills.json  projects/  algo-lab/  memory-wall/  identity-3d/',
            'cat about.txt': () => $('#about .about-text p')?.textContent.trim() || 'Abu Sadid — CSE Undergraduate.',
            'cat skills.json': () => JSON.stringify($$('#tech-stack .ss-node-text').map(s => s.textContent.trim())),
            'open skills': () => { $('#tech-stack')?.scrollIntoView({ behavior: 'smooth' }); return 'Opened Skills Matrix.'; },
            'open projects': () => { $('#works')?.scrollIntoView({ behavior: 'smooth' }); return 'Opened Projects.'; },
            'open lab': () => { $('#algo-lab')?.scrollIntoView({ behavior: 'smooth' }); return 'Opened Algorithm Playground.'; },
            'open memory': () => { $('#memory-wall')?.scrollIntoView({ behavior: 'smooth' }); return 'Opened Memory Wall.'; },
            'open contact': () => { $('#contact')?.scrollIntoView({ behavior: 'smooth' }); return 'Opened Contact.'; },
            'run bubble': () => { window.uvRunAlg?.('bubble'); return 'Running Bubble Sort...'; },
            'run dijkstra': () => { window.uvRunAlg?.('dijkstra'); return 'Running Dijkstra...'; },
            'theme gold': () => { document.documentElement.style.setProperty('--gold-primary', '#d49a2a'); return 'Theme set: Royal Gold.'; },
            'theme royal': () => { document.documentElement.style.setProperty('--gold-primary', '#c84b31'); return 'Theme set: Royal Copper.'; }
        };

        const H = [];
        let hi = 0;
        const ALL = ['help', 'whoami', 'skills', 'projects', 'contact', 'clear', ...Object.keys(CMDS)];

        inp.addEventListener('keydown', e => {
            if (e.key === 'ArrowUp' && H.length) { e.preventDefault(); hi = Math.max(0, hi - 1); inp.value = H[hi]; return; }
            if (e.key === 'ArrowDown' && H.length) { e.preventDefault(); hi = Math.min(H.length, hi + 1); inp.value = H[hi] || ''; return; }
            if (e.key === 'Tab') {
                e.preventDefault();
                const m = ALL.find(c => c.startsWith(inp.value.trim().toLowerCase()));
                if (m) inp.value = m;
                return;
            }
            if (e.key === 'Enter') {
                const raw = inp.value.trim(), c = raw.toLowerCase();
                if (!raw) return;
                H.push(raw);
                hi = H.length;
                if (CMDS[c]) {
                    e.stopImmediatePropagation();
                    const r = CMDS[c]();
                    hist.insertAdjacentHTML('beforeend', `<div class="terminal-line"><span class="prompt">$</span> <span class="cmd">${esc(raw)}</span></div><div class="terminal-line response">${esc(r)}</div>`);
                    inp.value = '';
                    out.scrollTop = out.scrollHeight;
                }
            }
        }, true);
    })();
})();

