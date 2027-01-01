/*
  CONTENU DU PORTFOLIO : modifiez ce fichier pour mettre le site à jour (aucune compilation nécessaire).
  -------------------------------------------------------------------------------------------------
  - Un texte en deux langues s'écrit  { en: "...", fr: "..." }.
  - Un bloc marqué  confirm: true  affiche l'étiquette « À confirmer » sur le site.
    Après vérification ou réécriture du texte, supprimez « confirm: true ».
  - LinkedIn : collez votre adresse dans  contact.linkedin.
  - Ajouter un projet : copiez un bloc de « projects », donnez-lui un nouvel « id »,
    et placez ses images dans le dossier img/.
  - status : "ongoing" (en cours) | "completed" (terminé) | "built" (réalisé) | "design" (étude) | "concept"
  - Attention aux guillemets et aux virgules : une erreur ici empêche tout le site de s'afficher.
*/
window.PORTFOLIO = {
  profile: {
    firstName: "Ibrahima",
    lastName: "DIOUF",
    role: { en: "Aspiring Mechatronics Engineer", fr: "Eleve-ingénieur en mécatronique" },
    tagline: { en: "Engineering research enthusiast", fr: "Passionné de recherche en ingénierie" },
    statement: { en: "Engineering beyond boundaries.", fr: "L’ingénierie au-delà des limites." },
    support: {
      en: "Exploring the intersection of mechanical intelligence, robotics and human-centered innovation.",
      fr: "Explorer la rencontre entre intelligence mécanique, robotique et innovation centrée sur l’humain."
    },
    location: "Dakar, Sénégal",
    coordinates: "14.69° N  17.44° W",
    portrait: "portrait.webp",

    about: {
      en: [
        "I am a Senegalese engineering student pursuing mechanical engineering studies and progressively developing my expertise toward mechatronics and aerospace.",
        "My scientific interests include robotics, aerospace technologies, intelligent mechanical systems and human assistance.",
        "I am particularly interested in engineering solutions that combine mechanical design, electronics, control systems and intelligent technologies.",
        "I enjoy understanding complex technical problems, exploring unconventional approaches and transforming ideas into practical engineering concepts."
      ],
      fr: [
        "Élève ingénieur sénégalais, je poursuis des études de génie mécanique et je développe progressivement mes compétences vers la mécatronique et l’aéronautique.",
        "Mes centres d’intérêt scientifiques sont la robotique, les technologies aérospatiales, les systèmes mécaniques intelligents et l’assistance humaine.",
        "Je m’intéresse particulièrement aux solutions qui associent conception mécanique, électronique, automatique et technologies intelligentes.",
        "J’aime comprendre les problèmes techniques complexes, explorer des approches inhabituelles et transformer des idées en concepts d’ingénierie concrets."
      ]
    },
    pillars: [
      {
        title: { en: "Academic background", fr: "Parcours académique" },
        text: {
          en: "Design engineer programme (DIC) in mechanical engineering at the École Supérieure Polytechnique de Dakar, after a University Diploma of Technology (DUT) at the same school.",
          fr: "Cycle ingénieur de conception (DIC) en génie mécanique à l’École Supérieure Polytechnique de Dakar, après un DUT obtenu dans la même école."
        }
      },
      {
        title: { en: "Engineering philosophy", fr: "Philosophie d’ingénieur" },
        text: {
          en: "Understand the problem before choosing the solution, check it by calculation, then make it something that can actually be built and eventually ameliorate it.",
          fr: "Comprendre le problème avant de choisir la solution, la vérifier par le calcul, puis en faire quelque chose que l’on peut réellement fabriquer et éventuellement l'améliorer."
        },
        confirm: true
      },
      {
        title: { en: "Research motivation", fr: "Motivation pour la recherche" },
        text: {
          en: "Being among the best, being useful to people. Using engineering sciens in order to do discoveries that will be a game changer for the population: that's where my study motivation comes from.",
          fr: "Etre parmi les meilleurs, etre utile aux personnes. Utiliser les sciences de l'ingénierie pour faire des découvertes qui vont changer la vie des gens: c'est d'où me vient ma motivation."
        }
      }
    ],

    timeline: [
      { when: "2023–2024", title: { en: "Baccalaureate S1, with honours “Bien”", fr: "Baccalauréat S1, mention Bien" }, detail: { en: "Keur Maman Anthiou, Rufisque", fr: "Keur Maman Anthiou, Rufisque" } },
      { when: "2024–2026", title: { en: "DUT in Mechanical Engineering", fr: "DUT en Génie Mécanique" }, detail: { en: "École Supérieure Polytechnique de Dakar", fr: "École Supérieure Polytechnique de Dakar" } },
      { when: "2026", title: { en: "Winner and best player, “Génie en herbe” competition", fr: "Vainqueur et meilleur joueur du concours « Génie en herbe »" }, detail: { en: "Mechanical Engineering Department, ESP", fr: "Département Génie Mécanique, ESP" } },
      { when: "07–08 / 2026", title: { en: "Internship, electrical department", fr: "Stage au service électrique" }, detail: { en: "SOPASEN, industrial fishing company", fr: "SOPASEN, société de pêche industrielle" } },
      { when: { en: "Now", fr: "Actuellement" }, title: { en: "Design engineer programme (DIC), first year", fr: "Cycle ingénieur de conception (DIC), 1re année" }, detail: { en: "Mechanical engineering, ESP Dakar", fr: "Génie mécanique, ESP Dakar" } }
    ],

    interests: {
      en: ["Robotics", "Aerospace technologies", "Intelligent mechanical systems", "Human-machine interaction"],
      fr: ["Robotique", "Technologies aérospatiales", "Systèmes mécaniques intelligents", "Interaction homme-machine"]
    },
    languages: { en: "French, English, Wolof", fr: "Français, anglais, wolof" }
  },

  contact: {
    email: "boydiouf2005@gmail.com",
    github: "https://github.com/iboudiouf29",
    linkedin: "https://www.linkedin.com/in/ibrahima-diouf-3a6541319",          /* paste your LinkedIn address here */
    formEndpoint: ""       /* optional: a Formspree-type address to receive messages directly */
  },

  cv: {
    fr: { file: "CV_Ibrahima_DIOUF_FR.pdf", image: "cv-fr.webp" },
    en: { file: "CV_Ibrahima_DIOUF_EN.pdf", image: "cv-en.webp" }
  },

  certifications: [
    { name: "MATLAB Onramp", issuer: "MathWorks, 2026", image: "matlab-certificate.webp" },
    { name: "Simulink Onramp", issuer: "MathWorks, 2026", image: "simulink-certificate.jpeg" }
  ],

  skills: [
    {
      title: { en: "Mechanical engineering", fr: "Génie mécanique" },
      items: [
        { name: { en: "Mechanical design", fr: "Conception mécanique" }, projects: ["tensile-bench", "scaffold", "pump-transmission"] },
        { name: { en: "Technical drawing", fr: "Dessin technique" }, projects: ["arbor-press", "tensile-bench"] },
        { name: { en: "Strength of materials", fr: "Résistance des matériaux" }, projects: ["tensile-bench", "al-6061"] },
        { name: { en: "Mechanical systems analysis", fr: "Analyse des systèmes mécaniques" }, projects: ["pump-transmission", "grinder", "solar-pump"] },
        { name: { en: "Fabrication and metalwork", fr: "Fabrication et travail des métaux" }, projects: ["scaffold"] },
        { name: { en: "Hydraulic and pneumatic systems", fr: "Systèmes hydrauliques et pneumatiques" }, projects: ["pump-transmission"] },
        { name: { en: "Metrology (micrometer, caliper)", fr: "Métrologie (micromètre, pied à coulisse)" }, projects: [] }
      ]
    },
    {
      title: { en: "Electronics and embedded systems", fr: "Électronique et systèmes embarqués" },
      items: [
        { name: { en: "Arduino", fr: "Arduino" }, projects: ["smart-arena"] },
        { name: { en: "Sensors and actuators", fr: "Capteurs et actionneurs" }, projects: ["smart-arena"] },
        { name: { en: "Basic electronics and wiring", fr: "Électronique de base et câblage" }, projects: ["niam-niokho"] },
        { name: { en: "Embedded systems fundamentals", fr: "Bases des systèmes embarqués" }, projects: ["smart-arena"] },
        { name: { en: "Industrial electrical diagrams", fr: "Schémas électriques industriels" }, projects: ["niam-niokho"] },
        { name: { en: "Industrial automation", fr: "Automatisme industriel" }, projects: [] }
      ]
    },
    {
      title: { en: "Engineering software", fr: "Logiciels d’ingénierie" },
      items: [
        { name: { en: "MATLAB and Simulink", fr: "MATLAB et Simulink" }, projects: [] , certificate: true },
        { name: { en: "SolidWorks", fr: "SolidWorks" }, projects: ["arbor-press", "tensile-bench", "al-6061"] },
        { name: { en: "CATIA V5", fr: "CATIA V5" }, projects: ["arbor-press"] },
        { name: { en: "RDM7", fr: "RDM7" }, projects: ["tensile-bench"] }
      ]
    },
    {
      title: { en: "Programming", fr: "Programmation" },
      items: [
        { name: { en: "Arduino programming", fr: "Programmation Arduino" }, level: { en: "Beginner", fr: "Débutant" }, projects: ["smart-arena"] },
        { name: { en: "MATLAB scripting", fr: "Scripts MATLAB" }, level: { en: "Intermediate", fr: "Intermédiaire" }, projects: [], certificate: true }
      ]
    }
  ],

  vision: {
    text: {
      en: [
        "I want to contribute to engineering research and technological development, where a better mechanism can change what a person or an industry is able to do.",
        "Real human and industrial challenges are the test: a solution matters when it assists a body, saves energy, survives its environment and can be maintained where it is used."
      ],
      fr: [
        "Je souhaite contribuer à la recherche en ingénierie et au développement technologique, là où un meilleur mécanisme change ce qu’une personne ou une industrie peut faire.",
        "Les défis humains et industriels réels sont l’épreuve : une solution compte quand elle assiste un corps, économise de l’énergie, résiste à son environnement et peut être entretenue là où elle sert."
      ]
    },
    focus: {
      en: ["Intelligent robotics", "Advanced mechatronics", "Aerospace technologies", "Energy-efficient mechanical systems", "Assistive technologies", "Human-centered innovation"],
      fr: ["Robotique intelligente", "Mécatronique avancée", "Technologies aérospatiales", "Systèmes mécaniques économes en énergie", "Technologies d’assistance", "Innovation centrée sur l’humain"]
    }
  },

  projects: [
    {
      id: "smart-arena",
      status: "ongoing",
      title: { en: "Smart Arena", fr: "Smart Arena" },
      summary: {
        en: "Flood early warning, intelligent parking and electrical energy monitoring in one Arduino-based prototype.",
        fr: "Alerte aux inondations, parking intelligent et suivi de l’énergie électrique dans un même prototype Arduino."
      },
      diagram: "smartArena",
      tags: ["Arduino", { en: "Sensors", fr: "Capteurs" }, { en: "Actuators", fr: "Actionneurs" }, { en: "Embedded systems", fr: "Systèmes embarqués" }],
      facts: [],
      sections: {
        overview: {
          en: "A smart-infrastructure prototype, currently in development, designed around three complementary systems: flood monitoring and early warning, intelligent parking management, and electrical energy monitoring. The intended application is infrastructure monitoring and public safety.",
          fr: "Un prototype d’infrastructure intelligente, en cours de développement, organisé autour de trois systèmes complémentaires : surveillance et alerte précoce des inondations, gestion intelligente du stationnement et suivi de l’énergie électrique. L’application visée est la surveillance des infrastructures et la sécurité du public."
        },
        problem: {
          en: "Public venues and urban spaces need to detect flooding early, manage parking capacity and follow their electricity use. These are often handled separately; Smart Arena explores handling them within one prototype.",
          fr: "Les lieux publics et les espaces urbains doivent détecter tôt les inondations, gérer les places de stationnement et suivre leur consommation électrique. Ces besoins sont souvent traités séparément ; Smart Arena explore leur réunion dans un même prototype.",
          confirm: true
        },
        objectives: {
          en: ["Detect rising water and raise an early warning", "Manage parking places intelligently", "Monitor electrical energy", "Present the information through a monitoring interface"],
          fr: ["Détecter la montée de l’eau et donner l’alerte tôt", "Gérer intelligemment les places de parking", "Suivre l’énergie électrique", "Présenter les informations sur une interface de supervision"]
        },
        architecture: {
          en: "Sensors feed an Arduino-based controller, which drives the actuators and reports to a monitoring interface. Each of the three functions forms its own subsystem.",
          fr: "Des capteurs alimentent un contrôleur à base d’Arduino, qui pilote les actionneurs et renvoie les informations à une interface de supervision. Chacune des trois fonctions forme son propre sous-système."
        },
        components: {
          en: ["Arduino", "Sensors", "Actuators", "Monitoring interface", "Embedded software"],
          fr: ["Arduino", "Capteurs", "Actionneurs", "Interface de supervision", "Logiciel embarqué"]
        },
        challenges: {
          en: ["Reliable water-level sensing in wet and dirty conditions", "Avoiding false flood alarms", "Running three functions without one delaying another", "Measuring electrical quantities safely"],
          fr: ["Mesurer le niveau d’eau de façon fiable en milieu humide et sale", "Éviter les fausses alertes d’inondation", "Faire fonctionner trois fonctions sans que l’une retarde l’autre", "Mesurer les grandeurs électriques en sécurité"],
          confirm: true
        },
        contribution: {
          en: "Project in progress. The detail of my own role will be added.",
          fr: "Projet en cours. Le détail de mon rôle sera ajouté.",
          confirm: true
        },
        results: {
          en: "Ongoing. No test results are published yet.",
          fr: "En cours. Aucun résultat d’essai n’est publié pour l’instant."
        },
        future: {
          en: ["Integrate the three subsystems into one demonstrator", "Test each function and document the results"],
          fr: ["Intégrer les trois sous-systèmes dans un seul démonstrateur", "Tester chaque fonction et documenter les résultats"],
          confirm: true
        }
      },
      gallery: []
    },

    {
      id: "pump-transmission",
      status: "ongoing",
      title: { en: "Transmission for a Sauer-Danfoss series 90 pump", fr: "Transmission pour pompe Sauer-Danfoss série 90" },
      summary: {
        en: "Sizing a belt-and-gear speed reduction that drives a 90L0130 hydraulic pump at 2449 rpm and 280 bar.",
        fr: "Dimensionnement d’une transmission courroie et engrenages entraînant une pompe hydraulique 90L0130 à 2449 tr/min et 280 bar."
      },
      context: { en: "Mechanical design project", fr: "Projet de conception mécanique" },
      diagram: "transmission",
      tags: [{ en: "Belt drive", fr: "Transmission par courroie" }, { en: "Gear train", fr: "Train d’engrenages" }, { en: "Torque limiter", fr: "Limiteur de couple" }, { en: "Shafts and bearings", fr: "Arbres et roulements" }],
      facts: [
        { label: { en: "Working pressure", fr: "Pression de service" }, value: "280 bar" },
        { label: { en: "Pump speed", fr: "Vitesse de la pompe" }, value: { en: "2449 rpm", fr: "2449 tr/min" } },
        { label: { en: "Motor power retained", fr: "Puissance moteur retenue" }, value: "202 kW" },
        { label: { en: "Transmission efficiency", fr: "Rendement de transmission" }, value: { en: "0.8", fr: "0,8" } }
      ],
      sections: {
        overview: {
          en: "Design and sizing of a speed-reduction transmission that drives a Sauer-Danfoss 90L0130 hydraulic pump from an asynchronous electric motor, through a belt-and-pulley stage and a gear train.",
          fr: "Conception et dimensionnement d’un réducteur de vitesses qui entraîne une pompe hydraulique Sauer-Danfoss 90L0130 à partir d’un moteur électrique asynchrone, par un étage poulies-courroie et un train d’engrenages."
        },
        problem: {
          en: "The pump must run at 2449 rpm under 280 bar in intermittent service. The transmission has to deliver that duty from a motor on a 50 Hz network, within imposed dimensions.",
          fr: "La pompe doit tourner à 2449 tr/min sous 280 bar en régime intermittent. La transmission doit assurer ce service à partir d’un moteur sur réseau 50 Hz, dans un encombrement imposé."
        },
        objectives: {
          en: ["Select the motor", "Size the belt drive (pulleys 1–2)", "Size the gears (3–4 spur, 5–6 helical)", "Size the torque limiter and elastic coupling", "Size the shafts and bearings", "Produce the assembly drawing"],
          fr: ["Choisir le moteur", "Dimensionner la transmission par courroie (poulies 1–2)", "Dimensionner les engrenages (3–4 droits, 5–6 hélicoïdaux)", "Dimensionner le limiteur de couple et l’accouplement élastique", "Dimensionner les arbres et les roulements", "Réaliser le dessin d’ensemble"]
        },
        architecture: {
          en: "An asynchronous Siemens motor drives belt stage 1–2, then gear train 3-4-5-6 (3/4 spur, 5/6 helical), up to the pump. A torque limiter and an elastic coupling protect and connect the line; wheel 6 is shrink-fitted on the output shaft.",
          fr: "Un moteur asynchrone Siemens entraîne l’étage à courroie 1–2, puis le train 3-4-5-6 (3/4 droit, 5/6 hélicoïdal), jusqu’à la pompe. Un limiteur de couple et un accouplement élastique protègent et relient la chaîne ; la roue 6 est frettée sur l’arbre de sortie."
        },
        components: {
          en: ["Sauer-Danfoss 90L0130 pump", "Siemens asynchronous motor", "Belt and pulleys", "Spur and helical gears", "Torque limiter and elastic coupling", "Shafts, bearings and interference fit"],
          fr: ["Pompe Sauer-Danfoss 90L0130", "Moteur asynchrone Siemens", "Courroie et poulies", "Engrenages droits et hélicoïdaux", "Limiteur de couple et accouplement élastique", "Arbres, roulements et frettage"]
        },
        challenges: {
          en: ["Intermittent duty", "Fitting the drive inside the imposed dimensions", "Including transmission losses in the motor selection"],
          fr: ["Service intermittent", "Loger la transmission dans l’encombrement imposé", "Intégrer les pertes de transmission dans le choix du moteur"]
        },
        contribution: {
          en: "Project in progress. The detail of my own share will be added.",
          fr: "Projet en cours. Le détail de ma part sera ajouté.",
          confirm: true
        },
        results: {
          en: "Ongoing. Motor power retained: 202 kW, with a transmission efficiency of 0.8 that includes the belt stage.",
          fr: "En cours. Puissance moteur retenue : 202 kW, avec un rendement de transmission de 0,8 qui inclut l’étage à courroie."
        },
        future: {
          en: ["Size the belt, gears, torque limiter, coupling, shafts and bearings", "Draw the general assembly"],
          fr: ["Dimensionner la courroie, les engrenages, le limiteur, l’accouplement, les arbres et les roulements", "Dessiner l’ensemble"]
        }
      },
      gallery: []
    },

    {
      "id": "exoskeleton",
      "status": "concept",
      "title": {
        "en": "Bistable wrist and hand assist for pressurised-glove work",
        "fr": "Assistance bistable du poignet et de la main pour le travail en gant pressurisé"
      },
      "summary": {
        "en": "Hold without power, release without resistance: my research proposal for a compact cable-driven assist device.",
        "fr": "Tenir sans énergie, relâcher sans résistance : ma proposition de recherche pour un dispositif d’assistance compact à câbles."
      },
      "context": {
        "en": "Master’s research proposal (30 months)",
        "fr": "Proposition de recherche de master (30 mois)"
      },
      "cover": "bistable-hand.svg",
      "coverFit": "contain",
      "tags": [
        {
          "en": "Bistable mechanism",
          "fr": "Mécanisme bistable"
        },
        {
          "en": "Cable transmission",
          "fr": "Transmission par câbles"
        },
        {
          "en": "Electromyography",
          "fr": "Électromyographie"
        },
        {
          "en": "Space applications",
          "fr": "Applications spatiales"
        }
      ],
      "facts": [
        {
          "label": {
            "en": "Mass target on the forearm",
            "fr": "Masse visée sur l’avant-bras"
          },
          "value": {
            "en": "< 0.6 kg",
            "fr": "< 0,6 kg"
          }
        },
        {
          "label": {
            "en": "Grip assistance target",
            "fr": "Assistance de préhension visée"
          },
          "value": "≈ 30 N"
        },
        {
          "label": {
            "en": "Planned duration",
            "fr": "Durée prévue"
          },
          "value": {
            "en": "30 months",
            "fr": "30 mois"
          }
        }
      ],
      "sections": {
        "overview": {
          "en": "A research proposal for a compact cable-driven device that assists gripping in pressurised gloves. A motor closes the hand, a bistable mechanical lock holds the grip without electricity, the cables go slack on release, and a light wrist support keeps an efficient gripping posture. No prototype has been built yet.",
          "fr": "Une proposition de recherche pour un dispositif compact à câbles qui assiste la préhension dans un gant pressurisé. Un moteur ferme la main, un verrou mécanique bistable maintient la prise sans électricité, les câbles se détendent au relâchement et un léger support de poignet conserve une posture efficace. Aucun prototype n’est encore construit."
        },
        "problem": {
          "en": "Astronauts must squeeze against the stiffness of a pressurised glove for every grip, which tires the hand and forearm. A powered NASA prototype reduced closing effort in several subjects, but many then needed more effort to open their fingers.",
          "fr": "Les astronautes doivent vaincre la raideur du gant pressurisé à chaque prise, ce qui fatigue la main et l’avant-bras. Un prototype motorisé de la NASA a réduit l’effort de fermeture chez plusieurs sujets, mais beaucoup ont ensuite dû forcer davantage pour ouvrir les doigts."
        },
        "objectives": {
          "en": [
            "Define the requirements",
            "Model the glove resistance and the lock",
            "Design and build one device",
            "Develop its controller",
            "Validate it on the bench and with volunteers"
          ],
          "fr": [
            "Définir le cahier des charges",
            "Modéliser la résistance du gant et le verrou",
            "Concevoir et fabriquer un dispositif",
            "Développer sa commande",
            "Le valider au banc et avec des volontaires"
          ]
        },
        "architecture": {
          "en": "Cables routed along the back of the index, middle and ring fingers are pulled by one miniature motor in a forearm module. A bistable over-centre lock captures the tension and a small actuator trips it. A state machine runs four states: free, assisting, locked and released.",
          "fr": "Des câbles passant sur le dos de l’index, du majeur et de l’annulaire sont tirés par un moteur miniature logé sur l’avant-bras. Un verrou bistable à point mort dépassé retient la tension et un petit actionneur le déclenche. Une machine à états en gère quatre : libre, assistance, verrouillé et relâché."
        },
        "components": {
          "en": [
            "Finger rings and dorsal cables",
            "Forearm actuator module with one miniature motor",
            "Bistable over-centre lock and trip actuator",
            "Adjustable wrist support",
            "Fingertip force sensors and finger position sensor",
            "Microcontroller"
          ],
          "fr": [
            "Bagues de doigts et câbles dorsaux",
            "Module d’avant-bras avec un moteur miniature",
            "Verrou bistable et actionneur de déclenchement",
            "Support de poignet réglable",
            "Capteurs de force aux bouts des doigts et capteur de position",
            "Microcontrôleur"
          ]
        },
        "challenges": {
          "en": [
            "Holding reliably while releasing freely",
            "Keeping the hand always able to open, including on power loss",
            "Keeping the palm thin and the module light",
            "Learning electromyography and human testing"
          ],
          "fr": [
            "Maintenir de façon fiable tout en relâchant librement",
            "Garantir que la main peut toujours s’ouvrir, même sans alimentation",
            "Garder une paume fine et un module léger",
            "Apprendre l’électromyographie et les essais humains"
          ]
        },
        "contribution": {
          "en": "I wrote this research proposal. Its originality, the combination of power-free locking, free opening, passive wrist support and dorsal routing, remains to be confirmed by a systematic review.",
          "fr": "J’ai rédigé cette proposition de recherche. Son originalité, qui réunit verrouillage sans énergie, ouverture libre, support passif du poignet et câbles dorsaux, reste à confirmer par une revue systématique."
        },
        "results": {
          "en": "Proposal stage, no experimental results. Design targets, not predictions: at least 20% less flexor muscle activity during sustained grip, at least 70% less electrical energy during holding than continuous motor holding, and extensor activity on opening within 5% of the glove alone.",
          "fr": "Stade de la proposition, aucun résultat expérimental. Objectifs de conception, et non prédictions : au moins 20 % d’activité des fléchisseurs en moins pendant la prise maintenue, au moins 70 % d’énergie électrique en moins qu’un maintien par moteur, et une activité des extenseurs à l’ouverture à moins de 5 % de celle du gant seul."
        },
        "future": {
          "en": [
            "Months 1–6: literature review and requirements",
            "Months 7–11: modelling and concept selection",
            "Months 12–18: working prototype",
            "Months 19–22: bench tests and redesign",
            "Months 23–26: volunteer study, after ethics approval",
            "Months 27–30: thesis, paper and defence"
          ],
          "fr": [
            "Mois 1–6 : revue de littérature et cahier des charges",
            "Mois 7–11 : modélisation et choix du concept",
            "Mois 12–18 : prototype fonctionnel",
            "Mois 19–22 : essais au banc et reconception",
            "Mois 23–26 : étude avec volontaires, après avis éthique",
            "Mois 27–30 : mémoire, article et soutenance"
          ]
        }
      },
      "gallery": [
        {
          "src": "bistable-hand.svg",
          "caption": {
            "en": "Principle of the proposed device",
            "fr": "Principe du dispositif proposé"
          }
        }
      ]
    },

    {
      id: "tensile-bench",
      status: "design",
      title: { en: "Didactic tensile testing bench", fr: "Banc d’essai de traction didactique" },
      summary: {
        en: "Design and sizing of the load-bearing frame and portal of an educational tensile testing machine.",
        fr: "Conception et dimensionnement du bâti et du portique d’une machine de traction pédagogique."
      },
      context: { en: "Strength of materials design project, ESP", fr: "Projet de conception en résistance des matériaux, ESP" },
      period: "2025–2026",
      team: ["Stanislas Diamé Sarr", "Assane Ndir", "Ibrahima Diouf"],
      supervisor: "M. Adjibade",
      cover: "bench-cad.webp", coverFit: "contain",
      tags: ["SolidWorks", "RDM7", { en: "Buckling", fr: "Flambement" }, { en: "Deflection", fr: "Flèche" }],
      facts: [
        { label: { en: "Design load", fr: "Charge de calcul" }, value: "5 kN" },
        { label: { en: "Column stress", fr: "Contrainte dans les colonnes" }, value: "≈ 8 MPa" },
        { label: { en: "Crossbeam deflection", fr: "Flèche de la traverse" }, value: { en: "0.037 mm", fr: "0,037 mm" } },
        { label: { en: "Max. bending stress", fr: "Contrainte de flexion max." }, value: "≈ 47 MPa" }
      ],
      sections: {
        overview: {
          en: "An educational machine showing how materials behave under tensile loading. The class was split into groups; ours designed the load-bearing structure: the frame and the portal.",
          fr: "Une machine pédagogique montrant le comportement des matériaux en traction. La classe était répartie en groupes ; le nôtre a conçu la structure porteuse : le bâti et le portique."
        },
        problem: {
          en: "Theory alone does not show how a material deforms and breaks. A didactic bench lets students observe it.",
          fr: "La théorie seule ne montre pas comment un matériau se déforme et rompt. Un banc didactique permet aux étudiants de l’observer."
        },
        objectives: {
          en: ["Design a stable frame", "Size the two columns", "Size the fixed upper crossbeam", "Check compatibility with the other groups’ subsystems"],
          fr: ["Concevoir un bâti stable", "Dimensionner les deux colonnes", "Dimensionner la traverse fixe supérieure", "Vérifier la compatibilité avec les sous-ensembles des autres groupes"]
        },
        architecture: {
          en: "A base frame carries two solid columns joined by a fixed upper crossbeam. The load closes through this portal, and the base reserves space for the motor.",
          fr: "Un bâti porte deux colonnes pleines reliées par une traverse fixe supérieure. L’effort se referme dans ce portique, et le bâti réserve l’espace du moteur."
        },
        components: {
          en: ["Base frame, S235 steel, 300 × 90 × 200 mm", "Two columns, C45 steel, Ø20 mm, 600 mm", "Upper crossbeam, S235 steel, 250 × 40 × 20 mm", "Screw-nut drive and motor (other groups)"],
          fr: ["Bâti en acier S235, 300 × 90 × 200 mm", "Deux colonnes en acier C45, Ø20 mm, 600 mm", "Traverse supérieure en S235, 250 × 40 × 20 mm", "Système vis-écrou et moteur (autres groupes)"]
        },
        challenges: {
          en: ["Preventing buckling of the columns", "Limiting deflection of the crossbeam", "Keeping interfaces compatible between groups"],
          fr: ["Éviter le flambement des colonnes", "Limiter la flèche de la traverse", "Garder des interfaces compatibles entre les groupes"]
        },
        contribution: {
          en: "Member of the three-student group responsible for the load-bearing structure.",
          fr: "Membre du groupe de trois étudiants chargé de la structure porteuse.",
          confirm: true
        },
        results: {
          en: "Completed design study. These are calculated values (analytical and RDM7), not test measurements: column stress about 8 MPa at 5 kN, crossbeam deflection 0.037 mm for 0.4 mm allowed, bending stress about 47 MPa.",
          fr: "Étude de conception terminée. Il s’agit de valeurs calculées (analytiquement et avec RDM7), non de mesures : contrainte d’environ 8 MPa dans les colonnes à 5 kN, flèche de la traverse de 0,037 mm pour 0,4 mm admissible, contrainte de flexion d’environ 47 MPa."
        },
        future: {
          en: ["Manufacture and assemble the structure", "Check the deflection by measurement", "Add load and displacement sensing"],
          fr: ["Fabriquer et assembler la structure", "Vérifier la flèche par la mesure", "Ajouter la mesure de l’effort et du déplacement"],
          confirm: true
        }
      },
      gallery: [
        { src: "bench-cad.webp", caption: { en: "CAD model of the frame and portal", fr: "Modèle CAO du bâti et du portique" } },
        { src: "bench-drawing.webp", caption: { en: "Assembly drawing", fr: "Dessin d’ensemble" } },
        { src: "bench-frame.webp", caption: { en: "Drawing of the base frame", fr: "Plan du bâti" } },
        { src: "bench-deflection.webp", caption: { en: "RDM7: crossbeam deflection", fr: "RDM7 : flèche de la traverse" } },
        { src: "bench-moment.webp", caption: { en: "RDM7: bending moment", fr: "RDM7 : moment fléchissant" } },
        { src: "bench-stress.webp", caption: { en: "RDM7: normal stress", fr: "RDM7 : contrainte normale" } }
      ]
    },

    {
      id: "niam-niokho",
      status: "completed",
      title: { en: "Power distribution aboard a fishing trawler", fr: "Distribution électrique à bord d’un chalutier" },
      summary: {
        en: "Internship study of the supply, protection and power balance of the freezer trawler Niam Niokho.",
        fr: "Étude de stage : alimentation, protections et bilan de puissance du chalutier congélateur Niam Niokho."
      },
      context: { en: "DUT internship, SOPASEN electrical department", fr: "Stage de DUT, service électrique de la SOPASEN" },
      period: "07–08 / 2026",
      supervisor: "M. Ababacar Ndiaye (ESP), M. Nourou Thiam (SOPASEN)",
      cover: "niam-ship.webp",
      tags: [{ en: "Power balance", fr: "Bilan de puissance" }, { en: "Protection", fr: "Protections" }, { en: "Single-line diagram", fr: "Schéma unifilaire" }, { en: "Marine installations", fr: "Installations marines" }],
      facts: [
        { label: { en: "Connected load", fr: "Puissance installée" }, value: { en: "≈ 156 kW", fr: "≈ 156 kW" } },
        { label: { en: "With 20 % margin", fr: "Avec 20 % de marge" }, value: "188 kW / 235 kVA" },
        { label: { en: "Installed generator", fr: "Groupe installé" }, value: "250 kVA" },
        { label: { en: "Network", fr: "Réseau" }, value: "380 V, 50 Hz" }
      ],
      sections: {
        overview: {
          en: "A study of the electrical supply and distribution system of the Niam Niokho, a 37.7 m freezer shrimp trawler operated by SOPASEN, carried out during my DUT internship.",
          fr: "Étude du système d’alimentation et de distribution électrique du Niam Niokho, un chalutier crevettier congélateur de 37,7 m exploité par la SOPASEN, menée pendant mon stage de DUT."
        },
        problem: {
          en: "The vessel’s original installation had become outdated and was rebuilt during its 2023 refit. At sea, the supply must stay continuous and protected in a humid, salty, vibrating environment.",
          fr: "L’installation d’origine du navire était devenue obsolète et a été refaite lors de la refonte de 2023. En mer, l’alimentation doit rester continue et protégée dans un milieu humide, salin et soumis aux vibrations."
        },
        objectives: {
          en: ["Document the distribution architecture", "Draw up the power balance", "Check the generator sizing and the protections", "Propose improvements"],
          fr: ["Documenter l’architecture de distribution", "Établir le bilan de puissance", "Vérifier le dimensionnement du groupe et les protections", "Proposer des améliorations"]
        },
        architecture: {
          en: "An auxiliary engine drives the alternator. The main switchboard feeds a busbar and eight secondary boards covering refrigeration, wheelhouse, crew spaces, engine room, galley and other areas. A separate source breaker handles shore supply.",
          fr: "Un moteur auxiliaire entraîne l’alternateur. Le tableau principal alimente un jeu de barres et huit tableaux secondaires : froid, passerelle, équipage, salle des machines, cuisine et autres zones. Un disjoncteur de source distinct gère la prise de quai."
        },
        components: {
          en: ["CAT 3406 generator set, 250 kVA / 200 kW", "Main switchboard and busbar", "Circuit breakers, contactors and thermal relays", "Refrigeration compressors and fans", "Marine cabling"],
          fr: ["Groupe électrogène CAT 3406, 250 kVA / 200 kW", "Tableau principal et jeu de barres", "Disjoncteurs, contacteurs et relais thermiques", "Compresseurs frigorifiques et ventilateurs", "Câblage marine"]
        },
        challenges: {
          en: ["A harsh marine environment", "Large refrigeration loads and motor starting currents", "Selectivity between protections"],
          fr: ["Un environnement marin sévère", "De fortes charges frigorifiques et des courants de démarrage", "La sélectivité entre protections"]
        },
        contribution: {
          en: "I carried out the study and wrote the report. In the electrical department I also took part in induction motor repair, fault finding, limit-switch and pressure-switch installation, evaporator fans, navigation lights and panel wiring from industrial diagrams.",
          fr: "J’ai mené l’étude et rédigé le rapport. Au service électrique, j’ai aussi participé à la réparation de moteurs asynchrones, au diagnostic de pannes, à l’installation de fins de course et de pressostats, aux ventilateurs d’évaporateurs, aux feux de navigation et au câblage d’armoires à partir de schémas industriels."
        },
        results: {
          en: "Total connected load of about 156 kW, or 188 kW (235 kVA) with a 20 % margin, which is consistent with the installed 250 kVA generator.",
          fr: "Puissance totale installée d’environ 156 kW, soit 188 kW (235 kVA) avec 20 % de marge, ce qui est cohérent avec le groupe de 250 kVA installé."
        },
        future: {
          en: ["Widen the protection margin on the shore supply", "Study a small backup generator"],
          fr: ["Élargir la marge de protection de l’alimentation à quai", "Étudier un petit groupe électrogène de secours"]
        }
      },
      gallery: [
        { src: "niam-ship.webp", caption: { en: "The Niam Niokho at the quay", fr: "Le Niam Niokho à quai" } },
        { src: "niam-generator.webp", caption: { en: "Generator set in the engine room", fr: "Groupe électrogène en salle des machines" } },
        { src: "niam-cabinet.webp", caption: { en: "Electrical cabinet on board", fr: "Armoire électrique à bord" } },
        { src: "niam-motor.webp", caption: { en: "Motor repair during the internship", fr: "Réparation d’un moteur pendant le stage" } },
        { src: "niam-diagram.webp", caption: { en: "General single-line diagram", fr: "Schéma unifilaire général" } }
      ]
    },

    {
      id: "scaffold",
      status: "built",
      title: { en: "Foldable workshop scaffold", fr: "Échafaudage pliable d’atelier" },
      summary: {
        en: "A two-level mobile scaffold, designed, welded and assembled for the school’s maintenance work.",
        fr: "Un échafaudage mobile à deux niveaux, conçu, soudé et assemblé pour les travaux de l’école."
      },
      context: { en: "Manufacturing project, DUT 2 Mechanical Engineering", fr: "Projet de réalisation, DUT 2 Génie Mécanique" },
      period: "2025–2026",
      supervisor: "M. Dieye",
      cover: "scaffold-built.webp",
      tags: [{ en: "Sheet metal", fr: "Tôlerie" }, { en: "Press-brake bending", fr: "Pliage à la presse" }, { en: "Spot and arc welding", fr: "Soudage par points et à l’arc" }, { en: "Bolting", fr: "Boulonnage" }],
      facts: [],
      sections: {
        overview: {
          en: "Design and manufacture of a scaffold for works at the school. Two groups proposed concepts; the foldable two-level design was retained.",
          fr: "Conception et fabrication d’un échafaudage pour les travaux de l’école. Deux groupes ont proposé des concepts ; la version escamotable à deux étages a été retenue."
        },
        problem: {
          en: "The school needs stable and safe access for its works, with equipment that is easy to move and takes little room in storage.",
          fr: "L’école a besoin d’un accès stable et sûr pour ses travaux, avec un équipement facile à déplacer et peu encombrant au rangement."
        },
        objectives: {
          en: ["Strength and stability", "Safe, ergonomic access", "Mobility on braked wheels", "Folding for storage", "Low mass and easy assembly"],
          fr: ["Résistance et stabilité", "Accès sûr et ergonomique", "Mobilité sur roues à frein", "Pliage pour le rangement", "Légèreté et montage facile"]
        },
        architecture: {
          en: "Side frames with an integrated ladder, two levels, V-shaped supports for long decks, a pivot link for folding and braked wheels.",
          fr: "Des cadres latéraux avec échelle intégrée, deux étages, des supports en V pour les longueurs de plancher, une liaison pivot pour le pliage et des roues à frein."
        },
        components: {
          en: ["Steel sections and sheet", "Welded and bolted joints", "Braked castors"],
          fr: ["Profilés et tôles en acier", "Assemblages soudés et boulonnés", "Roulettes à frein"]
        },
        challenges: {
          en: ["Meeting strength, stability, mobility and folding requirements together", "Making the folding pivot from round tubes of different diameters", "Choosing materials from what is available on the market"],
          fr: ["Réunir résistance, stabilité, mobilité et pliage", "Réaliser la liaison pivot avec des tubes ronds de diamètres différents", "Choisir les matériaux parmi ce qui est disponible sur le marché"],
          confirm: true
        },
        contribution: {
          en: "Member of the DUT 2 team and author of the execution report.",
          fr: "Membre de l’équipe de DUT 2 et rédacteur du rapport d’exécution.",
          confirm: true
        },
        results: {
          en: "Built and assembled. Processes used: marking out, cutting, press-brake bending, spot and arc welding, grinding, guillotine shearing, drilling and bolting.",
          fr: "Réalisé et assemblé. Procédés utilisés : traçage, découpage, pliage à la presse plieuse, soudage par points et à l’arc, meulage, cisaillage à la guillotine, perçage et boulonnage."
        },
        future: {
          en: ["Carry out and record a load test", "Add corrosion protection"],
          fr: ["Réaliser et consigner un essai de charge", "Ajouter une protection anticorrosion"],
          confirm: true
        }
      },
      gallery: [
        { src: "scaffold-built.webp", caption: { en: "The scaffold as built", fr: "L’échafaudage réalisé" } },
        { src: "scaffold-cad.webp", caption: { en: "3D model of the selected design", fr: "Modèle 3D de la version retenue" } }
      ]
    },

    {
      id: "solar-pump",
      status: "design",
      title: { en: "Solar water pumping system", fr: "Système de pompage solaire" },
      summary: {
        en: "Bringing well water to rural areas with photovoltaics: operating principle, materials, cost and production plan.",
        fr: "Apporter l’eau des puits en zone rurale grâce au photovoltaïque : principe, matériel, coût et plan de production."
      },
      context: { en: "Production management course project", fr: "Projet du cours de gestion de production" },
      period: "2025–2026",
      team: ["Ibrahima Diouf", "Harry F. M. Gbaguidi", "Mouhamadou K. Baldé", "Cheikh M. Fam"],
      diagram: "solar",
      tags: [{ en: "Photovoltaics", fr: "Photovoltaïque" }, { en: "Pumping", fr: "Pompage" }, { en: "Rural water access", fr: "Accès à l’eau en zone rurale" }],
      facts: [
        { label: { en: "Estimated cost", fr: "Coût estimé" }, value: { en: "120,000–600,000 FCFA", fr: "120 000 à 600 000 FCFA" } },
        { label: { en: "Main components", fr: "Composants principaux" }, value: "6" }
      ],
      sections: {
        overview: {
          en: "A study of a photovoltaic pumping system to bring well water to rural areas: operating principle, mechanical and electrical components, cost and production planning.",
          fr: "Étude d’un système de pompage photovoltaïque pour amener l’eau des puits en zone rurale : principe de fonctionnement, composants mécaniques et électriques, coût et planification de la production."
        },
        problem: {
          en: "In rural areas, drawing water from wells is hard work and there is often no grid electricity.",
          fr: "En milieu rural, puiser l’eau des puits est pénible et l’électricité du réseau manque souvent."
        },
        objectives: {
          en: ["Run autonomously on solar energy", "Be durable and easy to maintain", "Stay affordable", "Respect the environment"],
          fr: ["Fonctionner de façon autonome à l’énergie solaire", "Être durable et facile à entretenir", "Rester économique", "Respecter l’environnement"]
        },
        architecture: {
          en: "Solar panel → charge controller → submersible pump → PVC piping → storage tank.",
          fr: "Panneau solaire → contrôleur de charge → pompe immergée → tuyauterie PVC → réservoir de stockage."
        },
        components: {
          en: ["Solar panel", "Submersible pump (stainless steel)", "Charge controller", "PVC piping", "Plastic storage tank", "Painted steel support", "Copper cables with PVC sheath"],
          fr: ["Panneau solaire", "Pompe immergée (acier inoxydable)", "Contrôleur de charge", "Tuyauterie PVC", "Réservoir de stockage en plastique", "Support en fer peint", "Câbles en cuivre gainés PVC"]
        },
        challenges: {
          en: ["Materials that withstand heat", "Materials that resist corrosion", "Parts available locally", "Low cost and easy preparation"],
          fr: ["Des matériaux résistants à la chaleur", "Des matériaux résistants à la corrosion", "Des pièces disponibles localement", "Un coût réduit et une préparation facile"]
        },
        contribution: {
          en: "Member of the team of four.",
          fr: "Membre de l’équipe de quatre.",
          confirm: true
        },
        results: {
          en: "Completed study: materials, assembly steps, final checks and production preparation.",
          fr: "Étude terminée : matériaux, étapes d’assemblage, vérifications finales et préparation de la production."
        },
        future: {
          en: ["Size the pump and panel for a given well depth and daily demand", "Build and test a prototype"],
          fr: ["Dimensionner la pompe et le panneau pour une profondeur de puits et un besoin journalier donnés", "Construire et tester un prototype"],
          confirm: true
        }
      },
      gallery: []
    },

    {
      id: "arbor-press",
      status: "completed",
      title: { en: "Arbor press and CAD exercises", fr: "Presse à mandrin et exercices de CAO" },
      summary: {
        en: "SolidWorks assembly of a rack-and-pinion arbor press with its drawing sheet, plus a CATIA V5 exercise.",
        fr: "Assemblage SolidWorks d’une presse à mandrin à pignon-crémaillère avec sa mise en plan, et un exercice CATIA V5."
      },
      context: { en: "CAD work", fr: "Travaux de CAO" },
      cover: "press-cad.webp",
      coverFit: "contain",
      tags: ["SolidWorks", "CATIA V5", { en: "Exploded view", fr: "Vue éclatée" }, { en: "Bill of materials", fr: "Nomenclature" }],
      facts: [
        { label: { en: "Bill of materials", fr: "Nomenclature" }, value: { en: "12 items", fr: "12 repères" } },
        { label: { en: "Scale", fr: "Échelle" }, value: "1:1" }
      ],
      sections: {
        overview: {
          en: "A SolidWorks model of a hand arbor press and its drawing sheet: views, exploded view and parts list.",
          fr: "Un modèle SolidWorks d’une presse à mandrin manuelle et sa mise en plan : vues, éclaté et nomenclature."
        },
        problem: {
          en: "Turn a mechanism into a complete digital model and a drawing that a workshop could read.",
          fr: "Traduire un mécanisme en un modèle numérique complet et en un plan lisible par un atelier.",
          confirm: true
        },
        objectives: {
          en: ["Model each part", "Assemble the mechanism", "Produce the views, exploded view and parts list"],
          fr: ["Modéliser chaque pièce", "Assembler le mécanisme", "Produire les vues, l’éclaté et la nomenclature"]
        },
        architecture: {
          en: "A rack-and-pinion press: the lever turns a pinion that drives the rack down onto the table, carried by a rigid column and base.",
          fr: "Une presse à pignon-crémaillère : le levier fait tourner un pignon qui pousse la crémaillère vers la table, portée par une colonne et une base rigides."
        },
        components: {
          en: ["Base, column and cover", "Table and table pin", "Pinion, rack and rack pad", "Lever, grip and two rubber knobs", "Screw"],
          fr: ["Base, colonne et couvercle", "Table et épingle de table", "Pignon, crémaillère et patin", "Manche, poignée et deux boules en caoutchouc", "Vis"]
        },
        challenges: {
          en: "Producing a clear exploded view with consistent part references.",
          fr: "Obtenir un éclaté lisible avec des repères cohérents.",
          confirm: true
        },
        contribution: {
          en: "I produced the drawing sheet of the press.",
          fr: "J’ai réalisé la mise en plan de la presse."
        },
        results: {
          en: "Completed assembly model and drawing sheet.",
          fr: "Modèle d’assemblage et mise en plan terminés."
        },
        future: {
          en: ["Add dimensions and tolerances", "Run an interference check"],
          fr: ["Ajouter la cotation et les tolérances", "Contrôler les interférences"],
          confirm: true
        }
      },
      gallery: [
        { src: "press-cad.webp", caption: { en: "Assembly model", fr: "Modèle d’assemblage" } },
        { src: "press-drawing.webp", caption: { en: "Drawing sheet with exploded view", fr: "Mise en plan avec vue éclatée" } },
        { src: "catia-exercise.jpeg", small: true, caption: { en: "CATIA V5 assembly exercise (file preview)", fr: "Exercice d’assemblage CATIA V5 (aperçu du fichier)" } }
      ]
    },

    {
      id: "al-6061",
      status: "completed",
      title: { en: "Tensile behaviour of the Al 6061 alloy", fr: "Comportement en traction de l’alliage Al 6061" },
      summary: {
        en: "Tensile-curve analysis and nonlinear simulation to choose the temper of an aluminium alloy for transmission shafts.",
        fr: "Analyse de courbe de traction et simulation non linéaire pour choisir l’état métallurgique d’un alliage d’aluminium destiné à des arbres de transmission."
      },
      context: { en: "Materials practical work, DUT 1", fr: "Travaux pratiques de matériaux, DUT 1" },
      period: "2024–2025",
      team: ["Assane Ndir", "Ibrahima Diouf", "Moulaye Abdoul Aziz Dabakh Ndong"],
      supervisor: "Dr Ameth Maloum Fall",
      cover: "al-specimen-stress.webp", coverFit: "contain",
      tags: [{ en: "Materials", fr: "Matériaux" }, { en: "Tensile test", fr: "Essai de traction" }, "SolidWorks Simulation", "ASTM E8"],
      facts: [
        { label: { en: "Yield strength", fr: "Limite élastique" }, value: "≈ 277 MPa" },
        { label: { en: "Ultimate strength", fr: "Résistance à la traction" }, value: "≈ 323 MPa" },
        { label: { en: "Young’s modulus", fr: "Module de Young" }, value: { en: "≈ 68.7 GPa", fr: "≈ 68,7 GPa" } }
      ],
      sections: {
        overview: {
          en: "A materials case study: in the scenario given, a company has unexplained breakages of Al 6061 transmission shafts. The team analysed a tensile curve, simulated the test and recommended a temper.",
          fr: "Étude de cas en science des matériaux : dans le scénario proposé, une entreprise subit des ruptures inexpliquées d’arbres de transmission en Al 6061. L’équipe a analysé une courbe de traction, simulé l’essai et recommandé un état métallurgique."
        },
        problem: {
          en: "Which temper of Al 6061 should be requested from the supplier for these shafts?",
          fr: "Quel état métallurgique de l’Al 6061 faut-il demander au fournisseur pour ces arbres ?"
        },
        objectives: {
          en: ["Understand the ASTM standard for tensile specimens", "Read strengths, Young’s modulus and elongation from the curve", "Simulate the test and compare with the experimental values", "Recommend a temper"],
          fr: ["Comprendre la norme ASTM des éprouvettes de traction", "Lire les résistances, le module de Young et l’allongement sur la courbe", "Simuler l’essai et comparer aux valeurs expérimentales", "Recommander un état métallurgique"]
        },
        architecture: {
          en: "Composition and tempers (O, T4, T6), tensile-curve analysis, SolidWorks nonlinear simulation, comparison, then recommendation.",
          fr: "Composition et états (O, T4, T6), exploitation de la courbe de traction, simulation non linéaire SolidWorks, comparaison, puis recommandation."
        },
        components: {
          en: ["ASTM E8 cylindrical specimen", "Experimental stress-strain curve", "SolidWorks Simulation", "Tempers O, T4 and T6"],
          fr: ["Éprouvette cylindrique ASTM E8", "Courbe expérimentale contrainte-déformation", "SolidWorks Simulation", "États O, T4 et T6"]
        },
        challenges: {
          en: ["Too few tests to decide with confidence", "Explaining the gap between the simulated and experimental maximum stress"],
          fr: ["Trop peu d’essais pour décider avec certitude", "Expliquer l’écart de contrainte maximale entre la simulation et l’expérience"]
        },
        contribution: {
          en: "Member of the team of three.",
          fr: "Membre de l’équipe de trois.",
          confirm: true
        },
        results: {
          en: "From the experimental curve: yield strength about 277 MPa, ultimate strength about 323 MPa, Young’s modulus about 68.7 GPa, elongation at break about 18 %. The simulation follows the same general shape with a lower maximum stress. The report recommends the T6 temper.",
          fr: "D’après la courbe expérimentale : limite élastique d’environ 277 MPa, résistance d’environ 323 MPa, module de Young d’environ 68,7 GPa, allongement à la rupture d’environ 18 %. La simulation suit la même allure avec une contrainte maximale plus faible. Le rapport recommande l’état T6."
        },
        future: {
          en: ["Use a polished surface finish", "Run more tests to confirm repeatability", "Consider surface treatments such as anodising"],
          fr: ["Adopter un fini de surface poli", "Faire d’autres essais pour confirmer la répétabilité", "Envisager des traitements de surface comme l’anodisation"]
        }
      },
      gallery: [
        { src: "al-curve.webp", caption: { en: "Stress-strain curve", fr: "Courbe contrainte-déformation" } },
        { src: "al-specimen-stress.webp", caption: { en: "Von Mises stress in the simulation", fr: "Contrainte de Von Mises en simulation" } },
        { src: "al-simulation.webp", caption: { en: "Stress, strain, displacement and mesh", fr: "Contrainte, déformation, déplacement et maillage" } }
      ]
    },

    {
      id: "grinder",
      status: "completed",
      title: { en: "Tool grinder: failure analysis and maintenance plan", fr: "Affûteuse : analyse de défaillance et plan de maintenance" },
      summary: {
        en: "Condition assessment, criticality ranking and maintenance schedule for a universal tool-and-cutter grinder.",
        fr: "État des lieux, hiérarchisation par criticité et planning de maintenance d’une affûteuse universelle."
      },
      context: { en: "Mechanical maintenance project, DUT 2", fr: "Projet de maintenance mécanique, DUT 2" },
      period: "2025–2026",
      team: ["Stanislas Diamé Sarr", "Ibrahima Diouf", "Assane Ndir"],
      supervisor: "M. Ndiaye",
      cover: "grinder.webp",
      tags: ["Maintenance", { en: "Failure analysis", fr: "Analyse de défaillance" }, { en: "Criticality matrix", fr: "Matrice de criticité" }],
      facts: [],
      sections: {
        overview: {
          en: "Condition assessment and maintenance plan for a VILAR universal tool-and-cutter grinder used to resharpen cutting tools.",
          fr: "État des lieux et plan de maintenance d’une affûteuse universelle VILAR servant à réaffûter les outils de coupe."
        },
        problem: {
          en: "The machine has aged and stood idle without protection: spindle bearing play, worn slides, slack drive belts, a torn column bellows and electrical risks.",
          fr: "La machine a vieilli et est restée inutilisée sans protection : jeu des roulements de broche, glissières usées, courroies détendues, soufflet de colonne déchiré et risques électriques."
        },
        objectives: {
          en: ["Record the condition of the machine", "Analyse mechanical, electrical and geometric failures", "Rank failures by criticality", "Define a maintenance plan"],
          fr: ["Faire l’état des lieux", "Analyser les défaillances mécaniques, électriques et géométriques", "Hiérarchiser les défaillances par criticité", "Définir un plan de maintenance"]
        },
        architecture: {
          en: "Condition assessment, failure analysis, criticality matrix, then a preventive schedule and corrective actions.",
          fr: "État des lieux, analyse des défaillances, matrice de criticité, puis planning préventif et actions correctives."
        },
        components: {
          en: ["Electrics: motor insulation, controls, cables and earthing", "Mechanics: spindle bearings, belts and lead screws", "Guideways: slides, tables and dividing head", "Protections: column bellows and control-box sealing"],
          fr: ["Électrique : isolement du moteur, commandes, câbles et terre", "Mécanique : roulements de broche, courroies et vis-mères", "Guidages : glissières, tables et diviseur", "Protections : soufflet de colonne et étanchéité des boîtiers"]
        },
        challenges: {
          en: ["No dust extraction, so abrasive dust settles everywhere", "A long idle period without protection, with surface corrosion"],
          fr: ["Aucune aspiration : la poussière abrasive se dépose partout", "Une longue inactivité sans protection, avec de la corrosion de surface"]
        },
        contribution: {
          en: "Member of the team of three.",
          fr: "Membre de l’équipe de trois.",
          confirm: true
        },
        results: {
          en: "Rated critical: a cracking or bursting grinding wheel, a motor insulation fault and unsealed control boxes. Rated major: spindle bearing play, slide wear, belt slip, the torn column bellows and corrosion. The plan sets tasks from before each shift to once a year.",
          fr: "Jugés critiques : la fissuration ou l’éclatement de la meule, un défaut d’isolement du moteur et des boîtiers de commande non étanches. Jugés majeurs : le jeu des roulements de broche, l’usure des glissières, le glissement des courroies, le soufflet déchiré et la corrosion. Le plan prévoit des opérations depuis chaque prise de poste jusqu’à la visite annuelle."
        },
        future: {
          en: ["Fit an accessible emergency stop and seal the control boxes", "Test the motor insulation and replace hardened cables", "Replace the spindle bearings, belts and column bellows", "Add dust extraction near the wheel"],
          fr: ["Installer un arrêt d’urgence accessible et étancher les boîtiers", "Contrôler l’isolement du moteur et remplacer les câbles durcis", "Remplacer les roulements de broche, les courroies et le soufflet", "Ajouter une aspiration des poussières près de la meule"]
        }
      },
      gallery: [
        { src: "grinder.webp", caption: { en: "The grinder", fr: "L’affûteuse" } },
        { src: "grinder-belts.webp", caption: { en: "Belt drive", fr: "Transmission par courroies" } },
        { src: "grinder-bellows.webp", caption: { en: "Protective bellows", fr: "Soufflet de protection" } },
        { src: "grinder-controls.webp", caption: { en: "Control panel", fr: "Pupitre de commande" } }
      ]
    }
  ],

  studies: [
    {
      title: { en: "Turbo-expanders", fr: "Turbo-expandeurs" },
      meta: "2025–2026",
      authors: "Assane Ndir, Ibrahima Diouf",
      summary: {
        en: "How a turbo-expander turns a pressure drop into cold and useful work.",
        fr: "Comment un turbo-expandeur transforme une détente de pression en froid et en travail utile."
      },
      points: {
        en: ["Operating principle and energy conversion", "Machine structure, internal technology and axial balancing", "Performance, part-load operation and lubrication", "Uses of the recovered energy, advantages and limits"],
        fr: ["Principe de fonctionnement et transformation de l’énergie", "Structure de la machine, technologie interne et équilibrage des efforts", "Performances, charge variable et lubrification", "Valorisation de l’énergie récupérée, avantages et limites"]
      }
    },
    {
      title: { en: "Drilling processes", fr: "Le perçage" },
      meta: "2025–2026",
      authors: "Ibrahima Diouf, Assane Ndir",
      summary: {
        en: "Principle, tools, machines and cutting parameters of drilling.",
        fr: "Principe, outils, machines et paramètres de coupe du perçage."
      },
      points: {
        en: ["Drilling tools and machines", "Cutting parameters", "Centring, reaming, counterboring, tapping, trepanning and deburring", "Drilling defects, safety and applications"],
        fr: ["Outils et machines de perçage", "Paramètres de coupe", "Centrage, alésage, lamage, taraudage, trépanage et ébavurage", "Défauts de perçage, sécurité et domaines d’application"]
      }
    },
    {
      title: { en: "Assembly techniques: riveting, bolting, crimping", fr: "Techniques d’assemblage : rivetage, boulonnage, sertissage" },
      meta: "2024–2025",
      authors: "Assane Ndir, Ibrahima Diouf",
      summary: {
        en: "Three ways of joining parts, compared, with criteria to choose between them.",
        fr: "Trois façons d’assembler des pièces, comparées, avec les critères de choix."
      },
      points: {
        en: ["Riveting", "Bolting", "Crimping", "Comparison and selection criteria"],
        fr: ["Le rivetage", "Le boulonnage", "Le sertissage", "Comparaison et critères de sélection"]
      }
    },
    {
      title: { en: "Refrigeration practice", fr: "Pratique du froid" },
      authors: "Ibrahima Diouf",
      summary: {
        en: "Notes on the control and servicing of refrigeration circuits.",
        fr: "Notes sur la régulation et la maintenance des circuits frigorifiques."
      },
      points: {
        en: ["Low- and high-pressure switches", "Evacuating a circuit", "Pump-down control", "Charging and recovering refrigerant"],
        fr: ["Pressostats basse et haute pression", "Tirage au vide", "Régulation pump-down", "Charge et récupération du fluide frigorigène"]
      }
    }
  ]
};
