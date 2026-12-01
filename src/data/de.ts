import type { SiteContent } from './types';

const de = {
  meta: {
    title: 'Josia Gisiger',
    description: 'Josia Gisiger, System Engineer bei Julius Bär in Zürich. Berufserfahrung, Projekte, Zertifikate und Skills.',
  },
  nav: {
    label: 'Abschnitte',
    language: 'Sprache',
    work: 'Arbeit',
    projects: 'Projekte',
    certificates: 'Zertifikate',
    timeline: 'Zeitleiste',
    contact: 'Kontakt',
  },
  hero: {
    subtitle: 'System Engineer bei Julius Bär in Zürich, zuständig für den Standardarbeitsplatz der Bank.',
    email: 'E-Mail schreiben',
    github: 'Code auf GitHub ansehen',
    glance: [
      { label: 'Aktuell', value: 'System Engineer, Julius Bär' },
      { label: 'Alter', value: '{age}' },
      { label: 'Wohnort', value: 'Oberrieden ZH' },
      { label: 'Sprachen', value: 'Deutsch, Englisch (C1)' },
      { label: 'E-Mail', value: '<a href="mailto:josia.gisiger@ik.me">josia.gisiger@ik.me</a>' },
      { label: 'Ab Feb. 2027', value: 'Militärdienst als Rettungssoldat' },
    ],
  },
  work: {
    title: 'Wo ich arbeite',
    intro: 'Seit 2023 arbeite ich bei Julius Bär, heute als System Engineer in der Core Application Operation.',
    items: [
      {
        when: 'Aug. 2026 – heute',
        title: 'System Engineer',
        where: 'Julius Bär, Core Application Operation · Zürich (hybrid)',
        text: 'Ich betreue den Standardarbeitsplatz: Betriebssystem, Basisapplikationen, Microsoft Apps und Services, Adobe und Browser. Zudem evaluiere und installiere ich Software, die nicht zum Standard gehört.',
      },
      {
        when: 'Aug. 2023 – Aug. 2026',
        title: 'Lehre als ICT-Fachmann EFZ',
        where: 'Julius Bär · Zürich',
        text: 'Einsätze im IT Service Desk, IT Onsite Support, Electronic Workplace sowie in IT Support Processes &amp; Analytics.',
        honours: [
          '<strong>Auszeichnung: ICT Berufsabschluss im Rang 2026</strong> vom Zürcher Lehrbetriebsverband ICT',
          '<strong>Abschlussnote 5.3</strong> von 6',
          'Während der Lehre erworben: ITIL 4 Foundation, Splunk Search Expert und zwei Red Hat Badges',
        ],
      },
    ],
  },
  projects: {
    title: 'Projekte',
    groups: { school: 'In der Schule', free: 'In der Freizeit' },
    quickLook: 'Kurz gefasst',
    readMore: 'Zur Projektseite',
  },
  setup: {
    title: 'Linux zu Hause',
    paragraphs: [
      'Seit fast einem Jahr nutze ich Linux als tägliches System. CachyOS mit dem Hyprland-Desktop habe ich in meiner Freizeit selbst eingerichtet, und die tägliche Nutzung hält mein Linux-Wissen auch ausserhalb der Arbeit in Übung.',
      'Als Nächstes kommt eine eigene Konfiguration, siehe <a href="#dotfiles">Eigene Dotfiles für CachyOS</a>.',
    ],
  },
  certificates: {
    title: 'Meine Zertifikate',
    intro: 'Ein Klick auf ein Zertifikat zeigt, was es abdeckt.',
    openAll: 'Alle öffnen',
    closeAll: 'Alle schliessen',
    items: [
      {
        name: 'Bildungsportfolio M169: Services mit Containern bereitstellen',
        meta: 'ICT-Berufsbildung Schweiz · Juli 2026',
        body: [
          'Modul 169, abgeschlossen im Cloud-native Bootcamp. Docker und Podman auf EC2, eigene Images bauen und in eine Registry pushen, Docker Compose, ein hochverfügbarer Docker-Swarm-Cluster sowie Monitoring und Härtung mit Prometheus, Grafana, Trivy und AppArmor.',
          'Offizielle Kompetenz: <em>«Stellt lokale Services mit Containern bereit und administriert diese.»</em> Das Modul stammt aus dem Bildungsplan Informatiker/in EFZ Plattformentwicklung, ich habe es also zusätzlich zu meiner Lehre besucht.',
        ],
        link: { href: 'https://modulbaukasten.ch/Module/169_1_.pdf', label: 'Modulbeschreibung (PDF)' },
      },
      {
        name: 'Bildungsportfolio M346: Cloud-Lösungen konzipieren und realisieren',
        meta: 'ICT-Berufsbildung Schweiz · Mai 2026',
        body: [
          'Modul 346, abgeschlossen im Cloud-native Bootcamp. Kosten- und TCO-Analyse, Vergleich von AWS, Azure und GCP, danach Umsetzung auf AWS: EC2, S3, EBS und EFS, Cloud-init, VPC-Design, Load Balancing mit Auto Scaling, Backups mit Snapshots und ein Client-VPN mit gegenseitiger Zertifikats-Authentifizierung.',
          'Offizielle Kompetenz: <em>«Beurteilt die Eignung von Cloud Services hinsichtlich der betrieblichen Anforderung. Entwickelt ein technisches Konzept und realisiert die gewählte Lösung.»</em> Teil der Bildungspläne Informatiker/in EFZ Plattformentwicklung und Applikationsentwicklung.',
        ],
        link: {
          href: 'https://modulbaukasten.ch/Module/346_1_Cloud%20L%C3%B6sungen%20konzipieren%20und%20realisieren.pdf',
          label: 'Modulbeschreibung (PDF)',
        },
      },
      {
        name: 'Red Hat System Administration I (RH124)',
        meta: 'Red Hat · Mai 2026',
        body: ['Grundlegende Linux-Administration auf RHEL 9: Shell, Dateien und Berechtigungen, Benutzer und Gruppen, Prozesse, systemd-Services, SSH, Logging, Netzwerk und Softwarepakete.'],
        link: { href: 'https://www.credly.com/badges/715b0905-f86d-43d4-a1e0-97004b6f946d', label: 'Nachweis auf Credly ansehen' },
      },
      {
        name: 'Splunk Search Expert',
        meta: 'Splunk · Apr. 2026',
        body: ['Eine Coursera-Spezialisierung von Splunk Education zum Durchsuchen und Auswerten von Maschinendaten mit SPL: Filtern, transformierende Befehle, Feldextraktion, Lookups und Visualisierungen.'],
        link: { href: 'https://coursera.org/share/7d4f657e57d7493dfce54a68668a75f1', label: 'Nachweis auf Coursera ansehen' },
      },
      {
        name: 'Getting Started with Linux Fundamentals (RH104)',
        meta: 'Red Hat · März 2026',
        body: ['Die Linux-Einführung von Red Hat: Kommandozeile und Dateisystem, Dateien verwalten, Texte bearbeiten sowie Grundlagen zu Benutzern und Berechtigungen.'],
        link: { href: 'https://www.credly.com/badges/dc6c5690-0e70-49d1-bf1b-06f2c3ff720e', label: 'Nachweis auf Credly ansehen' },
      },
      {
        name: 'ITIL® 4 Foundation',
        meta: 'PeopleCert · Feb. 2025, gültig bis Feb. 2028',
        body: ['Das Standard-Framework für IT-Service-Management: das Service Value System und Praktiken wie Incident, Problem und Change Management. Es war die Grundlage für meinen Einsatz in IT Support Processes &amp; Analytics.'],
      },
      {
        name: 'Certificate in Advanced English (C1)',
        meta: 'Cambridge · Feb. 2022',
        body: ['Englischprüfung von Cambridge auf GER-Niveau C1. Sie zeigt, dass ich sicher auf Englisch arbeite, von der Dokumentation bis zu internationalen Teams.'],
      },
    ],
  },
  schools: {
    title: 'Schulen und Kurse',
    intro: 'Die Ausbildung hinter meiner Lehre und meinen Zertifikaten.',
    items: [
      {
        when: '2023 – 2026',
        title: 'ICT-Fachmann EFZ',
        where: 'TBZ Technische Berufsschule Zürich',
        text: 'Das eidgenössische Fähigkeitszeugnis für ICT-Fachleute, mit Fokus auf User Support, Arbeitsplatz-Management, Netzwerktechnik und IT-Service-Management. Dazu überbetriebliche Kurse beim Zürcher Lehrbetriebsverband ICT.',
      },
      {
        when: 'Feb. – Juli 2026',
        title: 'Cloud-native Bootcamp',
        where: 'TBZ Technische Berufsschule Zürich',
        text: '<em>Vorkurs Cloud-native, DevOps und Container</em>: Git, Linux und SSH, danach die Module 346 (Cloud) und 169 (Container) aus dem Bildungsplan Informatiker/in EFZ Plattformentwicklung. Jedes Modul wurde mit praktischen Kompetenznachweisen geprüft, die ich im Fachgespräch mit dem Coach erklärt habe.',
      },
      {
        when: '2024 – 2025',
        title: 'BankFIT',
        where: 'CYP',
        text: 'CYP ist das Ausbildungszentrum der Schweizer Bankenbranche. BankFIT vermittelt Lernenden in nicht-kaufmännischen Berufen Grundlagen zu Banking, Corporate Finance und Wertpapierrecht, damit ich das Geschäft verstehe, das meine IT-Arbeit unterstützt.',
      },
    ],
  },
  skills: {
    title: 'Womit ich arbeite',
    groups: [
      { title: 'Arbeitsplatz & Support', icon: 'headset', items: ['2nd-Level-IT-Support', 'Windows 11', 'Microsoft Apps & Services', 'Adobe-Applikationen', 'Software-Evaluation & -Installation'] },
      { title: 'Linux & Cloud', icon: 'cloud', items: ['Red Hat Enterprise Linux', 'AWS (EC2, S3, VPC)', 'Docker & Docker Swarm', 'Podman', 'Cloud-init / Infrastructure as Code'] },
      { title: 'Betrieb', icon: 'activity', items: ['ITIL 4 Service Management', 'System- & Plattform-Management', 'Netzwerktechnik', 'Splunk & Log-Analyse', 'Prometheus & Grafana'] },
      { title: 'Skripting & Code', icon: 'code', items: ['PowerShell', 'Python', 'TypeScript', 'Git, GitHub & GitLab'] },
    ],
  },
  outside: {
    title: 'Neben der Arbeit',
    items: [
      {
        title: 'Leiter im Cevi Oberrieden-Horgen',
        icon: 'campfire',
        since: 'Seit 2009, Leiter seit 2017',
        text: 'Ich leite eine Stufe, bin Leiter in unseren Lagern und helfe bei der Verwaltung von Liegenschaften und Material. Ausserdem organisiere ich unseren Stand an der Chilbi Oberrieden und arbeite im Kursangebot der Cevi Region Zürich mit. Seit März 2024 bin ich im Projektteam des <a href="projekte/conveniat27/">conveniat27</a>, des nationalen Cevi-Lagers.',
      },
      {
        title: 'Feuerwehrmann bei der Feuerwehr Thalwil/Oberrieden',
        icon: 'firetruck',
        since: 'Seit 2023',
        text: 'Ich gehe an die regelmässigen Übungen und rücke aus, wenn der Pager losgeht.',
      },
    ],
    also: 'Sonst wandere ich in den Bergen, spiele Gitarre, höre Rock und Metal und spiele mit Freunden Games mit einer guten Story. Zu Hause probiere ich neue Tools in Containern aus.',
    more: 'Mehr über meine Freizeit',
  },
  timeline: {
    title: 'Zeitleiste',
    intro: 'Was als Nächstes kommt und was bei der Arbeit, in der Schule und in der Freizeit passiert ist.',
    filterLabel: 'Zeitleiste filtern',
    all: 'Alle',
    kinds: { work: 'Arbeit', school: 'Schule', free: 'Freizeit', mil: 'Militär' },
    upcomingLabel: 'Demnächst',
    upcoming: [
      {
        when: 'Später',
        kind: 'school',
        title: 'Weiterbildung',
        where: 'Noch nicht entschieden',
        text: 'Zwei Lehrgänge, die mich interessieren:',
        list: [
          'Dipl. Informatiker/in HF, Cloud-native Engineer an der TBZ, aufbauend auf dem Bootcamp',
          'Dipl. Informatiker/in HF Plattformentwicklung mit Schwerpunkt Cyber Security bei ipso! Bildung',
        ],
      },
      {
        when: 'Feb. – Nov. 2027',
        kind: 'mil',
        title: 'Militärdienst als Rettungssoldat',
        where: 'Wangen an der Aare',
        text: 'Ich absolviere die Rekrutenschule (RS) als Rettungssoldat in Wangen an der Aare, wo alle Rettungstruppen der Armee ausgebildet werden. Die Rettungstruppen unterstützen zivile Behörden bei Katastrophenhilfe und Rettungseinsätzen. Als <em>Durchdiener</em> leiste ich meinen ganzen Dienst am Stück, voraussichtlich bis November 2027, statt jedes Jahr in den WK einzurücken.',
      },
    ],
    pastLabel: 'Bisher',
    past: [
      { when: 'Nov. 2026', kind: 'free', text: 'Erster eigener Code-Beitrag zur Website des conveniat27.' },
      { when: 'Aug. 2026', kind: 'work', text: 'Vom Lernenden zum System Engineer bei Julius Bär.' },
      { when: 'Juli 2026', kind: 'school', text: 'Lehrabschluss als ICT-Fachmann EFZ mit 5.3 und Auszeichnung für den Abschluss <em>im Rang</em>.' },
      { when: 'Juli 2026', kind: 'school', text: 'Cloud-native Bootcamp der TBZ abgeschlossen, mit Zertifikaten für die Module 346 und 169.' },
      { when: 'März 2024', kind: 'free', text: 'Einstieg ins Projektteam des conveniat27, des nationalen Cevi-Lagers, verantwortlich für die Stabsstelle Admin.' },
      { when: '2023', kind: 'free', text: 'Eintritt in die Feuerwehr Thalwil/Oberrieden.' },
      { when: 'Aug. 2023', kind: 'work', text: 'Lehre als ICT-Fachmann EFZ bei Julius Bär begonnen.' },
    ],
  },
  contact: {
    title: 'Kontakt aufnehmen',
    lead: 'Am besten erreicht man mich per E-Mail.',
    email: 'An josia.gisiger@ik.me schreiben',
    linkedin: 'Nachricht auf LinkedIn senden',
  },
  footer: { source: 'Quellcode', builtWith: 'Gebaut mit Astro', imprint: 'Impressum' },
  projectPage: {
    back: 'Alle Projekte',
    next: 'Nächstes Projekt',
    status: 'Status',
    kinds: { school: 'Schulprojekt', free: 'Freizeitprojekt' },
  },
  legalPage: { back: 'Startseite' },
  freeTime: {
    title: 'Freizeit',
    description: 'Josia Gisiger neben der Arbeit: Leiter im Cevi Oberrieden-Horgen, in der Feuerwehr Thalwil/Oberrieden, dazu Wandern, Gitarre, Games und Linux zu Hause.',
    subtitle: 'Der Cevi, die Feuerwehr und was ich sonst mache, wenn ich nicht arbeite.',
    back: 'Startseite',
    items: [
      {
        title: 'Cevi Oberrieden-Horgen',
        icon: 'campfire',
        meta: 'Seit 2009, Leiter seit 2017',
        body: [
          'Ich bin 2009 als Kind in den Cevi gekommen und seit 2017 Leiter. Heute leite ich eine Stufe, bin Leiter in unseren Lagern und helfe bei der Verwaltung von Liegenschaften und Material. Ausserdem organisiere ich unseren Stand an der Chilbi Oberrieden und arbeite im Kursangebot der Cevi Region Zürich mit. Im Cevi heisse ich Chnobli.',
          'Ich habe die J+S-Leiteranerkennung Lagersport/Trekking. Ich bleibe dabei, weil ich gern draussen bin und die Leute mag. Und ich möchte, dass die Kinder heute bekommen, was ich als Teilnehmer bekommen habe.',
          'Seit März 2024 bin ich zudem im Projektteam des conveniat27, des nationalen Cevi-Lagers im Sommer 2027. Mehr dazu auf der <a href="../projekte/conveniat27/">Projektseite zum conveniat27</a>.',
        ],
        link: { href: 'https://cevioho.ch/', label: 'Zu cevioho.ch' },
      },
      {
        title: 'Feuerwehr Thalwil/Oberrieden',
        icon: 'firetruck',
        meta: 'Seit 2023',
        body: ['Ich bin Mitglied der Feuerwehr von Thalwil und Oberrieden. Ich gehe an die regelmässigen Übungen und rücke aus, wenn der Pager losgeht.'],
        link: { href: 'https://www.talo.ch/', label: 'Zu talo.ch' },
      },
      {
        title: 'Wandern',
        icon: 'mountain',
        meta: 'Tageswanderungen und Trekking',
        body: ['An freien Tagen gehe ich in die Berge auf eine Tageswanderung. Mit dem Cevi bin ich auf Trekkings unterwegs.'],
      },
      {
        title: 'Gitarre und Musik',
        icon: 'music',
        meta: 'Gitarre seit der Kindheit',
        body: ['Ich spiele seit meiner Kindheit Gitarre, für mich allein und am Lagerfeuer im Cevi. Ich höre vor allem Rock und Metal und gehe an Konzerte, wenn ich kann.'],
      },
      {
        title: 'Games',
        icon: 'device-gamepad-2',
        meta: 'Story-Games und RPGs',
        body: ['Ich mag Games mit einer guten Geschichte, vor allem RPGs, und spiele sie meistens mit Freunden.'],
      },
      {
        title: 'Technik zu Hause',
        icon: 'terminal-2',
        meta: 'Linux und Container',
        body: ['Mein Rechner zu Hause läuft mit <a href="../#setup">Linux</a>, und neue Tools probiere ich in Containern aus. Dazu passen zwei Projekte auf dieser Website: mein <a href="../projekte/immich/">Immich-Fotoserver</a> und <a href="../#dotfiles">meine eigenen Dotfiles</a>.'],
      },
    ],
  },
  notFound: {
    title: 'Seite nicht gefunden',
    text: 'Diese Seite gibt es nicht, oder sie ist umgezogen.',
    home: 'Zur Startseite',
  },
} satisfies SiteContent;

export default de;
