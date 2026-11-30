/* =====================================================================
   All the words, links and projects on the site live in this file.
   Edit it and refresh the page. No build step.

   In text fields, [label](3) turns "label" into a link that jumps the
   project's preview to slide 3.
   ===================================================================== */
(function () {
  const GH = 'https://github.com/Roay-Abdullah';
  const img = (name, alt) => ({ type: 'img', src: `assets/projects/${name}.webp`, alt });

  window.PORTFOLIO = {
    name: 'Roy Muhammad Abdullah',
    wordmark: 'ABDULLAH',

    hero: {
      kicker: 'I Automate & Secure',
      // The last line leans with the mouse.
      lines: ['SOFTWARE', 'THAT SHIPS', 'ITSELF'],
    },

    about: {
      heading: 'About Me',
      text:
        "Your code works on your machine. I make it work everywhere. I'm Roy Abdullah, a Computer Science student at FAST NUCES '28 working toward DevSecOps. I containerize apps, wire up CI/CD, run them on Kubernetes and AWS, and mentor students along the way.",
    },

    offerings: {
      heading: 'MY OFFERINGS',
      items: [
        {
          card: 'CI/CD Pipelines',
          mock: 'pipeline',
          accent: '#5A976C',
          headline: ['Test', ', ', 'Build', ' and ', 'Deploy'],
          glow: true,
          sub: 'your app on every push to main, with a health check that rolls back bad releases',
          note: 'A real one: GitHub Actions runs the tests, pushes images to Amazon ECR and deploys to EC2.',
          link: { label: 'read the pipeline', href: `${GH}/Three-Tier-App-Containerize-CI-CD-Deploy/blob/main/.github/workflows/deploy.yml` },
        },
        {
          card: 'Containers & Kubernetes',
          mock: 'cluster',
          accent: '#5A9782',
          headline: ['Ship it, then watch it!'],
          sub: "Containers are the easy part. Knowing they're healthy is the job.",
          strong: ['Node and cluster metrics flow into Prometheus, then onto ', 'Grafana dashboards', '.'],
          note: "I've written out four rollout strategies: Recreate, Rolling, Blue-Green and Canary.",
          link: { label: 'see for yourself', href: `${GH}/Kubernetes-Deployment-Strategies` },
          tail: ' :)',
        },
        {
          card: 'Security Hardening',
          mock: 'harden',
          accent: '#43898A',
          headline: ['Pipeline looking exposed?'],
          sub: "I don't bolt security on at the end. I build it in.",
          emphasis: 'build it in',
          strong: ['"Only ', 'port 80', ' faces the internet. The API port stays closed and SSH is limited to specific IPs." From my AWS setup'],
          note: 'Does your app work, but nobody has checked how it is locked down? That is the part I enjoy. Cybersecurity intern turned DevOps engineer, heading for DevSecOps.',
        },
      ],
    },

    projectsIntro: {
      heading: 'MY PROJECTS',
      sub: "Scroll to see some of the stuff I've built or helped build :)",
    },

    projects: [
      {
        title: '3-Tier CI/CD',
        url: 'github.com/…/Three-Tier-App',
        bg: '#FFFFFF', accent: '#FF6B00', fg: '#111111', text: '#111111', mesh: '#A0581D',
        description: 'A React, Node.js and PostgreSQL task app, containerized and shipped to AWS EC2 on every push to main.',
        listLabel: 'Worked on',
        bullets: [
          'A [GitHub Actions pipeline](2) that tests against a real Postgres, then pushes SHA-tagged images to ECR',
          '[Health-checked deploys](3) that roll back to the last good version on failure',
          'An [Nginx reverse proxy](1) so only port 80 is public',
          'Fixing [Prisma, proxy and SSH key failures](4) along the way',
        ],
        link: { label: 'View code', href: `${GH}/Three-Tier-App-Containerize-CI-CD-Deploy` },
        tech: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'GitHub Actions', 'AWS', 'Nginx'],
        slides: [
          {
            type: 'flow', title: 'Architecture on one EC2 host',
            steps: [
              ['Browser', 'port 80'],
              ['Nginx', 'reverse proxy, /api'],
              ['React + Vite', 'frontend'],
              ['Express + Prisma', 'port 5000, internal'],
              ['PostgreSQL 16', 'port 5432'],
            ],
          },
          {
            type: 'term', title: '.github/workflows/deploy.yml',
            lines: [
              ['cmd', 'git push origin main'],
              ['ok', 'Start postgres:16 service'],
              ['ok', 'prisma migrate deploy && npm test'],
              ['ok', 'Frontend build check'],
              ['ok', 'Login to Amazon ECR'],
              ['ok', 'Push backend:$SHA and :latest'],
              ['ok', 'Push frontend:$SHA and :latest'],
              ['info', 'SSH to EC2 → ./deploy/deploy.sh $SHA'],
            ],
          },
          {
            type: 'term', title: 'deploy/deploy.sh',
            lines: [
              ['info', '==> Deploying image tag: $NEW_TAG'],
              ['cmd', 'docker compose pull && docker compose up -d'],
              ['dim', 'Health check: up to 15 attempts, 4s apart'],
              ['bad', '==> Health check FAILED, attempting rollback'],
              ['info', '==> Deploying image tag: $PREV_TAG'],
              ['ok', '==> Rollback succeeded'],
              ['dim', 'Run is marked red so the bad tag is visible'],
            ],
          },
          {
            type: 'table', title: 'Problems hit and fixed',
            rows: [
              ['Prisma could not load OpenSSL', 'Moved from alpine to node:20-slim'],
              ['404 on every /api route', 'Removed trailing slash in proxy_pass'],
              ['Frontend could not reach API', 'Relative /api URLs through Nginx'],
              ['EC2 SSH auth failing', 'Re-copied a malformed key secret'],
            ],
          },
        ],
      },
      {
        title: 'K8s Voting Monitor',
        url: 'github.com/…/Voting-App-K8s',
        bg: '#DDE8E4', accent: '#4E9478', fg: '#111111', text: '#10211b', mesh: '#244135',
        description: 'A multi-service voting app on a KinD cluster, observed end to end with Prometheus and Grafana.',
        listLabel: 'Worked on',
        bullets: [
          'Kubernetes [Deployments and Services](1) for the app and its datastores',
          'A [Helm-managed monitoring stack](1) with node-exporter and kube-state-metrics',
          'Grafana views for [network bandwidth](2) per pod',
          'Grafana views for [CPU usage](3) over time',
        ],
        link: { label: 'View code', href: `${GH}/Voting-App-using-K8s-Prometheus-Grafana` },
        tech: ['Kubernetes', 'KinD', 'Helm', 'Prometheus', 'Grafana', 'Docker', 'Shell'],
        slides: [
          img('vote-arch', 'Monitoring architecture: Kubernetes, node exporter, Prometheus, Grafana and Helm'),
          img('vote-bandwidth', 'Grafana receive and transmit bandwidth panels for the vote pod'),
          img('vote-cpu', 'Grafana CPU usage panel for the vote pod'),
        ],
      },
      {
        title: 'Scalable Notes',
        url: 'github.com/…/Notes-Application',
        bg: '#192222', accent: '#17FFC6', fg: '#ffffff', text: '#ffffff', mesh: '#ffffff',
        description: 'A Django and MySQL notes app running on a local Kubernetes cluster with ingress routing and autoscaling.',
        listLabel: 'Worked on',
        bullets: [
          'A [Kind cluster](1) with host ports mapped to an NGINX ingress controller',
          'Django on Gunicorn with [automatic migrations](1) at startup',
          'MySQL kept private behind an internal [ClusterIP service](1)',
          'A [Horizontal Pod Autoscaler](2) that grows from 1 to 5 replicas, [stress tested](3)',
        ],
        link: { label: 'View code', href: `${GH}/Notes-Application` },
        tech: ['Python', 'Django', 'MySQL', 'Kubernetes', 'NGINX', 'Docker'],
        slides: [
          {
            type: 'flow', title: 'Request path inside the cluster',
            steps: [
              ['localhost', 'ports 80 / 443'],
              ['NGINX Ingress', 'routing'],
              ['notes-app', 'Django + Gunicorn'],
              ['MySQL', 'ClusterIP only'],
            ],
          },
          {
            type: 'term', title: 'k8s/hpa.yml',
            lines: [
              ['dim', 'kind: HorizontalPodAutoscaler'],
              ['dim', 'apiVersion: autoscaling/v2'],
              ['info', 'minReplicas: 1'],
              ['info', 'maxReplicas: 5'],
              ['dim', 'metrics:'],
              ['dim', '  - resource: cpu'],
              ['ok', '    averageUtilization: 5'],
            ],
          },
          {
            type: 'term', title: 'Autoscaling check',
            lines: [
              ['cmd', 'kubectl run hpa-stress-test --image=busybox …'],
              ['cmd', 'kubectl get hpa,pods -n nginx -w'],
              ['info', 'CPU crosses the target → replicas scale out'],
              ['cmd', 'kubectl delete pod hpa-stress-test -n nginx'],
              ['ok', 'After a 5 minute cooldown, back to baseline'],
            ],
          },
        ],
      },
      {
        title: 'Visual DSA',
        url: 'roay-abdullah.github.io/Data-Structure-Visualizer',
        bg: '#FFFFFF', accent: '#4F46E5', fg: '#111111', text: '#111111', mesh: '#4F46E5',
        description: 'Data structures written in C++, compiled to WebAssembly and drawn live in the browser. Built in a team of three.',
        listLabel: 'Inside the build',
        bullets: [
          'Self-balancing [AVL tree](1) with every rotation',
          '[Min heap](2) with heapify up and down',
          '[Hash table](3) using separate chaining',
          '[Graph algorithms](4) including BFS and Dijkstra',
        ],
        link: { label: 'Live site', href: 'https://roay-abdullah.github.io/Data-Structure-Visualizer/' },
        tech: ['C++', 'WebAssembly', 'Emscripten', 'JavaScript', 'HTML Canvas'],
        slides: [
          img('dsa-avl', 'AVL tree visualisation'),
          img('dsa-heap', 'Min heap visualisation'),
          img('dsa-hash', 'Hash table visualisation'),
          img('dsa-graph', 'Graph with a Dijkstra run'),
        ],
      },
      {
        title: 'University Portal',
        url: 'github.com/…/University-Academic-System',
        bg: '#0E1526', accent: '#F5A20C', fg: '#ffffff', text: '#ffffff', mesh: '#F5A20C',
        description: 'A university management system with a Flask backend on Oracle 11g for registration, enrollment and grades. Built with a teammate.',
        listLabel: 'Inside the build',
        bullets: [
          '[Role-based access](1) for admins and students',
          'Prerequisites and seat limits enforced by [Oracle triggers](3) and stored procedures',
          'Passwords stored with [PBKDF2 hashing](2)',
          'An [admin dashboard](3) for students, courses, sections and grades',
        ],
        link: { label: 'View code', href: `${GH}/University-Academic-System` },
        tech: ['Python', 'Flask', 'Oracle', 'PL/SQL', 'JavaScript', 'HTML'],
        slides: [
          img('ums-login', 'University Management System sign-in page'),
          img('ums-portal', 'UMS portal login card'),
          img('ums-app', 'UMS admin dashboard with an empty database'),
        ],
      },
      {
        title: 'AI Search Lab',
        url: 'github.com/…/Search-Visualizer',
        bg: '#5F11D1', accent: '#40EA6B', fg: '#ffffff', text: '#ffffff', mesh: '#ffffff',
        description: 'Two Python visualizers that show how search algorithms explore a grid, from blind search to heuristics.',
        listLabel: 'Inside the build',
        bullets: [
          '[BFS, DFS, UCS, DLS, IDDFS and bidirectional](3) uninformed search',
          '[A* and Greedy Best-First](1) on weighted terrain',
          'Re-planning when [new obstacles](2) block the current path',
          'Live metrics for [nodes visited, path cost and time](3)',
        ],
        link: { label: 'View code', href: `${GH}/Informed-Search-Visualizer` },
        tech: ['Python', 'Tkinter', 'A*', 'BFS', 'DFS'],
        slides: [
          { type: 'search', title: 'A* search · re-created in your browser', algo: 'astar' },
          { type: 'search', title: 'Greedy best-first · re-created in your browser', algo: 'greedy' },
          {
            type: 'table', title: 'What the two visualizers cover',
            rows: [
              ['Uninformed', 'BFS · DFS · UCS · DLS · IDDFS · Bidirectional'],
              ['Informed', 'A* · Greedy Best-First'],
              ['Map editor', 'Walls, start and goal placed by mouse'],
              ['Metrics', 'Visited nodes · path cost · milliseconds'],
            ],
          },
        ],
      },
    ],

    experience: {
      heading: 'EXPERIENCE',
      roles: [
        { role: 'Co-Founder', org: 'Repofolio', when: 'Nov 2026 – Present' },
        { role: 'DevOps Engineer', org: 'Digitalsofts', when: 'Aug – Sep 2026' },
        { role: 'Technical Lead', org: 'ACM, Association for Computing Machinery', when: 'Jan – Sep 2026' },
        { role: 'CyberSecurity Intern', org: 'DevelopersHub Corporation', when: 'Apr – Jun 2026' },
        { role: 'Logistics Head', org: 'FAST Society of Cybersecurity', when: 'Sep 2025 – May 2026' },
        { role: 'Operations Co-Head', org: 'TEDxFAST Faisalabad', when: 'Aug – Nov 2025' },
        { role: 'HR Lead, Hackathon', org: 'GDGoC FAST NUCES CFD · nearly 100 teams', when: 'Mar – May 2025' },
        { role: 'BS Computer Science', org: 'FAST NUCES · FSc Pre-Engineering, Punjab College (2021 – 23)', when: '2024 – 2028' },
      ],
      community:
        'Mentoring students for 2.5+ years through a tech community I started, with nearly 50 counselled one to one.',
      skills: ['Linux', 'Python', 'Bash', 'Git', 'Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD', 'AWS', 'GitOps', 'FastAPI', 'n8n'],
      languages: 'Urdu · Punjabi · English · German (limited) · French (elementary)',
    },

    contacts: [
      { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/roay-abdullah/', hint: 'The quickest way to reach me!' },
      { id: 'github', label: 'Github', href: GH, hint: 'Where the YAML lives' },
      { id: 'email', label: 'Email', href: 'mailto:royabdullah908@gmail.com', hint: 'Long story? Mail works great too :)' },
    ],
  };
})();
