/* Flashcards, prompts IA et plan de révision */
window.FLASH = [
  // Examen 2026
  { cat: "Examen 2026", f: "Format de l'examen PMP depuis juillet 2026 ?", b: "180 questions (170 notées + 10 pretest) · 240 minutes · 2 pauses de 10 min (après la section études de cas, puis au milieu des questions indépendantes)" },
  { cat: "Examen 2026", f: "Répartition des domaines ECO 2026 ?", b: "People 33 % · Process 41 % · Business Environment 26 %" },
  { cat: "Examen 2026", f: "Combien de tâches dans l'ECO 2026 ?", b: "26 : People 8 · Process 10 · Business Environment 8" },
  { cat: "Examen 2026", f: "Répartition des approches ?", b: "≈ 40 % prédictif · ≈ 60 % agile/adaptatif et hybride, dans tous les domaines" },
  { cat: "Examen 2026", f: "Deux nouveaux types de questions en 2026 ?", b: "Études de cas (case/scenario) et questions graphiques (graphic-based)" },
  { cat: "Examen 2026", f: "Peut-on revenir sur une section après la pause ?", b: "Non. Une fois la pause commencée, on ne peut plus revenir aux questions de la section précédente." },
  { cat: "Examen 2026", f: "Nouvelle définition du succès d'un projet (PMI) ?", b: "Un projet réussi a délivré une valeur qui valait l'effort et la dépense, au-delà du délai, du coût et du périmètre." },
  { cat: "Examen 2026", f: "Quelles tâches sont passées de Process à Business Environment ?", b: "Gérer et maîtriser les changements · Lever les obstacles et gérer les problèmes · Planifier et gérer les risques" },
  // PMBOK 8
  { cat: "PMBOK 8", f: "Les 6 principes du PMBOK 8 ?", b: "1. Vision holistique · 2. Se concentrer sur la valeur · 3. Intégrer la qualité · 4. Leader responsable · 5. Intégrer la durabilité · 6. Culture d'autonomie" },
  { cat: "PMBOK 8", f: "Les 7 domaines de performance du PMBOK 8 ?", b: "Gouvernance · Périmètre · Échéancier · Finances · Parties prenantes · Ressources · Risques" },
  { cat: "PMBOK 8", f: "Les 5 focus areas ?", b: "Initiating · Planning · Executing · Monitoring and Controlling · Closing (40 processus au total)" },
  { cat: "PMBOK 8", f: "Différence OPA / EEF ?", b: "OPA : actifs internes (procédures, modèles, leçons apprises). EEF : facteurs environnementaux non contrôlés (culture, réglementation, marché)." },
  { cat: "PMBOK 8", f: "3 types de PMO classiques ?", b: "De soutien (contrôle faible) · De contrôle (contrôle moyen, conformité) · Directif (contrôle élevé, gère les projets)" },
  { cat: "PMBOK 8", f: "Qu'est-ce que le tailoring ?", b: "L'adaptation de l'approche, de la gouvernance, des processus et des artefacts au contexte du projet." },
  { cat: "PMBOK 8", f: "Business case vs charte ?", b: "Business case : justifie l'investissement. Charte : autorise formellement le projet et nomme le chef de projet." },
  // People
  { cat: "People", f: "Les 5 stades de Tuckman ?", b: "Forming · Storming · Norming · Performing · Adjourning" },
  { cat: "People", f: "Mode de résolution de conflit préféré par le PMI ?", b: "Collaborer / résoudre le problème (gagnant-gagnant). Forcer seulement en urgence (sécurité, légalité)." },
  { cat: "People", f: "Les 5 modes de Thomas-Kilmann ?", b: "Collaborer · Compromis · Arranger (accommoder) · Forcer · Éviter" },
  { cat: "People", f: "Herzberg : hygiène vs motivation ?", b: "Hygiène : salaire, conditions, politiques (évitent l'insatisfaction). Motivateurs : reconnaissance, responsabilité, réussite, développement." },
  { cat: "People", f: "Pouvoirs les plus efficaces du chef de projet ?", b: "Pouvoir d'expert et pouvoir de référence" },
  { cat: "People", f: "Grille pouvoir/intérêt : fort pouvoir, faible intérêt ?", b: "Maintenir satisfait" },
  { cat: "People", f: "Grille pouvoir/intérêt : faible pouvoir, fort intérêt ?", b: "Tenir informé" },
  { cat: "People", f: "Niveaux de la matrice d'engagement ?", b: "Non informé · Résistant · Neutre · Favorable · Leader (C = actuel, D = souhaité)" },
  { cat: "People", f: "Modèle de saillance : 3 attributs ?", b: "Pouvoir · Légitimité · Urgence" },
  { cat: "People", f: "Canaux de communication ?", b: "N × (N − 1) / 2" },
  { cat: "People", f: "Connaissance tacite vs explicite ?", b: "Explicite : documentable. Tacite : savoir-faire, se transmet par mentorat, binômage, observation, communautés de pratique." },
  { cat: "People", f: "Push, pull, interactive ?", b: "Push : e-mail, rapport. Pull : intranet, wiki, tableau de bord. Interactive : réunion, appel (la plus efficace)." },
  { cat: "People", f: "Sous-performance d'un membre : première action ?", b: "Entretien privé pour comprendre la cause, puis soutien. Escalade seulement ensuite." },
  { cat: "People", f: "Hersey-Blanchard : les 4 styles ?", b: "Directif → Persuasif (coaching) → Participatif → Délégatif, selon la maturité de la personne" },
  { cat: "People", f: "Qui crée la charte d'équipe ?", b: "L'équipe elle-même (valeurs, règles de base, décisions, gestion des conflits)" },
  // Process
  { cat: "Process", f: "Baseline du périmètre ?", b: "Énoncé du périmètre + WBS + dictionnaire de la WBS" },
  { cat: "Process", f: "Scope creep vs gold plating ?", b: "Scope creep : ajouts non contrôlés (souvent du client). Gold plating : l'équipe ajoute d'elle-même des extras non demandés." },
  { cat: "Process", f: "Valider le périmètre vs contrôler la qualité ?", b: "Valider : acceptation formelle par le client (externe). Contrôler : vérification de conformité par l'équipe (interne, avant)." },
  { cat: "Process", f: "INVEST ?", b: "Indépendante · Négociable · Valorisable · Estimable · Small (petite) · Testable" },
  { cat: "Process", f: "DoD vs critères d'acceptation ?", b: "DoD : commune à toutes les stories. Critères d'acceptation : propres à une story." },
  { cat: "Process", f: "MVP vs MMF ?", b: "MVP : plus petite version pour apprendre et valider une hypothèse. MMF : plus petit ensemble de fonctionnalités ayant une valeur marchande." },
  { cat: "Process", f: "Kano : les catégories ?", b: "De base (attendues) · De performance · Enthousiasmantes · Indifférentes" },
  { cat: "Process", f: "WSJF ?", b: "Coût du délai / durée (ou taille). Le plus élevé passe en premier." },
  { cat: "Process", f: "Nivellement vs lissage ?", b: "Nivellement : peut repousser la fin et changer le chemin critique. Lissage : reste dans les marges, ne change pas la fin." },
  { cat: "Process", f: "RACI : combien de « A » par activité ?", b: "Un seul « Accountable »" },
  { cat: "Process", f: "Contrat où le vendeur porte le plus de risque ?", b: "Prix fixe ferme (FFP)" },
  { cat: "Process", f: "Contrat où l'acheteur porte le plus de risque ?", b: "Coût majoré (CPFF, CPAF) et temps et matériel" },
  { cat: "Process", f: "RFI, RFQ, RFP ?", b: "RFI : information. RFQ : prix pour un besoin précis. RFP : proposition de solution." },
  { cat: "Process", f: "Formule du PTA (FPIF) ?", b: "PTA = (Prix plafond − Prix cible) / Part de l'acheteur + Coût cible" },
  { cat: "Process", f: "Réserve pour aléas vs réserve de gestion ?", b: "Aléas : risques identifiés, dans la baseline, gérée par le chef de projet. Gestion : risques non identifiés, hors baseline, contrôlée par la direction." },
  { cat: "Process", f: "Fourchettes ROM et définitive ?", b: "ROM : −25 % à +75 %. Définitive : −5 % à +10 %." },
  { cat: "Process", f: "Les 4 catégories du coût de la qualité ?", b: "Conformité : prévention, évaluation. Non-conformité : défaillances internes, défaillances externes (les plus chères)." },
  { cat: "Process", f: "Qualité vs grade ?", b: "Qualité : conformité aux exigences (une qualité faible est toujours un problème). Grade : niveau de caractéristiques (un grade bas peut être acceptable)." },
  { cat: "Process", f: "Règle des 7 points ?", b: "7 points consécutifs du même côté de la moyenne = processus hors contrôle, même dans les limites" },
  { cat: "Process", f: "Limites de contrôle vs de spécification ?", b: "Contrôle : variation du processus (±3σ). Spécification : exigences du client." },
  { cat: "Process", f: "Crashing vs fast tracking ?", b: "Crashing : ajout de ressources (+ coût). Fast tracking : parallélisation (+ risque). Toujours sur le chemin critique." },
  { cat: "Process", f: "Marge totale ?", b: "LS − ES ou LF − EF : retard possible sans décaler la fin du projet" },
  { cat: "Process", f: "Dépendances FS, SS, FF, SF ?", b: "Fin-début (la plus courante), début-début, fin-fin, début-fin" },
  { cat: "Process", f: "Lead time vs cycle time ?", b: "Lead time : de la demande à la livraison. Cycle time : du début du travail à la fin." },
  { cat: "Process", f: "Burndown réel au-dessus de l'idéal ?", b: "L'équipe est en retard sur le sprint" },
  { cat: "Process", f: "CFD : une bande qui s'élargit ?", b: "Un goulot d'étranglement à cette étape" },
  { cat: "Process", f: "Étapes clés de la clôture ?", b: "Critères remplis · acceptation formelle · transfert · clôture des contrats et des finances · leçons apprises et OPA · libération des ressources" },
  // Business Environment
  { cat: "Business", f: "Séquence de maîtrise des changements ?", b: "Demande écrite → journal → analyse d'impact → décision CCB → mise à jour des plans → mise en œuvre → communication" },
  { cat: "Business", f: "Nouvelle demande pendant un sprint ?", b: "Au PO, dans le backlog. Le sprint en cours reste protégé." },
  { cat: "Business", f: "Qui peut annuler un sprint ?", b: "Seulement le Product Owner, si l'objectif du sprint devient obsolète" },
  { cat: "Business", f: "Risque vs problème vs obstacle ?", b: "Risque : incertain et futur (registre). Problème : actuel (journal des problèmes). Obstacle : ce qui bloque l'équipe." },
  { cat: "Business", f: "Un risque identifié se réalise : que faire ?", b: "Appliquer la réponse prévue, consigner dans le journal des problèmes, mettre à jour le registre" },
  { cat: "Business", f: "Problème non anticipé ?", b: "Solution de contournement (workaround), puis analyse et mise à jour des registres" },
  { cat: "Business", f: "Réponses aux menaces ?", b: "Escalader · Éviter · Transférer · Atténuer · Accepter" },
  { cat: "Business", f: "Réponses aux opportunités ?", b: "Escalader · Exploiter · Partager · Améliorer · Accepter" },
  { cat: "Business", f: "Risque résiduel vs secondaire ?", b: "Résiduel : ce qui reste après la réponse. Secondaire : créé par la réponse elle-même." },
  { cat: "Business", f: "Acceptation active vs passive ?", b: "Active : réserve prévue. Passive : aucune action." },
  { cat: "Business", f: "EMV ?", b: "Σ (probabilité × impact). Menaces négatives, opportunités positives." },
  { cat: "Business", f: "Spike ?", b: "Exploration timeboxée pour réduire une incertitude technique (réponse d'atténuation en agile)" },
  { cat: "Business", f: "PESTLE ?", b: "Politique · Économique · Social · Technologique · Légal · Environnemental" },
  { cat: "Business", f: "ADKAR ?", b: "Awareness · Desire · Knowledge · Ability · Reinforcement" },
  { cat: "Business", f: "Kotter : première étape ?", b: "Créer un sentiment d'urgence (8 étapes en tout)" },
  { cat: "Business", f: "PDCA ?", b: "Plan · Do · Check · Act (cycle de Deming)" },
  { cat: "Business", f: "Écart sous le seuil de tolérance ?", b: "Le chef de projet le gère dans son autorité et le documente. Au-dessus : escalade selon la voie définie." },
  { cat: "Business", f: "Exigence de conformité : se priorise-t-elle ?", b: "Non : elle est obligatoire (DoD ou haut du backlog, intégrée au périmètre)." },
  // Agile
  { cat: "Agile", f: "Les 4 valeurs du Manifeste agile ?", b: "Individus et interactions · Logiciel opérationnel · Collaboration client · Adaptation au changement" },
  { cat: "Agile", f: "Les 3 responsabilités Scrum ?", b: "Product Owner · Scrum Master · Developers" },
  { cat: "Agile", f: "Les événements Scrum ?", b: "Sprint · Sprint planning · Daily scrum (15 min) · Sprint review · Rétrospective" },
  { cat: "Agile", f: "Qui estime les stories ?", b: "Les développeurs (l'équipe), jamais le chef de projet seul" },
  { cat: "Agile", f: "Limite WIP atteinte ?", b: "Arrêter de commencer, aider à finir les éléments en cours" },
  { cat: "Agile", f: "Loi de Little ?", b: "Cycle time = WIP / débit" },
  { cat: "Agile", f: "Vélocité : comparable entre équipes ?", b: "Non. Elle sert uniquement à la planification de l'équipe." },
  { cat: "Agile", f: "Pratiques XP ?", b: "Pair programming · TDD · intégration continue · refactoring · petites releases · conception simple" },
  { cat: "Agile", f: "Contrats agiles ?", b: "T&M plafonné · prix fixe par incrément · contrat cadre avec avenants · money for nothing / change for free" },
  { cat: "Agile", f: "Rôle du servant leader ?", b: "Faciliter, coacher, lever les obstacles, protéger l'équipe, développer les personnes" },
  // Formules
  { cat: "Formules", f: "SV et CV ?", b: "SV = EV − PV · CV = EV − AC (négatif = mauvais)" },
  { cat: "Formules", f: "SPI et CPI ?", b: "SPI = EV / PV · CPI = EV / AC (< 1 = mauvais)" },
  { cat: "Formules", f: "EAC (performance actuelle maintenue) ?", b: "EAC = BAC / CPI" },
  { cat: "Formules", f: "EAC (écart ponctuel) ?", b: "EAC = AC + (BAC − EV)" },
  { cat: "Formules", f: "EAC (CPI et SPI influencent la suite) ?", b: "EAC = AC + (BAC − EV) / (CPI × SPI)" },
  { cat: "Formules", f: "ETC et VAC ?", b: "ETC = EAC − AC · VAC = BAC − EAC" },
  { cat: "Formules", f: "TCPI ?", b: "(BAC − EV) / (BAC − AC), ou / (EAC − AC) si l'EAC est la nouvelle cible" },
  { cat: "Formules", f: "PERT et écart type ?", b: "E = (O + 4M + P) / 6 · σ = (P − O) / 6" },
  { cat: "Formules", f: "Intervalles de confiance ?", b: "±1σ = 68,3 % · ±2σ = 95,5 % · ±3σ = 99,7 %" },
  { cat: "Formules", f: "Valeur actuelle ?", b: "PV = FV / (1 + r)^n" },
  { cat: "Formules", f: "Choix entre projets : VAN, TRI, payback ?", b: "VAN la plus élevée · TRI le plus élevé · délai de récupération le plus court" },
  { cat: "Formules", f: "Coût d'opportunité ?", b: "La valeur de l'option à laquelle on renonce" },
  // IA et durabilité
  { cat: "IA et durabilité", f: "Qui est responsable d'une décision prise avec l'aide de l'IA ?", b: "Le chef de projet (et le décideur humain) : l'IA aide, elle ne décide pas" },
  { cat: "IA et durabilité", f: "Réflexes face à un résultat d'IA ?", b: "Vérifier (erreurs, biais, hallucinations), comparer avec d'autres données, protéger la confidentialité, utiliser les outils approuvés" },
  { cat: "IA et durabilité", f: "Triple bilan ?", b: "People (social) · Planet (environnement) · Profit (économique)" },
  { cat: "IA et durabilité", f: "Où intégrer la durabilité dans le projet ?", b: "Exigences du plan, qualité et CoQ, critères d'achat, risques, conformité" }
];

window.PROMPTS = [
  { titre: "1. Examinateur PMI 2026 — une question à la fois",
    desc: "Le plus utile pour obtenir des questions inédites (différentes des examens blancs) dans les derniers jours.",
    texte: `Tu es examinateur expert du PMP® (PMI), aligné sur l'Examination Content Outline de juillet 2026 et sur le PMBOK® Guide 8e édition.

Rappels à respecter :
- Domaines : People 33 % (8 tâches), Process 41 % (10 tâches), Business Environment 26 % (8 tâches).
- Environ 40 % de scénarios prédictifs et 60 % agiles ou hybrides.
- Thèmes transverses à intégrer dans les scénarios : IA, durabilité, sécurité de l'information, données, valeur.

Fonctionnement :
1. Pose-moi UNE question situationnelle à la fois (scénario de 3 à 6 lignes, 4 options A-D, distracteurs plausibles : toutes les options doivent être des actions raisonnables, une seule est la MEILLEURE selon le PMI).
2. Varie les types : choix unique, réponses multiples (« choisissez 2 »), et de temps en temps une question qui s'appuie sur un petit tableau de données.
3. Attends ma réponse.
4. Après ma réponse : dis si elle est juste, donne le domaine et la tâche ECO, explique pourquoi la bonne réponse est la meilleure et pourquoi chaque autre option est moins bonne. Si je me suis trompé, nomme le réflexe PMI que j'ai manqué.
5. Tiens un score et, toutes les 10 questions, fais un bilan par domaine avec mes points faibles.

Commence par la question 1.` },
  { titre: "2. Générateur d'études de cas (format 2026)",
    desc: "Entraîne-toi au nouveau format : un scénario détaillé suivi d'une série de questions.",
    texte: `Crée une étude de cas au format du nouvel examen PMP (juillet 2026).

1. Rédige un scénario réaliste de 12 à 20 lignes : organisation, projet, approche (prédictive, agile ou hybride), parties prenantes, contraintes (réglementaires, budget, délais), et un tableau de données (EVM, registre des risques, burndown ou matrice des parties prenantes).
2. Pose ensuite 5 questions sur ce scénario, une par une, couvrant au moins deux domaines de l'ECO 2026 (People, Process, Business Environment).
3. Attends ma réponse à chaque question avant de passer à la suivante, puis corrige-la : bonne réponse, tâche ECO, explication, pièges.
4. À la fin, fais un bilan et indique les notions à revoir.

Secteur souhaité : [indique un secteur, par exemple énergie, banque, santé, BTP, télécoms, administration].` },
  { titre: "3. Analyseur d'erreurs",
    desc: "Colle une question ratée (de cette plateforme ou d'ailleurs) pour comprendre ton erreur de raisonnement.",
    texte: `Agis comme un coach PMP® expert de l'ECO 2026.

Je vais te coller une question que j'ai ratée, avec la réponse que j'ai choisie et la bonne réponse. Analyse-la ainsi :
1. Ce que la question demandait vraiment (le mot clé : PREMIER, ENSUITE, MEILLEUR, SAUF…).
2. Le contexte : approche, phase, rôle, contrainte principale.
3. Pourquoi la bonne réponse est la meilleure selon le mindset PMI.
4. Pourquoi ma réponse est un piège (quel biais : agir avant d'analyser, escalader trop tôt, contourner le processus, faire à la place de l'équipe…).
5. La règle générale à retenir, en une phrase.
6. Deux nouvelles questions du même type pour vérifier que j'ai compris (attends mes réponses).

Question :
[colle la question, les options, ma réponse et la bonne réponse]` },
  { titre: "4. Explication d'une notion en 3 niveaux",
    desc: "Pour une notion que tu ne maîtrises pas encore (EVM, contrats, saillance, ADKAR…).",
    texte: `Explique-moi la notion suivante pour l'examen PMP® 2026 : [notion].

Structure ta réponse en trois niveaux :
1. En une phrase simple.
2. En détail : définition, quand l'utiliser, comment elle s'applique en prédictif et en agile ou hybride, et à quelle tâche de l'ECO 2026 elle se rattache.
3. À l'examen : les pièges classiques et un exemple de question situationnelle corrigée.

Termine par 3 questions rapides pour vérifier ma compréhension et attends mes réponses.` },
  { titre: "5. Drill de calculs",
    desc: "Pour automatiser les calculs EVM, PERT, chemin critique, EMV, contrats et finances.",
    texte: `Donne-moi un entraînement de calculs pour le PMP® 2026, une question à la fois.

Sujets à alterner : EVM (SV, CV, SPI, CPI, EAC selon les 4 formules, ETC, VAC, TCPI), PERT et écart type, chemin critique et marges (avec un petit réseau de 5 à 7 activités sous forme de tableau), canaux de communication, EMV et arbre de décision, contrats (PTA en FPIF, honoraires en CPIF), VAN, délai de récupération, vélocité et nombre de sprints.

Pour chaque question : un court scénario avec des chiffres, 4 options. Après ma réponse : correction détaillée du calcul et interprétation (que doit faire le chef de projet ?). Augmente progressivement la difficulté.` },
  { titre: "6. Plan de rattrapage personnalisé",
    desc: "À utiliser après un examen blanc : colle tes résultats par domaine et tes tâches faibles.",
    texte: `Je prépare le PMP® (ECO juillet 2026). Mon examen a lieu le 25 janvier 2027.

Voici mes résultats au dernier examen blanc :
- Score global : [x %]
- People : [x %] · Process : [x %] · Business Environment : [x %]
- Tâches les plus faibles : [liste]
- Types d'erreurs fréquents : [ex. escalade trop rapide, calculs EVM, questions agiles]

Construis-moi un plan de rattrapage jour par jour jusqu'à l'examen (1 h 30 à 3 h par jour), qui priorise les tâches les plus faibles en tenant compte de leur poids dans l'examen. Pour chaque jour : notions à revoir, type d'exercices, nombre de questions, et un objectif mesurable. Garde la veille de l'examen légère.` }
];

window.PLAN = [
  { j: 1, date: "2026-12-30", titre: "Le nouvel examen et le diagnostic de départ", taches: ["Module 0 complet (leçons 0.1 à 0.4)", "Entraînement ciblé : 40 questions, tous domaines (diagnostic)", "Noter tes 3 tâches les plus faibles"] },
  { j: 2, date: "2026-12-31", titre: "PMBOK 8 : ce qui change depuis la 7e édition", taches: ["Module 1 (leçons 1.1 à 1.4)", "Flashcards : catégories « Examen 2026 » et « PMBOK 8 »"] },
  { j: 3, date: "2027-01-01", titre: "People (1/2) — journée légère", taches: ["Leçons 2.1, 2.2 et 2.3 (vision, leadership, conflits)", "Quiz de fin de leçon (10 questions chacun)"] },
  { j: 4, date: "2027-01-02", titre: "People (2/2)", taches: ["Leçons 2.4, 2.5 et 2.6 (parties prenantes, connaissances, communication)", "Entraînement ciblé : domaine People, 40 questions", "Flashcards « People »"] },
  { j: 5, date: "2027-01-03", titre: "Process (1/4) : plan, périmètre, valeur, ressources, achats", taches: ["Leçons 3.1 à 3.5", "Entraînement : Process T1 à T5, 30 questions"] },
  { j: 6, date: "2027-01-04", titre: "Process (2/4) : finances et EVM", taches: ["Leçon 3.6 et Module 6.1 (EVM)", "Refaire à la main l'exemple chiffré de la leçon 6.1", "Entraînement : Process T6, toutes les questions"] },
  { j: 7, date: "2027-01-05", titre: "Process (3/4) : qualité et échéancier", taches: ["Leçons 3.7 et 3.8, puis Module 6.2", "Entraînement : Process T7 et T8, 30 questions"] },
  { j: 8, date: "2027-01-06", titre: "Process (4/4) : état du projet et clôture", taches: ["Leçons 3.9 et 3.10", "Entraînement : Process T9 et T10", "Flashcards « Process » et « Formules »"] },
  { j: 9, date: "2027-01-07", titre: "Business Environment (1/2)", taches: ["Leçons 4.1 à 4.4 (gouvernance, conformité, changements, problèmes)", "Entraînement : BE T1 à T4, 30 questions"] },
  { j: 10, date: "2027-01-08", titre: "Business Environment (2/2)", taches: ["Leçons 4.5 à 4.8 (risques, amélioration continue, changement organisationnel, environnement externe)", "Entraînement : BE T5 à T8, 30 questions", "Flashcards « Business »"] },
  { j: 11, date: "2027-01-09", titre: "🏁 EXAMEN BLANC A — conditions réelles", taches: ["Simulation chronométrée : 180 questions, 240 min, avec les 2 pauses", "Aucune note, aucune interruption", "Ne regarde pas encore la correction en détail"] },
  { j: 12, date: "2027-01-10", titre: "Correction de l'examen A", taches: ["Correction détaillée de chaque erreur (2 à 3 h)", "Pour chaque erreur : noter le réflexe PMI manqué", "Relire les leçons des 3 tâches les plus faibles", "Rejouer le carnet d'erreurs"] },
  { j: 13, date: "2027-01-11", titre: "Agile et hybride (60 % de l'examen)", taches: ["Module 5 (leçons 5.1 à 5.3)", "Entraînement : approche Agile, 40 questions", "Flashcards « Agile »"] },
  { j: 14, date: "2027-01-12", titre: "IA, durabilité, sécurité et hybride", taches: ["Module 7 (leçons 7.1 et 7.2)", "Entraînement : approche Hybride, 40 questions"] },
  { j: 15, date: "2027-01-13", titre: "Tes points faibles", taches: ["Tableau de bord : relire les leçons des tâches signalées « à retravailler »", "Entraînement sur ces tâches : 40 questions"] },
  { j: 16, date: "2027-01-14", titre: "Calculs et questions graphiques", taches: ["Relire le Module 6", "Entraînement : type « Graphique », toutes les questions", "Prompt IA n° 5 (drill de calculs) : 15 calculs"] },
  { j: 17, date: "2027-01-15", titre: "Études de cas et réponses multiples", taches: ["Entraînement : type « Études de cas »", "Entraînement : type « Réponses multiples »", "Prompt IA n° 2 : une étude de cas inédite"] },
  { j: 18, date: "2027-01-16", titre: "🏁 EXAMEN BLANC B — conditions réelles", taches: ["Simulation chronométrée : 180 questions, 240 min, avec les 2 pauses", "Objectif : ≥ 75 % et aucun domaine sous 65 %"] },
  { j: 19, date: "2027-01-17", titre: "Correction de l'examen B", taches: ["Correction détaillée de chaque erreur", "Comparer avec l'examen A : quels domaines progressent ?", "Prompt IA n° 6 (plan de rattrapage) avec tes résultats"] },
  { j: 20, date: "2027-01-18", titre: "Rattrapage ciblé", taches: ["Leçons des tâches encore faibles", "Entraînement « Déjà ratées » : 40 questions"] },
  { j: 21, date: "2027-01-19", titre: "Mini-examen chronométré", taches: ["Mini-examen 60 questions / 80 min", "Correction immédiate des erreurs", "Relire la leçon 0.3 (PMP Mindset)"] },
  { j: 22, date: "2027-01-20", titre: "Questions inédites avec l'IA", taches: ["Prompt IA n° 1 : 40 questions nouvelles, tous domaines", "Prompt IA n° 3 sur chaque erreur"] },
  { j: 23, date: "2027-01-21", titre: "Vider le carnet d'erreurs", taches: ["Rejouer le carnet d'erreurs jusqu'à ce qu'il soit vide", "Flashcards : toutes les catégories, masquer les cartes maîtrisées"] },
  { j: 24, date: "2027-01-22", titre: "Dernier entraînement complet", taches: ["Mini-examen 60 questions", "Prompt IA n° 2 : une dernière étude de cas", "Préparer ta pièce d'identité et ta convocation"] },
  { j: 25, date: "2027-01-23", titre: "Révision légère", taches: ["Relire les leçons 0.3, 6.1 et 8.1", "Flashcards « Formules » et « Examen 2026 »", "Vérifier l'adresse du centre Pearson VUE ou la configuration OnVue"] },
  { j: 26, date: "2027-01-24", titre: "Veille de l'examen : repos", taches: ["30 minutes maximum : les « 10 phrases » de la leçon 8.1", "Pas d'examen blanc", "Coucher tôt. Demain, tu es prêt(e)."] }
];
