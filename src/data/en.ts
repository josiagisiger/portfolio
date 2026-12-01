import type { SiteContent } from './types';

const en = {
  meta: {
    title: 'Josia Gisiger',
    description: 'Josia Gisiger, system engineer at Julius Baer in Zurich. Work, projects, certificates and skills.',
  },
  nav: {
    label: 'Sections',
    language: 'Language',
    work: 'Work',
    projects: 'Projects',
    certificates: 'Certificates',
    timeline: 'Timeline',
    contact: 'Contact',
  },
  hero: {
    subtitle: "System engineer at Julius Baer in Zurich, looking after the bank's standard workplace.",
    email: 'Email me',
    github: 'See my code on GitHub',
    glance: [
      { label: 'Now', value: 'System Engineer, Julius Baer' },
      { label: 'Age', value: '{age}' },
      { label: 'Lives in', value: 'Oberrieden, canton of Zurich' },
      { label: 'Speaks', value: 'German, English (C1)' },
      { label: 'Email', value: '<a href="mailto:josia.gisiger@ik.me">josia.gisiger@ik.me</a>' },
      { label: 'From Feb 2027', value: 'Military service as a Rettungssoldat' },
    ],
  },
  work: {
    title: 'Where I work',
    intro: "I've worked at Julius Baer since 2023, today as a system engineer in Core Application Operation.",
    items: [
      {
        when: 'Aug 2026 – today',
        title: 'System Engineer',
        where: 'Julius Baer, Core Application Operation · Zurich (hybrid)',
        text: "I support the standard workplace: operating system, base applications, Microsoft apps and services, Adobe and browsing. I also evaluate and install software that isn't part of the standard setup.",
      },
      {
        when: 'Aug 2023 – Aug 2026',
        title: 'Apprenticeship as ICT-Fachmann EFZ',
        where: 'Julius Baer · Zurich',
        text: 'Rotations through IT Service Desk, IT Onsite Support, Electronic Workplace, and IT Support Processes &amp; Analytics.',
        honours: [
          '<strong>Award: ICT Berufsabschluss im Rang 2026</strong> from the Zürcher Lehrbetriebsverband ICT',
          '<strong>Final grade 5.3</strong> out of 6',
          'ITIL 4 Foundation, Splunk Search Expert and two Red Hat badges earned along the way',
        ],
      },
    ],
  },
  projects: {
    title: 'Projects',
    groups: { school: 'At school', free: 'In my free time' },
    quickLook: 'Quick look',
    readMore: 'Read the project page',
  },
  setup: {
    title: 'Linux at home',
    paragraphs: [
      'Linux has been my daily driver for almost a year. I set up CachyOS with the Hyprland desktop in my free time, and using it every day is how I keep practising Linux outside of work.',
      'Next up is my own configuration, see <a href="#dotfiles">my own dotfiles for CachyOS</a>.',
    ],
  },
  certificates: {
    title: 'Certificates I hold',
    intro: 'Open a certificate to see what it covers.',
    openAll: 'Open all',
    closeAll: 'Close all',
    items: [
      {
        name: 'Bildungsportfolio M169: Services mit Containern bereitstellen',
        meta: 'ICT-Berufsbildung Schweiz · Jul 2026',
        body: [
          'Module 169, completed in the Cloud-native Bootcamp. Docker and Podman on EC2, building images and pushing them to a registry, Docker Compose, a high-availability Docker Swarm cluster, and monitoring and hardening with Prometheus, Grafana, Trivy and AppArmor.',
          'Official competence: <em>"Stellt lokale Services mit Containern bereit und administriert diese."</em> The module comes from the Informatiker/in EFZ Plattformentwicklung curriculum, so I took it on top of my own apprenticeship.',
        ],
        link: { href: 'https://modulbaukasten.ch/Module/169_1_.pdf', label: 'Module description (PDF)' },
      },
      {
        name: 'Bildungsportfolio M346: Cloud-Lösungen konzipieren und realisieren',
        meta: 'ICT-Berufsbildung Schweiz · May 2026',
        body: [
          'Module 346, completed in the Cloud-native Bootcamp. Cost and TCO analysis, comparing AWS, Azure and GCP, then building on AWS: EC2, S3, EBS and EFS, cloud-init, VPC design, load balancing with auto scaling, backups with snapshots, and a client VPN with mutual certificate authentication.',
          'Official competence: <em>"Beurteilt die Eignung von Cloud Services hinsichtlich der betrieblichen Anforderung. Entwickelt ein technisches Konzept und realisiert die gewählte Lösung."</em> Part of the Informatiker/in EFZ Plattformentwicklung and Applikationsentwicklung curricula.',
        ],
        link: {
          href: 'https://modulbaukasten.ch/Module/346_1_Cloud%20L%C3%B6sungen%20konzipieren%20und%20realisieren.pdf',
          label: 'Module description (PDF)',
        },
      },
      {
        name: 'Red Hat System Administration I (RH124)',
        meta: 'Red Hat · May 2026',
        body: ['Core Linux administration on RHEL 9: the shell, files and permissions, users and groups, processes, systemd services, SSH, logging, networking and software packages.'],
        link: { href: 'https://www.credly.com/badges/715b0905-f86d-43d4-a1e0-97004b6f946d', label: 'Show the credential on Credly' },
      },
      {
        name: 'Splunk Search Expert',
        meta: 'Splunk · Apr 2026',
        body: ['A Coursera specialization from Splunk Education on searching and analysing machine data with SPL: filtering, transforming commands, field extraction, lookups and visualizations.'],
        link: { href: 'https://coursera.org/share/7d4f657e57d7493dfce54a68668a75f1', label: 'Show the credential on Coursera' },
      },
      {
        name: 'Getting Started with Linux Fundamentals (RH104)',
        meta: 'Red Hat · Mar 2026',
        body: ["Red Hat's introduction to Linux: navigating the command line and file system, managing files, editing text, and the basics of users and permissions."],
        link: { href: 'https://www.credly.com/badges/dc6c5690-0e70-49d1-bf1b-06f2c3ff720e', label: 'Show the credential on Credly' },
      },
      {
        name: 'ITIL® 4 Foundation',
        meta: 'PeopleCert · Feb 2025, valid until Feb 2028',
        body: ['The industry framework for IT service management: the service value system and practices such as incident, problem and change management. It was the background for my rotation in IT Support Processes &amp; Analytics.'],
      },
      {
        name: 'Certificate in Advanced English (C1)',
        meta: 'Cambridge · Feb 2022',
        body: ['Cambridge English exam at CEFR level C1. It shows I can work confidently in English, from documentation to international teams.'],
      },
    ],
  },
  schools: {
    title: 'Schools and courses',
    intro: 'The training behind my apprenticeship and certificates.',
    items: [
      {
        when: '2023 – 2026',
        title: 'ICT-Fachmann EFZ',
        where: 'TBZ Technische Berufsschule Zürich',
        text: 'The Swiss federal diploma for ICT specialists, covering user support, workplace management, networking and IT service management. Inter-company courses at the Zürcher Lehrbetriebsverband ICT.',
      },
      {
        when: 'Feb – Jul 2026',
        title: 'Cloud-native Bootcamp',
        where: 'TBZ Technische Berufsschule Zürich',
        text: '<em>Vorkurs Cloud-native, DevOps und Container</em>: Git, Linux and SSH, then modules 346 (cloud) and 169 (containers) from the Informatiker/in EFZ Plattformentwicklung curriculum. Each module was assessed with hands-on competence checks that I explained to the coach.',
      },
      {
        when: '2024 – 2025',
        title: 'BankFIT',
        where: 'CYP',
        text: "CYP is the Swiss banking industry's training centre. BankFIT teaches banking, corporate finance and securities law to apprentices in non-commercial roles, so I understand the business my IT work supports.",
      },
    ],
  },
  skills: {
    title: 'What I work with',
    groups: [
      { title: 'Workplace & support', icon: 'headset', items: ['2nd line IT support', 'Windows 11', 'Microsoft apps & services', 'Adobe applications', 'Software evaluation & installation'] },
      { title: 'Linux & cloud', icon: 'cloud', items: ['Red Hat Enterprise Linux', 'AWS (EC2, S3, VPC)', 'Docker & Docker Swarm', 'Podman', 'Cloud-init / infrastructure as code'] },
      { title: 'Operations', icon: 'activity', items: ['ITIL 4 service management', 'Systems & platform management', 'Networking', 'Splunk & log analysis', 'Prometheus & Grafana'] },
      { title: 'Scripting & code', icon: 'code', items: ['PowerShell', 'Python', 'TypeScript', 'Git, GitHub & GitLab'] },
    ],
  },
  outside: {
    title: 'Outside work',
    items: [
      {
        title: 'Leader at Cevi Oberrieden-Horgen',
        icon: 'campfire',
        since: 'Since 2009, leader since 2017',
        text: 'I lead a group, I\'m a leader on our camps and I help manage our buildings and equipment. I also run our booth at the Chilbi Oberrieden and teach on Cevi Region Zürich courses. Since March 2024 I\'ve been on the project team of <a href="projects/conveniat27/">conveniat27</a>, the national Cevi camp.',
      },
      {
        title: 'Firefighter at Feuerwehr Thalwil/Oberrieden',
        icon: 'firetruck',
        since: 'Since 2023',
        text: 'I go to the regular exercises and turn out when the pager goes off.',
      },
    ],
    also: 'I also hike in the mountains, play guitar, listen to rock and metal and play story games with friends. At home I try out new tools in containers.',
    more: 'More about my free time',
  },
  timeline: {
    title: 'Timeline',
    intro: "What's coming up, and what happened at work, at school and in my free time.",
    filterLabel: 'Filter the timeline',
    all: 'All',
    kinds: { work: 'Work', school: 'School', free: 'Free time', mil: 'Military' },
    upcomingLabel: 'Coming up',
    upcoming: [
      {
        when: 'Later',
        kind: 'school',
        title: 'Further education',
        where: 'Not decided yet',
        text: "Two programmes I'm interested in:",
        list: [
          'Dipl. Informatiker/in HF, Cloud-native Engineer at TBZ, building on the bootcamp',
          'Dipl. Informatiker/in HF Plattformentwicklung with a focus on cyber security at ipso! Bildung',
        ],
      },
      {
        when: 'Feb – Nov 2027',
        kind: 'mil',
        title: 'Military service as a Rettungssoldat',
        where: 'Wangen an der Aare',
        text: "I'll do my recruit school (RS) as a rescue soldier in Wangen an der Aare, where all of the Swiss Army's rescue troops are trained. The rescue troops support civil authorities with disaster relief and rescue operations. As a <em>Durchdiener</em> I'll complete my whole service in one block, probably until November 2027, instead of returning for refresher courses every year.",
      },
    ],
    pastLabel: 'So far',
    past: [
      { when: 'Nov 2026', kind: 'free', text: 'Made my first code contribution to the conveniat27 website.' },
      { when: 'Aug 2026', kind: 'work', text: 'Moved from apprentice to System Engineer at Julius Baer.' },
      { when: 'Jul 2026', kind: 'school', text: 'Graduated as ICT-Fachmann EFZ with a 5.3 and the award for finishing <em>im Rang</em>.' },
      { when: 'Jul 2026', kind: 'school', text: 'Finished the TBZ Cloud-native Bootcamp with certificates for modules 346 and 169.' },
      { when: 'Mar 2024', kind: 'free', text: 'Joined the project team of conveniat27, the national Cevi camp, responsible for the Stabsstelle Admin.' },
      { when: '2023', kind: 'free', text: 'Joined Feuerwehr Thalwil/Oberrieden.' },
      { when: 'Aug 2023', kind: 'work', text: 'Started my apprenticeship as ICT-Fachmann EFZ at Julius Baer.' },
    ],
  },
  contact: {
    title: 'Write to me',
    lead: 'The best way to reach me is by email.',
    email: 'Write to josia.gisiger@ik.me',
    linkedin: 'Send me a message on LinkedIn',
  },
  footer: { source: 'Source code', builtWith: 'Built with Astro', imprint: 'Imprint' },
  projectPage: {
    back: 'All projects',
    next: 'Next project',
    status: 'Status',
    kinds: { school: 'School project', free: 'Free-time project' },
  },
  legalPage: { back: 'Home page' },
  freeTime: {
    title: 'Free time',
    description: 'Josia Gisiger outside work: leader at Cevi Oberrieden-Horgen, firefighter in Thalwil and Oberrieden, and hiking, guitar, games and Linux at home.',
    subtitle: "Cevi, the fire brigade and what else I do when I'm not working.",
    back: 'Home page',
    items: [
      {
        title: 'Cevi Oberrieden-Horgen',
        icon: 'campfire',
        meta: 'Since 2009, leader since 2017',
        body: [
          "I joined Cevi as a child in 2009 and have been a leader since 2017. These days I lead a group, I'm a leader on our camps and I help manage our buildings and equipment. I also run our booth at the Chilbi Oberrieden and teach on Cevi Region Zürich courses. At Cevi I go by Chnobli.",
          'I hold the J+S leader qualification for camp sports and trekking. I stay because I like being outdoors and I like the people. And I want the kids today to get what I got as a participant.',
          'Since March 2024 I\'ve also been on the project team of conveniat27, the national Cevi camp in summer 2027. More on that on the <a href="../projects/conveniat27/">conveniat27 project page</a>.',
        ],
        link: { href: 'https://cevioho.ch/', label: 'Visit cevioho.ch' },
      },
      {
        title: 'Feuerwehr Thalwil/Oberrieden',
        icon: 'firetruck',
        meta: 'Since 2023',
        body: ["I'm a member of the fire brigade for Thalwil and Oberrieden. I go to the regular exercises and turn out when the pager goes off."],
        link: { href: 'https://www.talo.ch/', label: 'Visit talo.ch' },
      },
      {
        title: 'Hiking',
        icon: 'mountain',
        meta: 'Day hikes and trekking',
        body: ['On free days I head into the mountains for a day hike. With Cevi I go trekking.'],
      },
      {
        title: 'Guitar and music',
        icon: 'music',
        meta: 'Guitar since I was a child',
        body: ["I've played guitar since I was a child, for fun on my own and at the campfire with Cevi. I mostly listen to rock and metal, and I go to concerts when I can."],
      },
      {
        title: 'Video games',
        icon: 'device-gamepad-2',
        meta: 'Story games and RPGs',
        body: ['I like games with a good story, RPGs above all, and I usually play them with friends.'],
      },
      {
        title: 'Tech at home',
        icon: 'terminal-2',
        meta: 'Linux and containers',
        body: ['My computer at home runs <a href="../#setup">Linux</a>, and I use containers to try out new tools. Two projects on this site go with it: my <a href="../projects/immich/">Immich photo server</a> and <a href="../#dotfiles">my own dotfiles</a>.'],
      },
    ],
  },
  notFound: {
    title: 'Page not found',
    text: "This page doesn't exist, or it has moved.",
    home: 'Go to the home page',
  },
} satisfies SiteContent;

export default en;
