/* =====================================================================
   SITE CONTENT — edit this file to update the website.
   ---------------------------------------------------------------------
   How to update (on github.com):
   1. Open this file (data.js) in your repository and click the pencil icon.
   2. Change text inside the quotes "...". Keep the commas and brackets.
   3. To ADD an item (a news line, a paper, a talk), copy an existing block
      { ... }, paste it above the first one in that list, and change the text.
   4. Click "Commit changes". The live site updates in 1–2 minutes.
   Tip: newest items go FIRST in every list.
   ===================================================================== */

window.SITE = {

  profile: {
    name: "Md. Nayeem Hasan Pramanik",
    title: "PhD Researcher in Agricultural Economics",
    role: "Research Assistant, SPIA-funded MIXTAPE Project",
    badges: ["PhD Researcher", "Applied Economist"],
    affiliation: "Department of Agricultural Economics, Bangladesh Agricultural University",
    location: "Bangladesh Agricultural University, Mymensingh, Bangladesh",
    email: "nayeem.econ@gmail.com",
    /* footer copyright line: "© year Nayeem Hasan. All rights reserved." with the name linked */
    /* contact form: messages are delivered to this email through FormSubmit (free, no account).
       The first message triggers an activation email from FormSubmit — click "Activate" once. */
    formEndpoint: "https://formsubmit.co/ajax/nayeem.econ@gmail.com",
    copyrightName: "Nayeem Hasan",
    copyrightLink: "https://www.facebook.com/f.nhrahat",
    photo: "assets/img/md-nayeem-hasan-pramanik.jpg",
    /* CV: kept in Google Drive with sharing set to Restricted. Visitors click "Request CV",
       Drive asks them to request access, and you approve the people you choose.
       To update the CV, upload the new PDF in Drive with "Manage versions", so this link stays the same.
       Write cvLocked: false (and a file path in cv) for a plain download button instead. */
    cv: "https://drive.google.com/file/d/1vmJ7CYNEdnPM3n_jxqTKcrRORlOghMDL/view?usp=sharing",
    cvLocked: true,
    /* ORCID sync: new papers and peer reviews on your ORCID record appear on the site by themselves.
       The ORCID iD is read from the ORCID link below. Write orcidSync: false to switch it off. */
    orcidSync: true,
    bio: [
      "I am an applied economist working on aquaculture technology adoption, household welfare and the environment in Bangladesh. I am a PhD Fellow in the Department of Agricultural Economics at Bangladesh Agricultural University (BAU) and a Research Assistant on the <b>MIXTAPE</b> (Monitoring Impacts for Technology Adoption and Program Engagement in Bangladesh) project, funded by CGIAR's <b>SPIA</b> (Standing Panel on Impact Assessment) and jointly led by Cornell University and BAU. The project studies how farmers adopt CGIAR innovations in rice and aquaculture, and my work on it draws on Bangladesh Integrated Household Survey (BIHS) panel data.",
      "My expertise lies in applied time-series and panel-data econometrics, combined with primary household surveys and field-based project work. I completed my BSS (Honours) and MSS in Economics at Pabna University of Science and Technology, securing first position in both. Beyond research, I enjoy writing for my economics blog, travelling and exploring the world."
    ]
  },

  /* PROFILE LINKS — shown on the left card and in the footer.
     A button appears only when url is filled in. footer: false keeps it off the footer. */
  links: [
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=mv0qyiMAAAAJ&hl=en" },
    { label: "ResearchGate",   url: "https://www.researchgate.net/profile/Md-Nayeem-Hasan-Pramanik" },
    { label: "ORCID",          url: "https://orcid.org/0000-0001-8731-4042" },
    { label: "Scopus",         url: "https://www.scopus.com/authid/detail.uri?authorId=57989605000" },
    { label: "Web of Science", url: "https://www.webofscience.com/wos/author/record/QTU-4509-2026" },
    { label: "LinkedIn",       url: "https://www.linkedin.com/in/nhrahat/" },
    { label: "GitHub",         url: "https://github.com/nayeem-econ", footer: false }
  ],

  interests: [
    "Agricultural Economics",
    "Technology adoption and impact evaluation",
    "Time series and panel-data econometrics",
    "Environmental economics",
    "Health Economics",
    "Macroeconomics"
  ],

  /* NEWS — add the newest line at the top */
  news: [
    { date: "Dec 2026", text: "Recognised by <em>PLOS One</em> as an active reviewer, with 2 papers reviewed for the journal since July 2026." },
    { date: "Nov 2026", text: "Paper on maize income and rural poverty published in <em>Discover Sustainability</em>." },
    { date: "Oct 2026", text: "Presented my PhD research proposal at the first PhD seminar, Department of Agricultural Economics, Bangladesh Agricultural University." },
    { date: "Sep 2026", text: "Enumerator training began for the MIXTAPE national household survey, conducted with the DATA survey team." },
    { date: "Sep 2026", text: "Paper on financial vulnerability, diet and student mental health published in <em>Scientific Reports</em>." },
    { date: "Jun 2026", text: "Paper on the hidden healthcare costs of brickfields published in the <em>Journal of Humanities and Social Science, PUST</em>." },
    { date: "Sep 2025", text: "Joined the SPIA-funded MIXTAPE project (Cornell University and Bangladesh Agricultural University) as a Research Assistant." },
    { date: "Jul 2025", text: "MSS in Economics result published: first position, CGPA 3.96 out of 4.00." },
    { date: "Jun 2025", text: "Presented two papers at the 1st National Conference “Towards a Sustainable Future”, Pabna University of Science and Technology." },
    { date: "May 2025", text: "Paper on environmental degradation and living standards published in <em>PLOS Climate</em>." }
  ],

  education: [
    {
      degree: "PhD in Agricultural Economics (ongoing)",
      institution: "Bangladesh Agricultural University, Mymensingh",
      period: "In progress",
      details: "Dissertation: Innovation–Wellbeing Nexus: Adoption Dynamics, Productivity, Efficiency and Household Welfare in the Aquaculture Sector of Bangladesh. Supervisor: Prof. Dr. A. H. M. Saiful Islam."
    },
    {
      degree: "Master of Social Science (MSS) in Economics, Thesis Group",
      institution: "Pabna University of Science and Technology",
      period: "2022 – 2023",
      grade: "CGPA 3.96 / 4.00 · First position",
      details: "Thesis: Economic Analysis of Brickfields Activities on Agricultural Production and Public Health: A Cross-Sectional Study of Pabna District in Bangladesh. Supervisor: Redwan Ahmed, Associate Professor."
    },
    {
      degree: "Bachelor of Social Science (BSS) Honours in Economics",
      institution: "Pabna University of Science and Technology",
      period: "2018 – 2021",
      grade: "CGPA 3.84 / 4.00 · First position",
      details: "Final-year project: Exploring the Nexus between Environmental Degradation and Living Standard in Bangladesh: Evidence from ARDL and ECM Technique. Supervisor: Md. Nehal Hasnain, Assistant Professor."
    },
    {
      degree: "Higher Secondary Certificate (Science)",
      institution: "Rangpur Government College",
      period: "2016",
      grade: "GPA 4.92 / 5.00"
    },
    {
      degree: "Secondary School Certificate (Science)",
      institution: "Katgara High School",
      period: "2014",
      grade: "GPA 5.00 / 5.00"
    }
  ],

  experience: [
    {
      role: "Research Assistant",
      tag: "Current appointment",
      org: "MIXTAPE project (Monitoring Impacts for Technology Adoption and Program Engagement in Bangladesh)",
      period: "Sep 2025 – present",
      link: { label: "MIXTAPE project", url: "https://www.elm-lab.org/mixtape" },
      details: "SPIA-funded project jointly led by Cornell University and Bangladesh Agricultural University, examining the adoption dynamics of CGIAR innovations in rice and aquaculture. In this role, I contribute to project activities while using the project's panel data for my PhD research and preparing research articles for high-impact, peer-reviewed journals."
    },
    {
      role: "Research Associate",
      tag: "Research project",
      org: "Assessing Farmers' Climate Change Vulnerability and Adaptation Strategy in Bangladesh — Department of Economics, PUST",
      period: "FY 2024–25",
      details: "Funded by the Call for Research and Evaluation Committee, Pabna University of Science and Technology (UGC). Reviewed literature, prepared the interview schedule, and took part in data collection, data processing, analysis and report writing."
    },
    {
      role: "Research Associate",
      tag: "Research project",
      org: "Analyzing Economic and Environmental Efficiency of Onion Production in Pabna District, Bangladesh: A Data Envelopment Analysis Approach — Department of Economics, PUST",
      period: "FY 2023–24",
      details: "Funded by the Call for Research and Evaluation Committee, Pabna University of Science and Technology (UGC). Same responsibilities across the project cycle, from questionnaire design to reporting."
    },
    {
      role: "MSS Thesis",
      tag: "Master's thesis",
      org: "Economic Analysis of Brickfields Activities on Agricultural Production and Public Health: A Cross-Sectional Study of Pabna District in Bangladesh",
      period: "2022 – 2023 · Department of Economics, PUST",
      details: "Studied how brickfield activities affect nearby farms and households in Pabna District, combining household survey data on crop production, healthcare spending and socio-economic wellbeing. The work led to a conference paper on the value of farm losses (2025) and a journal article on the hidden healthcare costs of brickfields (2026).",
      supervisor: "Redwan Ahmed, Associate Professor, Department of Economics, Pabna University of Science and Technology"
    },
    {
      role: "BSS Project",
      tag: "Undergraduate project",
      org: "Exploring the Nexus between Environmental Degradation and Living Standard in Bangladesh: Evidence from ARDL and ECM Technique",
      period: "2018 – 2021 · Department of Economics, PUST",
      details: "Time-series analysis of Bangladesh for 1990–2021 using ARDL bounds testing and an error-correction model to examine how energy consumption and living standards relate to CO₂ emissions. The project was published in PLOS Climate (2025).",
      supervisor: "Md. Nehal Hasnain, Assistant Professor, Department of Economics, Pabna University of Science and Technology"
    }
  ],

  /* PUBLICATIONS — newest first.
     status: "Published" or "In press" or "Under review"
     Your own name is made bold automatically if written exactly "Pramanik, M. N. H." */
  publications: [
    {
      year: "2026",
      status: "Published",
      authors: "Ahmed, R., Tithi, R. H., Pramanik, M. N. H., Rana, M. S., & Fariha, J.",
      title: "Contribution of maize production to household income and poverty measures among smallholder farmers in Pabna Sadar Upazila, Bangladesh",
      journal: "Discover Sustainability",
      date: "17 Nov",
      details: "Published online 17 November 2026",
      badge: "Scopus Q1",
      doi: "10.1007/s43621-026-05237-8",
      pdf: "",
      summary: "Using records from 300 maize-farming households, net maize income makes up about a fifth of household income. Counting it lowers the poverty headcount from 62.0% to 46.7%, and the poverty gap and severity indices fall as well."
    },
    {
      year: "2026",
      status: "Published",
      authors: "Pramanik, M. N. H., Aktar, M. S., & Ahmed, R.",
      title: "Financial vulnerability and dietary diversity are associated with mental health and academic performance among Bangladeshi university students",
      journal: "Scientific Reports",
      date: "15 Sep",
      details: "Published online 15 September 2026",
      badge: "Scopus Q1",
      doi: "10.1038/s41598-026-71891-7",
      pdf: "",
      summary: "A survey of 400 undergraduates at four public universities in northern Bangladesh finds 48.8% screening positive for probable major depression. Greater financial vulnerability is linked to more severe depression and lower CGPA, while higher dietary diversity is linked to better outcomes."
    },
    {
      year: "2026",
      status: "Published",
      authors: "Pramanik, M. N. H., & Ahmed, R.",
      title: "The hidden costs of brickfields: Healthcare expenditure and socio-economic dissatisfaction in rural Bangladesh",
      journal: "Journal of Humanities and Social Science, PUST",
      date: "Jun",
      details: "2(2), 1–23. ISSN 2959-1503",
      badge: "",
      doi: "",
      pdf: "assets/papers/Pramanik_Ahmed_2026_Brickfields_JHSS.pdf",
      summary: "Comparing 300 households in Pabna District, families living near brickfields spend about Tk 2,900 more each month on healthcare and have 2.11 times the adjusted odds of reporting socio-economic dissatisfaction."
    },
    {
      year: "2025",
      status: "Published",
      authors: "Pramanik, M. N. H., Al-Amin, M., & Hasnain, M. N.",
      title: "Assessing the impact of household smoking habits on children's education spending: A case study of Pabna District in Bangladesh",
      journal: "Journal of Humanities and Social Science, PUST",
      date: "Jun",
      details: "2(1), 129–148. ISSN 2959-1503",
      badge: "",
      doi: "",
      pdf: "assets/papers/Pramanik_2025_Smoking_Education_Spending_JHSS.pdf",
      summary: "In a survey of 302 households, smoking households spend Tk 422.71 less per month on their children's education than non-smoking households, about 7.3% of income against 8.8%."
    },
    {
      year: "2025",
      status: "Published",
      authors: "Pramanik, M. N. H., & Hasnain, M. N.",
      title: "Exploring the nexus between environmental degradation and living standard in Bangladesh: Evidence from ARDL and ECM technique",
      journal: "PLOS Climate",
      date: "9 May",
      details: "4(5), e0000421",
      badge: "Scopus Q1",
      doi: "10.1371/journal.pclm.0000421",
      pdf: "",
      summary: "ARDL bounds testing and an error-correction model on 1990–2021 data show that energy consumption raises per-capita CO₂ emissions while GDP per capita lowers them in the long run, with about 67% of any disequilibrium corrected each period."
    },
    {
      year: "2022",
      status: "Published",
      authors: "Alam, M., Al-Mamun, M., Pramanik, M. N. H., et al.",
      title: "Paradigm shifting of education system during COVID-19 pandemic: A qualitative study on education components",
      journal: "Heliyon",
      date: "",
      details: "8, e11927",
      badge: "Scopus Q1",
      doi: "10.1016/j.heliyon.2022.e11927",
      pdf: "",
      summary: "A phenomenological study based on in-depth and key-informant interviews documents how the pandemic changed curricula, syllabi, assessment and teaching methods in Bangladesh as education moved online."
    }
  ],

  /* UNDER REVIEW / ONGOING — add your submitted or ongoing manuscripts here.
     status: "Under review", "Revise & resubmit", "Submitted" or "Ongoing". Example:
     { title: "Paper title", authors: "Pramanik, M. N. H., & Islam, A. H. M. S.", journal: "Journal name", status: "Under review", year: "2026" },
  */
  manuscripts: [
  ],

  /* PRIVATE MANUSCRIPT LIST — a Google Doc kept on "Restricted" sharing (shown in the
     "Under review & ongoing" tab). Visitors press "Request access"; approve them in Google Docs
     as Viewer. Write url: "" to hide the card.
     countsUrl: the web address of the doc's Apps Script (tools/google-doc-pipeline-sync.gs).
     With it, the numbers and date below update by themselves from the doc; the ones written
     here are only shown if the doc cannot be reached. */
  manuscriptDoc: {
    url: "https://docs.google.com/document/d/1WtdeBzV74h7vq5ScZkJAHriPFkRcQLBdnjHaGVOGME0/edit?usp=sharing",
    countsUrl: "https://script.google.com/macros/s/AKfycbyAuA11FWqGAMxk9xcvHBnlFukouOATRtAqdymskyz2ZmMHPbpRJbRfqOHiO-ohL4iV/exec",
    updated: "12 Dec 2026",
    counts: [
      { key: "underReview", n: 5,  label: "Under review",    note: "Submitted to journals" },
      { key: "ready",       n: 6,  label: "Ready to submit", note: "Manuscripts complete" },
      { key: "coauthored",  n: 6,  label: "Co-authored",     note: "In progress" },
      { key: "phd",         n: 10, label: "PhD papers",      note: "First-author target" }
    ]
  },

  /* PEER REVIEW — reviews on your ORCID record are added and counted automatically.
     A line here is the fallback if ORCID cannot be reached; issn links it to the ORCID entry.
     since: first review month. letter: the journal's confirmation letter as an image (shows "View letter"),
     letterPdf: the same letter as a PDF (shows "PDF"). */
  peerReview: [
    { journal: "PLOS One", publisher: "Public Library of Science (PLOS)", issn: "1932-6203", years: "2026", reviews: 2, since: "July 2026",
      letter: "assets/img/certificates/plos-one-reviewer-2026.jpg", letterPdf: "assets/docs/PLOS_One_Reviewer_Letter_2026.pdf" }
  ],

  conferences: [
    {
      title: "Valuing the Harm Brickfields Cause to Agricultural Production: Evidence from Pabna District, Bangladesh",
      cert: "assets/img/certificates/conference-brickfields-2025.jpg",
      event: "1st National Conference “Towards a Sustainable Future: Economic Stability, Political Reforms and Socio-cultural Transformations in Bangladesh”, Faculty of Humanities and Social Science, Pabna University of Science and Technology",
      date: "28 June 2025"
    },
    {
      title: "Analyzing Environmental Efficiency of Onion Production in Pabna District of Bangladesh: A Data Envelopment Analysis Approach",
      cert: "assets/img/certificates/conference-onion-dea-2025.jpg",
      event: "1st National Conference “Towards a Sustainable Future: Economic Stability, Political Reforms and Socio-cultural Transformations in Bangladesh”, Faculty of Humanities and Social Science, Pabna University of Science and Technology",
      date: "28 June 2025"
    }
  ],

  /* FIELDWORK — add photos later as: photos: ["assets/img/field/pabna-1.jpg", "..."] */
  fieldwork: [
    {
      title: "Riverbank erosion and farm losses survey",
      place: "Padma and Jamuna riverbanks, Pabna",
      details: "Led the field data collection for an MPhil research project on riverbank erosion along the Padma and Jamuna rivers in Pabna, surveying 300 rice and banana farming households on erosion-related production losses and farmers' risk behaviour and perceptions (August 2025).",
      photos: [],
      gallery: false
    }
  ],

  awards: [
    { title: "First position, MSS in Economics", org: "Pabna University of Science and Technology", year: "2025" },
    { title: "First position, BSS (Honours) in Economics", org: "Pabna University of Science and Technology", year: "2023" },
    { title: "Mushtaq Rahman Scholarship (2022 and 2023)", org: "Department of Economics, PUST — for academic merit, leadership and extracurricular involvement", year: "2022–23" },
    { title: "University Merit Scholarship, every year of the BSS programme", org: "Scholarship Section, Pabna University of Science and Technology (session 2017–18)", year: "" }
  ],

  /* TRAINING — cert: path to the certificate image (shows a "View certificate" button) */
  training: [
    { date: "20 – 30 Jun 2026", title: "Quantitative and Qualitative Data Analysis in MS Excel and Stata", org: "Bureau of Socioeconomic Research and Training (BSERT), Bangladesh Agricultural University", type: "Training", text: "Training on quantitative and qualitative data analysis using MS Excel and Stata.", cert: "assets/img/certificates/bsert-excel-stata-2026.jpg" },
    { date: "Nov 2024 – Jan 2025", title: "Microsoft Word & Excel (60 hours)", org: "Department of CSE, PUST · EDGE Project, Bangladesh Computer Council", type: "Training", text: "60-hour training conducted by the CSE Department, PUST, under the Enhancing Digital Government and Economy (EDGE) project, ICT Division.", cert: "assets/img/certificates/edge-word-excel-2025.jpg" },
    { date: "Jul – Dec 2023", title: "Diploma in Software Application Course", org: "Postal Academy, Rajshahi", type: "Diploma", text: "Six-month diploma course, July–December 2023.", cert: "assets/img/certificates/postal-academy-diploma-2023.jpg" },
    { date: "Apr 2022", title: "R Essentials (R programming)", org: "Statistical Research Consultants Bangladesh (SRCBD)", type: "Training", text: "12-hour training on R programming (2, 8 and 9 April 2022).", cert: "assets/img/certificates/srcbd-r-essentials-2022.jpg" },
    { date: "May 2021", title: "Enjoy Publishing Your Research with Ease", org: "Statistical Research Consultants Bangladesh (SRCBD)", type: "Workshop", text: "Day-long workshop on preparing and publishing research articles.", cert: "assets/img/certificates/srcbd-publishing-workshop-2021.jpg" },
    { date: "Apr – Jun 2021", title: "SPSS & Data Analysis", org: "Dhaka University Research Society (DURS)", type: "Training", text: "Training on SPSS and data analysis, 20 April – 11 June 2021.", cert: "assets/img/certificates/durs-spss-2021.jpg" },
    { date: "Feb – Apr 2021", title: "Research Course: Basic to Advance", org: "Research Help Bangladesh", type: "Course", text: "30 lectures with research software: Zotero, Mendeley, SPSS, NVivo, KoBoToolbox and LaTeX.", cert: "assets/img/certificates/research-help-course-2021.jpg" },
    { date: "Sep 2019", title: "Writing, Presenting, and Publishing Academic Papers", org: "South Asian Network on Economic Modeling (SANEM) · The World Bank", type: "Workshop", text: "Workshop on writing, presenting and publishing academic papers, held at SANEM, Dhaka.", cert: "assets/img/certificates/sanem-workshop-2019.jpg" }
  ],

  /* STATS — the numbers in the counter strip.
     auto: the number is counted from this file, so it stays correct when you add items:
       "articles" = published papers, "q1" = papers whose badge says Q1,
       "talks" = conference presentations, "projects" = experience entries without a supervisor.
     To type a number yourself instead, remove auto and write value: 7 */
  stats: [
    { auto: "articles", label: "Journal articles" },
    { auto: "q1",       label: "Scopus Q1 papers" },
    { auto: "talks",    label: "Conference talks" },
    { auto: "projects", label: "Research projects" }
  ],

  /* EXPERTISE — card icon can be: "chart", "field", "code" or "book".
     Each group has an icon, a short label and a list of tags. Group icons: layers, wave, sigma, scale,
     clipboard, tablet, shield, bars, table, pen, quote. A plain sentence (in quotes) also works as an item. */
  expertise: [
    {
      icon: "chart", title: "Econometrics and impact analysis", sub: "Cross-section, time-series and panel data",
      items: [
        { icon: "layers", label: "Panel and causal methods", tags: ["Panel-data models", "Technology adoption", "Household welfare"] },
        { icon: "wave", label: "Time series", tags: ["ARDL bounds testing", "Error-correction models", "Granger causality"] },
        { icon: "sigma", label: "Microeconometrics", tags: ["Logit and probit", "Ordered probit", "OLS with robust SEs"] },
        { icon: "scale", label: "Welfare and efficiency", tags: ["FGT poverty indices", "Bootstrap inference", "Data envelopment analysis"] }
      ]
    },
    {
      icon: "field", title: "Survey design and fieldwork", sub: "Primary household data in rural Bangladesh",
      items: [
        { icon: "clipboard", label: "Instruments", tags: ["Questionnaire design", "Interview schedules", "Farm households"] },
        { icon: "tablet", label: "Digital collection", tags: ["KoboToolbox", "SurveyCTO", "Field-team supervision"] },
        { icon: "shield", label: "Data quality", tags: ["Cleaning", "Coding", "Processing for analysis"] }
      ]
    },
    {
      icon: "code", title: "Software", sub: "Statistical and research tools",
      items: [
        { icon: "bars", label: "Statistics and econometrics", tags: ["Stata", "R", "EViews", "SPSS"] },
        { icon: "table", label: "Spreadsheets and office", tags: ["Excel", "MS Word"] },
        { icon: "pen", label: "Writing and references", tags: ["LaTeX", "Zotero", "Mendeley"] },
        { icon: "quote", label: "Qualitative analysis", tags: ["NVivo (trained)"] }
      ]
    }
  ],

  /* GALLERY — add photos here after uploading them to assets/img/gallery/
     category: "Fieldwork", "Conference", "Award" or anything you like */
  gallery: [
    /* Newest first. Upload the photo to assets/img/gallery/ first, then add a line at the top. Example:
    { src: "assets/img/gallery/new-photo.jpg", title: "Short title", caption: "One-line description (date)", category: "Fieldwork", place: "Place" }, */
    { src: "assets/img/gallery/melandaha-jamalpur-field-visit-2026.jpg", title: "Field visit in Melandaha, Jamalpur", caption: "MIXTAPE team field visit in Melandaha Upazila, Jamalpur with Yeyoung Lee, Postdoctoral Researcher, Cornell University (16 November 2026)", category: "Fieldwork", place: "Melandaha, Jamalpur" },
    { src: "assets/img/gallery/nikli-kishoreganj-field-survey-2026.jpg", title: "Field survey in Nikli, Kishoreganj", caption: "MIXTAPE team field survey in Nikli, Kishoreganj (haor region) with Yeyoung Lee, Postdoctoral Researcher, Cornell University (12 November 2026)", category: "Fieldwork", place: "Nikli, Kishoreganj" },
    { src: "assets/img/gallery/mymensingh-field-visit-yeyoung-lee-2026.jpg", title: "Field visit with Yeyoung Lee", caption: "MIXTAPE team field visit in Mymensingh with Yeyoung Lee, Postdoctoral Researcher, Cornell University (11 November 2026)", category: "Fieldwork", place: "Mymensingh" },
    { src: "assets/img/gallery/manikganj-pretest-2026.jpg", title: "Field pre-test of the household survey", caption: "Taking part in the field pre-test of the household survey questionnaire, interviewing a farmer in Manikganj (19 October 2026)", category: "Fieldwork", place: "Manikganj" },
    { src: "assets/img/gallery/phd-first-seminar-2026.jpg", title: "PhD first seminar (proposal defence)", caption: "Presenting my PhD proposal, Innovation–Wellbeing Nexus: Adoption Dynamics, Productivity, Efficiency and Household Welfare in the Aquaculture Sector of Bangladesh, at the first PhD seminar, Department of Agricultural Economics, Bangladesh Agricultural University (6 October 2026)", category: "PhD Seminar", place: "BAU, Mymensingh" },
    { src: "assets/img/gallery/phd-first-seminar-2026-committee.jpg", title: "With my PhD supervisory committee", caption: "With members of my PhD supervisory committee after the first PhD seminar, Faculty of Agricultural Economics and Rural Sociology, Bangladesh Agricultural University (6 October 2026)", category: "PhD Seminar", place: "BAU, Mymensingh" },
    { src: "assets/img/gallery/phd-first-seminar-2026-audience.jpg", title: "Seminar audience", caption: "Faculty members and students attending my first PhD seminar, Faculty of Agricultural Economics and Rural Sociology, Bangladesh Agricultural University (6 October 2026)", category: "PhD Seminar", place: "BAU, Mymensingh" },
    { src: "assets/img/gallery/mixtape-enumerator-training-2026-group.jpg", title: "Enumerator training for the MIXTAPE national survey", caption: "With the DATA survey team and enumerators on the first day of enumerator training for the MIXTAPE national household survey (21 September 2026)", category: "MIXTAPE Project", place: "Bangladesh" },
    { src: "assets/img/gallery/mixtape-enumerator-training-2026-session.jpg", title: "Training session for survey enumerators", caption: "A training session for enumerators of the MIXTAPE national household survey, conducted with the DATA survey team; the training runs for about one to one and a half months (September 2026)", category: "MIXTAPE Project", place: "Bangladesh" },
    { src: "assets/img/gallery/mixtape-enumerator-training-2026-hall.jpg", title: "Enumerators at the survey training", caption: "Enumerators attending the first day of training for the MIXTAPE national household survey, observed by MIXTAPE project members (21 September 2026)", category: "MIXTAPE Project", place: "Bangladesh" },
    { src: "assets/img/gallery/bsert-certificate-2026.jpg", title: "Receiving the BSERT training certificate", caption: "Receiving the certificate for the training on Quantitative and Qualitative Data Analysis in MS Excel and STATA, Bureau of Socioeconomic Research and Training (BSERT), Faculty of Agricultural Economics and Rural Sociology, Bangladesh Agricultural University (June 2026)", category: "Certificates & Awards", place: "BAU, Mymensingh" },
    { src: "assets/img/gallery/reliance-aqua-farms-2026.jpg", title: "Fish breeding complex visit with Kurt Waldman", caption: "MIXTAPE team field visit with Kurt Waldman (Cornell University) to Reliance Aqua Farms, a fish breeding complex supported by BFRI, Trishal, Mymensingh (June 2026)", category: "Fieldwork", place: "Trishal, Mymensingh" },
    { src: "assets/img/gallery/hatchery-visit-2026.jpg", title: "Hatchery visit with Kurt Waldman", caption: "MIXTAPE team field visit to fish hatcheries with Kurt Waldman (Cornell University) during his visit to Bangladesh (9 June 2026)", category: "Fieldwork", place: "Mymensingh" },
    { src: "assets/img/gallery/bfri-kuchia-visit-2026.jpg", title: "Visit to BFRI fish breeding research unit", caption: "Visiting the Kuchia (mud eel) breeding and culture research unit, Bangladesh Fisheries Research Institute (BFRI) Freshwater Station, Mymensingh (9 June 2026)", category: "Fieldwork", place: "BFRI, Mymensingh" },
    { src: "assets/img/gallery/barc-trade-training-2026.jpg", title: "Training on Trade Dynamics in Global Agricultural Markets", caption: "Training on Trade Dynamics and Strategic Interventions in Global Agricultural Markets, Agricultural Economics and Rural Sociology Division, Bangladesh Agricultural Research Council (BARC), Dhaka (April 2026)", category: "Training", place: "BARC, Dhaka" },
    { src: "assets/img/gallery/mixtape-field-visit-2026.jpg", title: "MIXTAPE field visit with Andrew Bell", caption: "Field visit with Andrew Bell (Co-PI, MIXTAPE project, Cornell University), the project team and local farmers in Bangladesh (2 April 2026)", category: "Fieldwork", place: "Bangladesh" },
    { src: "assets/img/gallery/mixtape-inception-2025.jpg", title: "MIXTAPE Inception cum Expert Consultation Workshop", caption: "Speaking at the Inception cum Expert Consultation Workshop of the MIXTAPE (Monitoring Impacts for Technology Adoption and Program Engagement) project, Bangladesh Agricultural Research Council (BARC), Dhaka (October 2025)", category: "MIXTAPE Project", place: "BARC, Dhaka" },
    { src: "assets/img/gallery/mixtape-inception-2025-group.jpg", title: "With the MIXTAPE project team", caption: "With the MIXTAPE project team at the Inception cum Expert Consultation Workshop, BARC, Dhaka (October 2025)", category: "MIXTAPE Project", place: "BARC, Dhaka" },
    { src: "assets/img/gallery/pabna-riverbank-erosion-survey-2025.jpg", title: "Riverbank erosion and farm losses survey", caption: "Led the field data collection for an MPhil research project on riverbank erosion along the Padma and Jamuna rivers in Pabna, surveying 300 rice and banana farming households (August 2025)", category: "Fieldwork", place: "Padma and Jamuna riverbanks, Pabna" },
    { src: "assets/img/gallery/pust-conference-2025.jpg", title: "Presenting at the 1st National Conference 2025", caption: "Presenting my research at the 1st National Conference 2025, Faculty of Humanities and Social Science, Pabna University of Science and Technology (28 June 2025)", category: "Conference", place: "PUST, Pabna" },
    { src: "assets/img/gallery/pust-conference-2025-group.jpg", title: "With fellow presenters and session chairs", caption: "With fellow presenters and session chairs at the 1st National Conference 2025, Pabna University of Science and Technology (28 June 2025)", category: "Conference", place: "PUST, Pabna" },
    { src: "assets/img/gallery/pust-farewell-award-2024-receiving.jpg", title: "Award for first position in BSS and MSS", caption: "Receiving an award from the Chairman, Department of Economics, Pabna University of Science and Technology, for securing first position in both the BSS (Honours) and MSS in Economics, at the department's Farewell 2024 ceremony", category: "Certificates & Awards", place: "PUST, Pabna" },
    { src: "assets/img/gallery/pust-farewell-award-2024.jpg", title: "Farewell 2024, Department of Economics, PUST", caption: "With the first-position award and graduate crest at the Farewell 2024 ceremony, Department of Economics, Pabna University of Science and Technology", category: "Certificates & Awards", place: "PUST, Pabna" }
  ],

  /* REFERENCES — emails are shown publicly on the site; list an email only with the person's permission */
  references: [
    { name: "Prof. Dr. A. H. M. Saiful Islam", title: "Professor, Department of Agricultural Economics", org: "Bangladesh Agricultural University, Mymensingh", email: "saifulislam.econ@bau.edu.bd", photo: "assets/img/references/saiful-islam.jpg", relation: "PhD supervisor" },
    { name: "Redwan Ahmed", title: "Associate Professor, Department of Economics", org: "Pabna University of Science and Technology", email: "red1eco@yahoo.com", photo: "assets/img/references/redwan-ahmed.jpg", relation: "MSS thesis supervisor" },
    { name: "Md. Nehal Hasnain", title: "Assistant Professor, Department of Economics", org: "Pabna University of Science and Technology", email: "nehalecon@pust.ac.bd", photo: "assets/img/references/nehal-hasnain.jpg", relation: "BSS project supervisor" }
  ],

  /* EXTRA-CURRICULAR — grouped by organisation */
  leadership: [
    {
      org: "Economics Association, Department of Economics, Pabna University of Science and Technology",
      roles: [
        { period: "Nov 2024 – Jul 2025", role: "Vice President", text: "Organised departmental programmes, meetings and events for the association." },
        { period: "Feb 2022 – Oct 2024", role: "Joint Secretary", text: "Organised departmental programmes, meetings and events, working closely with fellow members." }
      ]
    }
  ],

  /* COLLABORATE — the invitation above the contact form. icon: "people", "chart", "doc" or "compass".
     Delete this whole block to hide it. */
  collaborate: {
    title: "Let’s work together",
    text: "Are you working in economics, agricultural economics or a related social science? If you are looking for a research partner, or need a hand with data analysis, report writing or any other part of your research, please feel free to write to me. I would be glad to hear from you.",
    items: [
      { icon: "people",  label: "Research collaboration", text: "Joint papers, proposals and projects" },
      { icon: "chart",   label: "Data analysis",          text: "Survey, panel and time-series data" },
      { icon: "doc",     label: "Report writing",         text: "Research reports and manuscripts" },
      { icon: "compass", label: "Research support",       text: "Study design, questionnaires and fieldwork" }
    ]
  },

  blog: {
    name: "Econbeats",
    url: "https://econbeats.blogspot.com",
    text: "An economics blog I wrote earlier, with short pieces explaining economic ideas for a general audience."
  }
};
