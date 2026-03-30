import { ConflictCase } from "../types";

export const EXAMPLE_CASES: ConflictCase[] = [
  {
    id: "ex-1",
    title: "Nominations politiques biaisees",
    source: "Facebook",
    sourceType: "auto",
    conflictType: "Conflit politique",
    location: "Cameroun",
    date: "2025-11-15",
    rawText:
      "Les recentes nominations au sein du gouvernement montrent un favoritisme flagrant envers certaines regions. Les postes cles sont systematiquement attribues aux proches du pouvoir, ignorant les competences et la representativite nationale. La population du Nord se sent totalement exclue des instances de decision.",
    analysis: {
      sujet: "Nominations politiques biaisees",
      niveau_tension: "Critique",
      tension_score: 85,
      habitus_dominant: {
        nom: "Independance",
        nom_complet:
          "Independance de Jugement face aux Conflits d'Interets ou de Valeurs",
        definition: "Capacite de discernement, de hauteur de vue",
        description:
          "Les nominations revelent un systeme ou les conflits d'interets priment sur l'interet general, avec un clientelisme institutionnalise qui mine la confiance dans les processus de decision.",
      },
      habitus_scores: {
        coresponsabilite: 70,
        empathie: 65,
        coherence: 75,
        independance: 85,
        incertitude: 40,
        echec: 35,
        temporalite: 55,
      },
      racines_impactees: [
        {
          nom: "Valeurs",
          description:
            "Les valeurs de merite et d'equite sont bafouees au profit du clientelisme regional.",
        },
        {
          nom: "Normes",
          description:
            "Les normes de gouvernance democratique et de representativite sont violees.",
        },
        {
          nom: "Ethique",
          description:
            "L'ethique publique est compromise par le favoritisme systematique.",
        },
      ],
      cause_profonde:
        "Le systeme de nominations revele une erosion profonde de la confiance institutionnelle, ou le merite est remplace par l'appartenance regionale et la proximite avec le pouvoir. Cette dynamique cree un sentiment d'exclusion et d'injustice qui mine la cohesion nationale.",
      questionnement_socratique: [
        "Quels mecanismes concrets de transparence pourraient etre mis en place pour garantir l'equite des nominations ?",
        "En quoi les criteres actuels de selection refletent-ils les valeurs proclamees de la nation ?",
        "Comment les populations exclues percoivent-elles leur avenir au sein de cette gouvernance ?",
      ],
      interpretation_strategique:
        "L'habitus d'independance de jugement est gravement compromis par un clientelisme institutionnel. Les racines de valeurs et d'ethique sont profondement impactees, creant un cercle vicieux de defiance envers les institutions.",
      recommandation:
        "Initier un dialogue national sur les criteres de nomination transparents, impliquant toutes les regions. Mettre en place un comite independant de validation des nominations avec des representants de chaque region.",
      signaux_detectes: [
        "Favoritisme regional",
        "Exclusion systematique",
        "Defiance institutionnelle",
      ],
    },
  },
  {
    id: "ex-2",
    title: "Reforme inexpliquee et floue",
    source: "Twitter/X",
    sourceType: "auto",
    conflictType: "Conflit de gouvernance",
    location: "Cameroun",
    date: "2025-10-22",
    rawText:
      "Le gouvernement annonce une reforme majeure du systeme educatif sans aucune consultation prealable des enseignants, des parents d'eleves ni des syndicats. Les details restent flous, les objectifs ne sont pas clairs, et personne ne comprend les motivations reelles derriere cette decision. Le sentiment de mefiance grandit.",
    analysis: {
      sujet: "Reforme educative opaque",
      niveau_tension: "Eleve",
      tension_score: 72,
      habitus_dominant: {
        nom: "Coherence",
        nom_complet:
          "Coherence entre Paroles et Actes, Lisibilite et Respect des Regles du Jeu",
        definition:
          "Alignement entre paroles et actes, clarte des intentions",
        description:
          "L'absence de transparence et de consultation revele un manque total de coherence entre les principes democratiques proclames et la pratique du pouvoir.",
      },
      habitus_scores: {
        coresponsabilite: 65,
        empathie: 50,
        coherence: 72,
        independance: 55,
        incertitude: 60,
        echec: 30,
        temporalite: 45,
      },
      racines_impactees: [
        {
          nom: "Normes",
          description:
            "Les normes de consultation et de concertation democratique sont ignorees.",
        },
        {
          nom: "Croyances",
          description:
            "La croyance en la bonne foi du gouvernement est erodee par l'opacite des decisions.",
        },
        {
          nom: "Peurs",
          description:
            "La peur du changement impose sans explication alimente l'anxiete collective.",
        },
      ],
      cause_profonde:
        "L'opacite de la reforme revele un deficit structurel de communication et de co-construction des politiques publiques. L'absence de concertation traduit une conception hierarchique du pouvoir qui ignore les parties prenantes essentielles.",
      questionnement_socratique: [
        "Pourquoi le gouvernement a-t-il choisi de ne pas consulter les acteurs du systeme educatif avant d'annoncer la reforme ?",
        "Quels precedents historiques de reformes imposees sans consultation existent dans ce pays, et quels en ont ete les resultats ?",
        "Comment les enseignants et parents pourraient-ils etre integres dans le processus de reforme de maniere constructive ?",
      ],
      interpretation_strategique:
        "L'habitus de coherence est fortement impacte : le discours democratique est contredit par une pratique autoritaire. Les racines normatives et de croyances sont erodees, creant un terrain fertile pour la contestation sociale.",
      recommandation:
        "Organiser des etats generaux de l'education incluant tous les acteurs concernes avant toute mise en oeuvre. Publier un document detaille expliquant les objectifs, la methode et le calendrier de la reforme.",
      signaux_detectes: [
        "Opacite decisionnelle",
        "Absence de consultation",
        "Mefiance croissante",
      ],
    },
  },
  {
    id: "ex-3",
    title: "Promesses non tenues",
    source: "Facebook",
    sourceType: "auto",
    conflictType: "Conflit social",
    location: "Douala, Cameroun",
    date: "2025-09-10",
    rawText:
      "Cela fait 3 ans que le maire a promis la construction d'un hopital dans notre quartier. Les fonds ont ete alloues mais aucun travail n'a commence. Les habitants sont furieux. Pendant ce temps, des constructions luxueuses apparaissent dans le quartier du maire. La population ne croit plus en rien. Les jeunes parlent de manifester.",
    analysis: {
      sujet: "Promesses electorales non tenues",
      niveau_tension: "Eleve",
      tension_score: 78,
      habitus_dominant: {
        nom: "Coherence",
        nom_complet:
          "Coherence entre Paroles et Actes, Honnetete, Authenticite, Loyaute",
        definition:
          "Alignement entre paroles et actes, clarte des intentions",
        description:
          "Les promesses de construction d'hopital non tenues, contrastant avec les constructions luxueuses, revelent une incoherence flagrante entre le discours politique et la realite des actes.",
      },
      habitus_scores: {
        coresponsabilite: 60,
        empathie: 55,
        coherence: 78,
        independance: 70,
        incertitude: 35,
        echec: 40,
        temporalite: 65,
      },
      racines_impactees: [
        {
          nom: "Ethique",
          description:
            "Le detournement presume des fonds publics viole les principes ethiques fondamentaux de la gouvernance.",
        },
        {
          nom: "Valeurs",
          description:
            "Les valeurs de justice sociale et d'equite sont bafouees par l'enrichissement visible des elus.",
        },
        {
          nom: "Lois & Regles",
          description:
            "Le cadre legal de gestion des fonds publics semble contourne sans consequences.",
        },
      ],
      cause_profonde:
        "La rupture de confiance provient d'un decalage profond entre les engagements publics et les actes, aggrave par des signes visibles d'enrichissement personnel. Cette situation cree un sentiment de trahison et d'impuissance qui peut mener a des actions collectives de contestation.",
      questionnement_socratique: [
        "Quels mecanismes de controle existent pour suivre l'utilisation des fonds publics alloues, et pourquoi n'ont-ils pas fonctionne ici ?",
        "Comment la population a-t-elle exprime son mecontentement jusqu'a present, et quelles reponses a-t-elle obtenues ?",
        "Quelles formes d'action collective pourraient etre envisagees pour obtenir des comptes sans recourir a la violence ?",
      ],
      interpretation_strategique:
        "L'habitus de coherence est au coeur du conflit : les promesses non tenues et l'enrichissement visible des elus creent une rupture totale de confiance. Les racines ethiques et legales sont profondement impactees, alimentant un risque de passage a l'action collective.",
      recommandation:
        "Exiger un audit public et independant des fonds alloues. Mettre en place un comite citoyen de suivi des projets avec des rapports reguliers. Faciliter un dialogue direct entre le maire et les representants du quartier avec un mediateur neutre.",
      signaux_detectes: [
        "Promesses non tenues",
        "Enrichissement visible des elus",
        "Menace de manifestation",
      ],
    },
  },
  {
    id: "ex-4",
    title: "Greve enseignants - dialogue refuse",
    source: "Actualites",
    sourceType: "auto",
    conflictType: "Conflit social",
    location: "Cameroun",
    date: "2025-12-01",
    rawText:
      "Les enseignants du secondaire sont en greve depuis 3 semaines. Le gouvernement refuse tout dialogue et menace de sanctions. Les eleves sont les premieres victimes. Les syndicats denoncent des conditions de travail degradees, des salaires impayes depuis des mois et un mepris total de leur profession. La situation se radicalise de jour en jour.",
    analysis: {
      sujet: "Greve enseignants sans dialogue",
      niveau_tension: "Critique",
      tension_score: 88,
      habitus_dominant: {
        nom: "Coresponsabilite",
        nom_complet: "Coresponsabilite, Cooperation, Emulation",
        definition:
          "Prendre conscience des consequences de ses actes sur les autres, capacite a travailler ensemble",
        description:
          "Le refus total de dialogue du gouvernement illustre une absence complete de coresponsabilite et de cooperation, ou chaque partie campe sur ses positions sans considerer les consequences sur les eleves et la societe.",
      },
      habitus_scores: {
        coresponsabilite: 88,
        empathie: 75,
        coherence: 70,
        independance: 45,
        incertitude: 50,
        echec: 60,
        temporalite: 72,
      },
      racines_impactees: [
        {
          nom: "Normes",
          description:
            "Les normes de dialogue social et de negociation collective sont violees par le refus de discussion.",
        },
        {
          nom: "Valeurs",
          description:
            "La valeur du respect de la profession enseignante est niee par le mepris institutionnel.",
        },
        {
          nom: "Peurs",
          description:
            "La peur de la perte d'autorite du gouvernement bloque toute ouverture au dialogue.",
        },
        {
          nom: "Lois & Regles",
          description:
            "Le droit au dialogue social et a la negociation est bafoue par les menaces de sanctions.",
        },
      ],
      cause_profonde:
        "Le conflit revele une crise profonde de coresponsabilite ou le gouvernement refuse d'assumer sa part de responsabilite dans la degradation des conditions enseignantes. La menace de sanctions au lieu du dialogue traduit une approche autoritaire qui radicalise les positions et aggrave la situation.",
      questionnement_socratique: [
        "Quelles sont les consequences a long terme du refus de dialogue sur la qualite de l'education nationale ?",
        "Comment le gouvernement peut-il pretendre defendre l'interet des eleves tout en refusant de parler aux enseignants ?",
        "Quels mecanismes de mediation ont fonctionne dans des situations similaires dans d'autres pays africains ?",
      ],
      interpretation_strategique:
        "L'habitus de coresponsabilite est en crise : le refus de dialogue et les menaces de sanctions illustrent un dysfonctionnement profond de la cooperation institutionnelle. Les racines normatives et de valeurs sont gravement impactees, avec un risque d'escalade vers un conflit social generalise.",
      recommandation:
        "Nommer immediatement un mediateur neutre et respecte par les deux parties. Suspendre les menaces de sanctions comme prealable au dialogue. Etablir un calendrier de negociations avec des objectifs clairs et un suivi transparent. Impliquer les parents d'eleves comme tiers facilitateurs.",
      signaux_detectes: [
        "Refus de dialogue",
        "Menaces de sanctions",
        "Radicalisation des positions",
        "Salaires impayes",
      ],
    },
  },
  {
    id: "ex-5",
    title: "Conflit foncier intercommunautaire",
    source: "Terrain",
    sourceType: "terrain",
    conflictType: "Conflit social",
    location: "Region de l'Adamaoua, Cameroun",
    date: "2025-08-20",
    rawText:
      "Un conflit foncier oppose depuis des mois les eleveurs Mbororo et les agriculteurs Gbaya dans la region de l'Adamaoua. Les terres ancestrales des Gbaya sont envahies par les troupeaux, detruisant les recoltes. Les eleveurs invoquent des droits coutumiers de passage. Les autorites locales sont accusees de favoriser les eleveurs en echange de pots-de-vin. Des affrontements violents ont deja fait des blesses.",
    analysis: {
      sujet: "Conflit foncier eleveurs-agriculteurs",
      niveau_tension: "Critique",
      tension_score: 90,
      habitus_dominant: {
        nom: "Empathie",
        nom_complet:
          "Empathie, Bienveillance, Reconnaissance, Acceptation de la Difference",
        definition:
          "Capacite a maitriser son ego, a faire preuve d'humilite, a accepter l'alterite",
        description:
          "Le conflit revele une incapacite profonde des deux communautes a reconnaitre et respecter les droits et besoins de l'autre, chacune se percevant comme la seule victime legitime.",
      },
      habitus_scores: {
        coresponsabilite: 80,
        empathie: 90,
        coherence: 65,
        independance: 75,
        incertitude: 55,
        echec: 40,
        temporalite: 85,
      },
      racines_impactees: [
        {
          nom: "Referentiels culturels",
          description:
            "Deux systemes culturels et identitaires s'affrontent : la sedentarite agricole face au nomadisme pastoral.",
        },
        {
          nom: "Peurs",
          description:
            "La peur de perdre sa terre et ses moyens de subsistance alimente la violence des deux cotes.",
        },
        {
          nom: "Normes",
          description:
            "Les normes coutumieres de cohabitation entre communautes se sont erodees face a la pression fonciere.",
        },
        {
          nom: "Lois & Regles",
          description:
            "L'absence de cadre legal clair sur le foncier rural cree un vide juridique exploite par les plus forts.",
        },
      ],
      cause_profonde:
        "Ce conflit intercommunautaire revele une crise profonde de reconnaissance mutuelle entre des modes de vie differents. L'absence de mecanismes de cohabitation adaptes, combinee a la corruption des autorites locales, transforme une tension structurelle en conflit violent.",
      questionnement_socratique: [
        "Comment ces deux communautes cohabitaient-elles avant, et qu'est-ce qui a change dans leur relation ?",
        "Quels mecanismes traditionnels de resolution des conflits existaient entre eleveurs et agriculteurs, et pourquoi ne fonctionnent-ils plus ?",
        "Quel role les autorites locales devraient-elles jouer pour etre perques comme neutres et legitimes par les deux parties ?",
      ],
      interpretation_strategique:
        "L'habitus d'empathie est au coeur du conflit : l'incapacite a reconnoitre la legitimite de l'autre communaute bloque toute resolution. Les racines culturelles et normatives sont profondement impactees, avec un risque d'escalade vers un conflit intercommunautaire generalise.",
      recommandation:
        "Organiser des rencontres intercommunautaires facilitees par des chefs traditionnels respectes des deux cotes. Etablir un plan de gestion fonciere concerte definissant les zones de paturage et les zones agricoles. Enqueter sur la corruption des autorites locales et restaurer la confiance dans les institutions.",
      signaux_detectes: [
        "Affrontements violents",
        "Accusations de corruption",
        "Destruction de recoltes",
        "Tensions identitaires",
      ],
    },
  },
  {
    id: "ex-6",
    title: "Tribalisme dans les recrutements",
    source: "LinkedIn",
    sourceType: "auto",
    conflictType: "Conflit institutionnel",
    location: "Yaounde, Cameroun",
    date: "2025-07-15",
    rawText:
      "Les recrutements dans les entreprises publiques sont domines par le tribalisme. Un directeur general nomme exclusivement des personnes de sa tribu aux postes de responsabilite. Les candidats qualifies d'autres origines sont systematiquement ecartes. Cette pratique gangrene tout le systeme et decourage les jeunes diplomes qui ne voient plus d'avenir meritocratique.",
    analysis: {
      sujet: "Tribalisme recrutements entreprises publiques",
      niveau_tension: "Eleve",
      tension_score: 76,
      habitus_dominant: {
        nom: "Independance",
        nom_complet:
          "Independance de Jugement face aux Conflits d'Interets ou de Valeurs",
        definition: "Capacite de discernement, de hauteur de vue",
        description:
          "Le recrutement tribal revele une absence totale d'independance de jugement, ou les decisions sont guidees par l'appartenance ethnique plutot que par les competences.",
      },
      habitus_scores: {
        coresponsabilite: 55,
        empathie: 70,
        coherence: 65,
        independance: 76,
        incertitude: 30,
        echec: 45,
        temporalite: 50,
      },
      racines_impactees: [
        {
          nom: "Valeurs",
          description:
            "Les valeurs de merite et d'egalite des chances sont systematiquement violees.",
        },
        {
          nom: "Ethique",
          description:
            "L'ethique professionnelle et la deontologie de la fonction publique sont bafouees.",
        },
        {
          nom: "Referentiels culturels",
          description:
            "La solidarite tribale, valeur culturelle positive, est detournee en instrument de discrimination.",
        },
      ],
      cause_profonde:
        "Le tribalisme dans les recrutements traduit un systeme ou la confiance est accordee uniquement sur la base de l'appartenance ethnique, au detriment de la competence. Cette pratique mine la confiance des citoyens dans les institutions et cree un cercle vicieux de defiance et de repli identitaire.",
      questionnement_socratique: [
        "Quels sont les mecanismes institutionnels censes prevenir le tribalisme dans les recrutements, et pourquoi echouent-ils ?",
        "Comment la solidarite tribale, qui est une valeur positive dans sa forme saine, a-t-elle ete detournee en outil de discrimination ?",
        "Quel impact le tribalisme dans le recrutement a-t-il sur la performance globale des entreprises publiques ?",
      ],
      interpretation_strategique:
        "L'habitus d'independance de jugement est gravement compromis par le nepotisme tribal. Les racines de valeurs et d'ethique sont erodees, creant un systeme qui se reproduit et s'amplifie, decourageant les talents et affaiblissant les institutions.",
      recommandation:
        "Mettre en place des processus de recrutement anonymises et transparents avec des jurys diversifies. Creer un observatoire independant de la diversite dans les entreprises publiques. Sanctionner les pratiques discriminatoires averees et proteger les lanceurs d'alerte.",
      signaux_detectes: [
        "Recrutement tribal systematique",
        "Exclusion des competences",
        "Decouragement des jeunes diplomes",
      ],
    },
  },
  {
    id: "ex-7",
    title: "Infrastructure sans consultation",
    source: "Terrain",
    sourceType: "terrain",
    conflictType: "Conflit de gouvernance",
    location: "Bertoua, Cameroun",
    date: "2025-06-05",
    rawText:
      "La mairie de Bertoua a lance la construction d'une route traversant un quartier populaire sans aucune consultation des habitants. Des maisons sont demolies sans preavis ni indemnisation adequate. Les residents s'organisent pour bloquer les travaux. Le prefet menace d'envoyer les forces de l'ordre. La tension est extreme et les habitants parlent de barricades.",
    analysis: {
      sujet: "Construction route sans consultation",
      niveau_tension: "Eleve",
      tension_score: 80,
      habitus_dominant: {
        nom: "Coresponsabilite",
        nom_complet: "Coresponsabilite, Cooperation, Emulation",
        definition:
          "Prendre conscience des consequences de ses actes sur les autres, capacite a travailler ensemble",
        description:
          "L'absence totale de consultation et la demolition sans preavis illustrent un mepris de la coresponsabilite envers les populations affectees par le projet d'infrastructure.",
      },
      habitus_scores: {
        coresponsabilite: 80,
        empathie: 72,
        coherence: 68,
        independance: 50,
        incertitude: 55,
        echec: 35,
        temporalite: 60,
      },
      racines_impactees: [
        {
          nom: "Lois & Regles",
          description:
            "Les procedures legales d'expropriation et d'indemnisation ne sont pas respectees.",
        },
        {
          nom: "Peurs",
          description:
            "La peur de perdre son logement sans compensation genere une angoisse collective intense.",
        },
        {
          nom: "Normes",
          description:
            "Les normes de consultation publique prealable aux grands projets sont ignorees.",
        },
      ],
      cause_profonde:
        "Ce conflit illustre une gouvernance qui considere les populations comme des obstacles plutot que des partenaires du developpement. L'absence de consultation prealable et d'indemnisation adequate revele une conception autoritaire de l'amenagement du territoire qui genere systematiquement des conflits evitables.",
      questionnement_socratique: [
        "Quelles auraient ete les etapes d'un processus de consultation respectueux et efficace pour ce projet d'infrastructure ?",
        "Comment les autorites percoivent-elles les habitants : comme des partenaires du developpement ou comme des obstacles a deplacer ?",
        "Quels precedents de projets d'infrastructure reussis grace a la consultation citoyenne existent dans la region ?",
      ],
      interpretation_strategique:
        "L'habitus de coresponsabilite est en crise : les autorites agissent sans considerer l'impact humain de leurs decisions. Les racines legales et normatives sont violees, creant un risque d'affrontement direct entre les populations et les forces de l'ordre.",
      recommandation:
        "Suspendre immediatement les demolitions et ouvrir un dialogue avec les representants des habitants. Proposer un plan d'indemnisation juste et transparent. Organiser une consultation publique sur le trace de la route avec des alternatives minimisant les deplacements.",
      signaux_detectes: [
        "Demolitions sans preavis",
        "Menace de force",
        "Organisation de resistance",
        "Menaces de barricades",
      ],
    },
  },
  {
    id: "ex-8",
    title: "Penurie medicaments - detournement",
    source: "Forums",
    sourceType: "auto",
    conflictType: "Conflit institutionnel",
    location: "Maroua, Cameroun",
    date: "2025-05-18",
    rawText:
      "L'hopital regional de Maroua fait face a une penurie chronique de medicaments essentiels. Les patients meurent faute de traitement basique. Pourtant, les budgets sont votes chaque annee. Des temoignages concordants accusent la direction de detourner les fonds vers des pharmacies privees appartenant a des proches. Le personnel soignant est desempare et certains demissionnent par desespoir. La population n'a plus confiance dans le systeme de sante publique.",
    analysis: {
      sujet: "Detournement medicaments hopital public",
      niveau_tension: "Critique",
      tension_score: 92,
      habitus_dominant: {
        nom: "Coherence",
        nom_complet:
          "Coherence entre Paroles et Actes, Honnetete, Authenticite, Loyaute",
        definition:
          "Alignement entre paroles et actes, clarte des intentions",
        description:
          "Le decalage entre les budgets votes et l'absence de medicaments revele une incoherence profonde du systeme, ou les fonds destines aux soins sont detournes au profit d'interets prives.",
      },
      habitus_scores: {
        coresponsabilite: 75,
        empathie: 70,
        coherence: 92,
        independance: 80,
        incertitude: 45,
        echec: 55,
        temporalite: 68,
      },
      racines_impactees: [
        {
          nom: "Ethique",
          description:
            "L'ethique medicale et la deontologie de la sante publique sont gravement violees par le detournement de fonds vitaux.",
        },
        {
          nom: "Lois & Regles",
          description:
            "Le cadre legal de gestion des fonds publics de sante est contourne en toute impunite.",
        },
        {
          nom: "Valeurs",
          description:
            "La valeur sacree de la vie humaine est sacrifiee au profit de l'enrichissement personnel.",
        },
        {
          nom: "Peurs",
          description:
            "La peur de la mort faute de soins basiques genere une angoisse collective devastatrice.",
        },
      ],
      cause_profonde:
        "Ce conflit revele un dysfonctionnement systemique ou la corruption detourne les ressources vitales destinees aux plus vulnerables. La rupture de confiance dans le systeme de sante publique est totale, avec des consequences letales directes. L'impunite des responsables amplifie le sentiment d'injustice et de desespoir.",
      questionnement_socratique: [
        "Comment un systeme cense proteger la vie des citoyens peut-il devenir un instrument de mort par negligence et corruption ?",
        "Quels mecanismes de controle devraient exister pour empecher le detournement de fonds de sante, et pourquoi sont-ils absents ou inoperants ?",
        "Quel est le coiut humain, social et economique reel de cette situation, au-dela des chiffres officiels ?",
      ],
      interpretation_strategique:
        "L'habitus de coherence est en crise maximale : le detournement de fonds de sante constitue la forme la plus grave d'incoherence entre le devoir de service public et la realite des actes. Les racines ethiques, legales et de valeurs sont toutes profondement impactees, avec des consequences letales directes.",
      recommandation:
        "Lancer une enquete judiciaire independante sur la gestion des fonds de l'hopital. Mettre en place un systeme de tracabilite des medicaments de la commande a la distribution. Creer un comite de surveillance citoyenne de la sante publique avec pouvoir d'alerte. Assurer un approvisionnement d'urgence en medicaments essentiels.",
      signaux_detectes: [
        "Penurie chronique de medicaments",
        "Accusations de detournement",
        "Demissions du personnel",
        "Deces de patients",
      ],
    },
  },
];
