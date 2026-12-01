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
        "Your code works on your machine. I make it work everywhere. I'm Roy Abdullah, a DevOps and cloud engineer, Co-Founder & CTO of Repofolio and a CS student at FAST NUCES '28. I build CI/CD pipelines, AWS infrastructure and Kubernetes deployments that actually run.",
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
          note: 'Does your app work, but nobody has checked how it is locked down? That is the part I enjoy. Cybersecurity intern turned DevOps engineer, building security into every pipeline on the way to DevSecOps.',
        },
      ],
    },

    projectsIntro: {
      heading: 'MY PROJECTS',
      sub: "Scroll to see some of the stuff I've built or helped build :)",
    },

    projects: [
      {
        title: 'Repofolio',
        url: 'repofolio.com',
        bg: '#FBF6EA', accent: '#1F3FBF', fg: '#111111', text: '#111111', mesh: '#1F3FBF',
        description: "A live AI career platform I co-founded and run as CTO. It turns a developer's GitHub repositories into proof of skill.",
        listLabel: 'What I own',
        bullets: [
          'GitHub Actions pipelines that take every change from commit to production',
          'Product quality and testing across the [scanner, job matching and interviews](4) and [CV builder](2)',
          'An AI that is [checked against your own work](3), so invented numbers or tools get removed',
          '60+ developers signed up and 450+ repositories analysed so far',
        ],
        link: { label: 'Live site', href: 'https://www.repofolio.com/' },
        tech: ['GitHub Actions', 'CI/CD', 'Testing', 'AI'],
        slides: [
          img('repofolio-home', 'Repofolio home page: Your code is your CV'),
          img('repofolio-templates', 'Repofolio CV templates'),
          img('repofolio-check', 'Repofolio rejecting an AI suggestion that is not backed by the CV'),
          {
            type: 'flow', title: 'From repositories to a job',
            steps: [
              ['Connect GitHub', 'read-only access'],
              ['Scan the code', 'skills with evidence'],
              ['Tailor the CV', 'ATS-scored for each job'],
              ['Match jobs', 'roles that fit'],
              ['Mock interview', 'AI, voice and camera'],
            ],
          },
        ],
      },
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
        title: 'GCP to AKS',
        url: 'Azure migration architecture',
        bg: '#0B1B33', accent: '#4FB3FF', fg: '#ffffff', text: '#ffffff', mesh: '#4FB3FF',
        description: "The target Azure architecture for moving a client's transportation management system off a GCP-based design. Done at Digitalsofts with two contributors.",
        listLabel: 'Worked on',
        bullets: [
          '[Three isolated environments](2), with staging and UAT private and production behind Front Door and a WAF',
          'The monorepo split into [7 containers](1) that scale separately',
          '[Zone-redundant PostgreSQL, Key Vault secrets](2) and a failover plan with RTO/RPO targets',
          'A cost model and a [GCP vs Azure comparison](3) presented to management',
        ],
        link: { label: 'Details', href: 'https://www.linkedin.com/in/roy-abdullah/details/projects/', more: 'Read more on LinkedIn' },
        tech: ['Azure', 'AKS', 'Kubernetes', 'PostgreSQL', 'Key Vault', 'Front Door'],
        slides: [
          {
            type: 'flow', title: 'Production path on Azure',
            steps: [
              ['Azure Front Door', 'public entry'],
              ['Application Gateway', 'WAF'],
              ['AKS', '7 containers, HPA'],
              ['PostgreSQL Flexible', 'private endpoint'],
            ],
          },
          {
            type: 'table', title: 'Design decisions',
            rows: [
              ['Staging and UAT', 'Reachable only through Bastion / VPN'],
              ['Database', 'Zone-redundant HA, 30-day point-in-time backups'],
              ['Secrets', 'Key Vault through the CSI driver'],
              ['Scale', 'Sized for 500 web and 2,000+ mobile users'],
            ],
          },
          {
            type: 'table', title: 'GCP vs Azure, service by service',
            rows: [
              ['GKE', 'Azure Kubernetes Service'],
              ['Cloud SQL', 'PostgreSQL Flexible Server'],
              ['Load Balancing + Cloud Armor', 'Front Door + Application Gateway'],
            ],
          },
        ],
      },
      {
        title: 'Two-AZ VPC',
        url: 'AWS production network',
        bg: '#FFF4E2', accent: '#B85C00', fg: '#111111', text: '#111111', mesh: '#B85C00',
        description: 'A production-style AWS network across two Availability Zones, built so nothing private is reachable directly from outside.',
        listLabel: 'Worked on',
        bullets: [
          'A public and a private subnet in [each zone](1)',
          'An [Application Load Balancer](1) as the only way in, with NAT gateways for outbound updates',
          'App servers in a private [Auto Scaling group](1) behind a security group',
          'An [S3 gateway endpoint](2) that keeps storage traffic off the public internet',
        ],
        link: { label: 'Details', href: 'https://www.linkedin.com/in/roy-abdullah/details/projects/', more: 'Read more on LinkedIn' },
        tech: ['AWS', 'Amazon VPC', 'EC2', 'ALB', 'Auto Scaling', 'NAT Gateway', 'IAM'],
        slides: [
          {
            type: 'flow', title: 'Inbound path',
            steps: [
              ['Internet', 'users'],
              ['Load Balancer', 'two Availability Zones'],
              ['Security group', 'filters traffic'],
              ['Auto Scaling group', 'private subnets'],
            ],
          },
          {
            type: 'table', title: 'What each piece is for',
            rows: [
              ['Two zones', 'The setup survives one going down'],
              ['Load balancer', 'Only route for inbound traffic'],
              ['NAT gateways', 'Outbound updates from private subnets'],
              ['S3 endpoint', 'Storage without the public internet'],
            ],
          },
        ],
      },
      {
        title: 'K8s Rollouts',
        url: 'github.com/…/Deployment-Strategies',
        bg: '#EAF0FF', accent: '#326CE5', fg: '#111111', text: '#111111', mesh: '#326CE5',
        description: 'Four Kubernetes deployment strategies as full manifests you can run locally on KinD.',
        listLabel: 'Inside the build',
        bullets: [
          '[Recreate](1) and zero-downtime [rolling updates](2)',
          '[Blue-green](1) with two environments side by side',
          'A [canary](3) split between 4 stable replicas and 1 new one',
          'NGINX Ingress, ConfigMaps and resource limits in support',
        ],
        link: { label: 'View code', href: `${GH}/Kubernetes-Deployment-Strategies` },
        tech: ['Kubernetes', 'KinD', 'NGINX', 'YAML'],
        slides: [
          {
            type: 'table', title: 'Four ways to ship a new version',
            rows: [
              ['Recreate', 'Stop every old pod, then start the new ones'],
              ['Rolling update', 'Replace pods a few at a time'],
              ['Blue-green', 'Two environments, then switch traffic'],
              ['Canary', 'A small share of traffic goes first'],
            ],
          },
          {
            type: 'term', title: 'rolling-update-deployment/deployment.yml',
            lines: [
              ['info', 'replicas: 4'],
              ['dim', 'strategy:'],
              ['dim', '  type: RollingUpdate'],
              ['dim', '  rollingUpdate:'],
              ['ok', '    maxSurge: 1'],
              ['ok', '    maxUnavailable: 0'],
            ],
          },
          {
            type: 'flow', title: 'Canary traffic split',
            steps: [
              ['NGINX Ingress', 'one entry point'],
              ['web-service', 'selector app: web'],
              ['nginx v1, stable', '4 replicas, about 80%'],
              ['apache v2, canary', '1 replica, about 20%'],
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
          'Kubernetes [Deployments, Services and RBAC](1) for the app and its datastores',
          'A [Helm-managed monitoring stack](1), used to watch killed pods get rescheduled',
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
        title: 'Tasdeeq',
        url: 'gotruenorth-ai.vercel.app',
        bg: '#F7F5E6', accent: '#0F7B6C', fg: '#111111', text: '#111111', mesh: '#0F7B6C',
        description: 'An invoice quality gate that catches the wrong number before it is saved. Built in a team of three for Agent-a-thon by GDGoC FAST NUCES CFD.',
        listLabel: 'Inside the build',
        bullets: [
          '[7 AI agents](2) coordinated by a manager agent',
          'Flags calculation errors, duplicate bills and [abnormal prices](1)',
          'Reads English and Urdu invoice photos with Gemma 4',
          'A [Chrome extension](3) that blocks bad submissions on live web forms',
        ],
        link: { label: 'Live site', href: 'https://gotruenorth-ai.vercel.app/' },
        tech: ['TypeScript', 'Next.js', 'Gemma 4', 'Multi-agent', 'Chrome Extension'],
        slides: [
          img('tasdeeq-home', 'Tasdeeq home page: Catch the wrong number before it is saved'),
          img('tasdeeq-agents', 'Tasdeeq multi-agent dashboard'),
          {
            type: 'flow', title: 'From entry to acceptance',
            steps: [
              ['Web app or extension', 'invoice or form'],
              ['Deterministic checks', 'maths and required fields'],
              ['Gemma 4', 'contextual anomalies'],
              ['Human review', 'fix or justify'],
              ['Release', 'SHA-256 seal'],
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
      {
        title: 'More Builds',
        url: 'github.com/Roay-Abdullah',
        bg: '#141414', accent: '#C5FA85', fg: '#ffffff', text: '#ffffff', mesh: '#C5FA85',
        description: 'Coursework, team projects and automation, from 8088 assembly to EEG statistics.',
        listLabel: 'A few of them',
        bullets: [
          '[Wumpus World and Sudoku](1) solved with logic and constraints',
          '[NeuroWave](1), EEG data from 82 subjects analysed by a team of five',
          '[Course registration in C](2) with one POSIX thread per student',
          '[Linux maintenance and Docker](3) automation',
        ],
        link: { label: 'All repos', href: `${GH}?tab=repositories`, more: 'Browse every repository' },
        tech: ['C', 'C++', 'Assembly', 'Python', 'FastAPI', 'React', 'Shell', 'Docker'],
        slides: [
          {
            type: 'table', title: 'AI and data',
            rows: [
              ['Wumpus World', 'Resolution-based agent, FastAPI and React'],
              ['Sudoku CSP', 'AC-3 and MRV'],
              ['NeuroWave', 'Markov and regression models in Streamlit'],
            ],
          },
          {
            type: 'table', title: 'Systems and C++',
            rows: [
              ['Course Registration', 'C, POSIX threads, per-course mutexes'],
              ['Atari Breakout', '8088 Assembly, video memory and BIOS'],
              ['Legends of Valor', 'C++ RPG with turn-based combat'],
              ['Student Management', 'C++ console app, role logins'],
            ],
          },
          {
            type: 'table', title: 'Linux and Docker',
            rows: [
              ['Daily maintenance', 'Bash and cron: updates, logs, /etc backups'],
              ['Two-tier Flask app', 'Flask and MySQL with Docker Compose'],
            ],
          },
        ],
      },
    ],

    experience: {
      heading: 'EXPERIENCE',
      roles: [
        { role: 'Co-Founder & CTO', org: 'Repofolio · 60+ developers, 450+ repositories analysed', when: 'Nov 2026 – Present' },
        { role: 'Vice President', org: 'ACM, FAST NUCES CFD · Technical Lead, Jan – Aug 2026', when: 'Sep 2026 – Present' },
        { role: 'DevOps Engineer Intern', org: 'Digitalsofts · AKS migration design, Terraform, GitOps', when: 'Aug – Sep 2026' },
        { role: 'Cybersecurity Intern', org: 'DevelopersHub Corporation · Wireshark, VLANs, Bash', when: 'Apr – Jun 2026' },
      ],
      volunteering: {
        heading: 'Volunteering',
        roles: [
          { role: 'Logistics Head', org: 'FAST Society of Cybersecurity', when: 'Sep 2025 – Jun 2026' },
          { role: 'Operations Co-Head', org: 'TEDxFAST Faisalabad · 8 speakers, 350 attendees', when: 'Aug – Dec 2025' },
          { role: 'HR Lead, Hackathon', org: 'GDGoC FAST NUCES CFD · nearly 100 teams, PKR 1M secured', when: 'Feb – May 2025' },
        ],
      },
      education: {
        heading: 'Education',
        roles: [
          { role: 'BS Computer Science', org: 'FAST NUCES, Faisalabad', when: 'Aug 2024 – Jun 2028' },
          { role: 'FSc Pre-Engineering', org: 'Punjab College of Science, Faisalabad', when: 'Aug 2021 – May 2023' },
        ],
      },
      community:
        'Running a student tech community for 4.5 years across NUST, COMSATS, UET, FAST and UAF. In summer 2026 I took 20+ students through a project-based data analytics roadmap.',
      skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Helm', 'Terraform', 'GitHub Actions', 'GitOps', 'Prometheus', 'Grafana', 'Nginx', 'Linux', 'Bash', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'n8n', 'Wireshark'],
      languages: 'Urdu and Punjabi (native) · English (professional) · German (limited) · French (elementary)',
    },

    contacts: [
      { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/roy-abdullah/', hint: 'The quickest way to reach me!' },
      { id: 'github', label: 'Github', href: GH, hint: 'Where the YAML lives' },
      { id: 'email', label: 'Email', href: 'mailto:royabdullah908@gmail.com', hint: 'Long story? Mail works great too :)' },
    ],
  };
})();
