
const projects = [
            {
                title: "Project Title 0",
                description: "A personal HTML & CSS website created to practice responsive design, styling fonts, images, and videos. Includes navigation buttons linking to other sites for experimentation; a hands-on project to improve front-end skills.",
                liveLink: "https://benny-cha.github.io/simple-site-design/",
                sourceLink: "https://github.com/Benny-cha/simple-site-design.git",
                image: "./assets/images/screen.png"
            },
            {
                title: "Project Title 1",
                description: "A blog web app built with Node.js, Express.js, and EJS, allowing users to create and view posts. No database is used, so posts do not persist between sessions. Focused on styling and user experience as part of full-stack web development practice.",
                liveLink: "https://blog-rose-six-41.vercel.app/",
                sourceLink: "https://github.com/Benny-cha/blog",
                image: "./assets/images/blog.png"
            },
            {
                title: "Project Title 2",
                description: "Cocktail Discovery App - Full-stack application (Node.js, Express, PostgreSQL) with RESTful API integration and responsive UI. Implemented asynchronous cart management, optimized database queries, and configured cloud deployment. Documentation provided in English, demonstrating technical communication skills.",
                liveLink: "https://random-cocktail-app-1.onrender.com",
                sourceLink: "https://github.com/Benny-cha/random-cocktail-app",
                image: "./assets/images/cocktail.png"
            }
        ];

        // Render projects
        function renderProjects() {
            const container = document.getElementById('projects-container');
            container.innerHTML = '';
            
            projects.forEach(project => {
                const projectHTML = `
                    <div class="project-item">
                        <div class="project-info">
                            <h3>${project.title}</h3>
                            <p>${project.description}</p>
                            <div class="project-links">
                                <a href="${project.liveLink}" class="btn">🔗 See Live</a>
                                <a href="${project.sourceLink}" class="btn btn-secondary">💻 Source Code</a>
                            </div>
                        </div>
                        <div class="project-image">
                            <img src="${project.image}" alt="${project.title}">
                        </div>
                    </div>
                `;
                container.innerHTML += projectHTML;
            });
        }

        // Initialize projects on page load
        renderProjects();