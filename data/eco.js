/* Référentiel officiel : PMP Examination Content Outline (ECO) — Juillet 2026 (PMI).
   Source : pmi.org — new-pmp-examination-content-outline-2026.pdf
   Les "enablers" sont traduits ; l'intitulé anglais officiel est conservé (en). */
window.EXAM_INFO = {
  dateExamen: "2027-01-25",
  questions: 180, notees: 170, pretest: 10, minutes: 240, pauses: "2 pauses de 10 min",
  mix: "≈ 40 % prédictif / ≈ 60 % agile-adaptatif et hybride"
};

window.ECO = {
  P: { code: "P", nom: "People", fr: "Personnes", poids: 33, couleur: "#7c3aed", taches: [
    { n: 1, en: "Develop a common vision", fr: "Développer une vision commune", en_ablers: [
      "S'assurer d'une vision partagée avec les parties prenantes clés",
      "Promouvoir la vision partagée", "Maintenir la vision à jour",
      "Décomposer les situations pour trouver la cause racine d'une mauvaise compréhension de la vision"] },
    { n: 2, en: "Manage conflicts", fr: "Gérer les conflits", en_ablers: [
      "Identifier les sources de conflit", "Analyser le contexte du conflit",
      "Mettre en œuvre une stratégie de résolution convenue",
      "Communiquer les principes de gestion des conflits à l'équipe et aux parties externes",
      "Créer un environnement favorisant le respect des règles de base communes",
      "Gérer et corriger les violations des règles de base"] },
    { n: 3, en: "Lead the project team", fr: "Diriger l'équipe projet", en_ablers: [
      "Fixer les attentes au niveau de l'équipe", "Responsabiliser (empower) l'équipe",
      "Résoudre les problèmes", "Représenter la voix de l'équipe",
      "Valoriser la diversité d'expériences, compétences et perspectives",
      "Choisir un style de leadership approprié", "Établir des rôles et responsabilités clairs"] },
    { n: 4, en: "Engage stakeholders", fr: "Engager les parties prenantes", en_ablers: [
      "Identifier les parties prenantes", "Analyser les parties prenantes",
      "Analyser et adapter la communication à leurs besoins", "Exécuter le plan d'engagement",
      "Optimiser l'alignement besoins / attentes / objectifs du projet",
      "Bâtir la confiance et influencer pour atteindre les objectifs"] },
    { n: 5, en: "Align stakeholder expectations", fr: "Aligner les attentes des parties prenantes", en_ablers: [
      "Catégoriser les parties prenantes", "Identifier leurs attentes",
      "Faciliter des discussions pour aligner les attentes",
      "Organiser et saisir les opportunités de mentorat"] },
    { n: 6, en: "Manage stakeholder expectations", fr: "Gérer les attentes (clients internes et externes)", en_ablers: [
      "Identifier les attentes des clients internes et externes",
      "Aligner et maintenir les résultats sur ces attentes",
      "Surveiller la satisfaction et réagir si nécessaire"] },
    { n: 7, en: "Help ensure knowledge transfer", fr: "Assurer le transfert des connaissances", en_ablers: [
      "Identifier les connaissances critiques pour le projet", "Recueillir les connaissances",
      "Favoriser un environnement propice au transfert"] },
    { n: 8, en: "Plan and manage communication", fr: "Planifier et gérer la communication", en_ablers: [
      "Définir une stratégie de communication", "Promouvoir transparence et collaboration",
      "Établir une boucle de rétroaction", "Comprendre les exigences de reporting",
      "Produire des rapports alignés sur les attentes du sponsor et des parties prenantes",
      "Soutenir les processus de reporting et de gouvernance"] }
  ]},
  PR: { code: "PR", nom: "Process", fr: "Processus", poids: 41, couleur: "#0369a1", taches: [
    { n: 1, en: "Develop an integrated project management plan and plan delivery", fr: "Élaborer le plan de management intégré et planifier la livraison", en_ablers: [
      "Évaluer besoins, complexité et ampleur du projet",
      "Recommander une approche (prédictive, adaptative/agile ou hybride)",
      "Déterminer les informations critiques (ex. durabilité)", "Recommander une stratégie d'exécution",
      "Créer le plan intégré", "Estimer l'effort et les ressources",
      "Évaluer les plans consolidés : dépendances, écarts, valeur métier continue",
      "Maintenir le plan intégré", "Collecter et analyser les données pour décider"] },
    { n: 2, en: "Develop and manage project scope", fr: "Développer et gérer le périmètre", en_ablers: [
      "Définir le périmètre", "Obtenir l'accord des parties prenantes sur le périmètre", "Décomposer le périmètre"] },
    { n: 3, en: "Help ensure value-based delivery", fr: "Assurer une livraison basée sur la valeur", en_ablers: [
      "Identifier les composantes de valeur avec les parties prenantes clés",
      "Prioriser selon la valeur et le feedback", "Évaluer les possibilités de livraison incrémentale",
      "Examiner la valeur métier tout au long du projet",
      "Vérifier qu'un système de mesure des bénéfices existe", "Évaluer les options de livraison pour démontrer la valeur"] },
    { n: 4, en: "Plan and manage resources", fr: "Planifier et gérer les ressources", en_ablers: [
      "Définir et planifier les ressources selon les exigences", "Gérer et optimiser besoins et disponibilité"] },
    { n: 5, en: "Plan and manage procurement", fr: "Planifier et gérer les approvisionnements", en_ablers: [
      "Planifier les approvisionnements", "Exécuter le plan de management des approvisionnements",
      "Choisir les types de contrats", "Évaluer la performance des fournisseurs",
      "Vérifier l'atteinte des objectifs du contrat", "Participer aux négociations",
      "Déterminer une stratégie de négociation", "Gérer fournisseurs et contrats",
      "Planifier et gérer la stratégie d'achat", "Développer une solution de livraison"] },
    { n: 6, en: "Plan and manage finance", fr: "Planifier et gérer les finances", en_ablers: [
      "Analyser les besoins financiers", "Quantifier les risques et les provisions (contingences)",
      "Planifier le suivi des dépenses sur le cycle de vie", "Planifier le reporting financier",
      "Anticiper les difficultés financières", "Surveiller les écarts et travailler avec la gouvernance",
      "Gérer les réserves financières"] },
    { n: 7, en: "Plan and optimize quality of products/deliverables", fr: "Planifier et optimiser la qualité des livrables", en_ablers: [
      "Recueillir les exigences qualité", "Planifier processus et outils qualité",
      "Exécuter le plan qualité", "Assurer la conformité réglementaire",
      "Gérer le coût de la qualité (CoQ) et la durabilité", "Mener des revues qualité continues",
      "Mettre en œuvre l'amélioration continue"] },
    { n: 8, en: "Plan and manage schedule", fr: "Planifier et gérer l'échéancier", en_ablers: [
      "Préparer l'échéancier selon l'approche choisie", "Coordonner avec les autres projets et opérations",
      "Estimer (jalons, dépendances, story points)", "Utiliser benchmarks et données historiques",
      "Créer l'échéancier", "Établir la référence (baseline)", "Exécuter le plan de management de l'échéancier",
      "Analyser les écarts"] },
    { n: 9, en: "Evaluate project status", fr: "Évaluer l'état du projet", en_ablers: [
      "Développer métriques, analyses et rapprochements", "Identifier et adapter les artefacts nécessaires",
      "S'assurer que les artefacts sont créés, revus, mis à jour et documentés",
      "Assurer l'accessibilité des artefacts", "Évaluer l'avancement",
      "Mesurer, analyser et mettre à jour les métriques", "Communiquer l'état du projet",
      "Évaluer en continu l'efficacité de la gestion des artefacts"] },
    { n: 10, en: "Manage project closure", fr: "Gérer la clôture du projet", en_ablers: [
      "Obtenir l'approbation de fin par les parties prenantes",
      "Déterminer les critères de clôture du projet ou de la phase",
      "Valider la préparation au transfert (opérations ou phase suivante)",
      "Conclure : leçons apprises, rétrospectives, achats, finances, ressources"] }
  ]},
  BE: { code: "BE", nom: "Business Environment", fr: "Environnement d'affaires", poids: 26, couleur: "#b45309", taches: [
    { n: 1, en: "Define and establish project governance", fr: "Définir et établir la gouvernance du projet", en_ablers: [
      "Décrire et établir structure, règles, procédures, reporting, éthique et politiques via les OPA",
      "Définir les métriques de succès", "Définir les voies et seuils d'escalade"] },
    { n: 2, en: "Plan and manage project compliance", fr: "Planifier et gérer la conformité", en_ablers: [
      "Confirmer les exigences de conformité (sécurité, santé-sécurité, durabilité, réglementaire)",
      "Classer les catégories de conformité", "Déterminer les menaces à la conformité",
      "Utiliser des méthodes de soutien à la conformité", "Analyser les conséquences d'une non-conformité",
      "Déterminer l'approche et les actions nécessaires", "Mesurer le niveau de conformité"] },
    { n: 3, en: "Manage and control changes", fr: "Gérer et maîtriser les changements", en_ablers: [
      "Exécuter le processus de maîtrise des changements", "Communiquer le statut des changements proposés",
      "Mettre en œuvre les changements approuvés", "Mettre à jour la documentation"] },
    { n: 4, en: "Remove impediments and manage issues", fr: "Lever les obstacles et gérer les problèmes", en_ablers: [
      "Évaluer l'impact des obstacles", "Prioriser et rendre visibles les obstacles",
      "Appliquer une stratégie d'intervention pour les lever/réduire", "Réévaluer en continu",
      "Reconnaître quand un risque devient un problème (issue)", "Collaborer avec les parties concernées pour résoudre"] },
    { n: 5, en: "Plan and manage risk", fr: "Planifier et gérer les risques", en_ablers: [
      "Identifier les risques", "Analyser les risques", "Surveiller et maîtriser les risques",
      "Élaborer le plan de management des risques", "Tenir le registre des risques (ex. sécurité IT faible)",
      "Exécuter le plan (ex. réponses sécurité, risques de durabilité)", "Communiquer l'impact des risques"] },
    { n: 6, en: "Continuous improvement", fr: "Amélioration continue", en_ablers: [
      "Utiliser les leçons apprises", "Maintenir à jour les processus d'amélioration continue", "Mettre à jour les OPA"] },
    { n: 7, en: "Support organizational change", fr: "Accompagner le changement organisationnel", en_ablers: [
      "Évaluer la culture organisationnelle", "Évaluer l'impact du changement organisationnel sur le projet et agir"] },
    { n: 8, en: "Evaluate external business environment changes", fr: "Évaluer les changements de l'environnement externe", en_ablers: [
      "Surveiller l'environnement externe (réglementation, technologie, géopolitique, marché)",
      "Évaluer et prioriser l'impact sur le périmètre / backlog", "Réexaminer en continu"] }
  ]}
};
window.APPROCHES = { P: "Prédictif", A: "Agile", H: "Hybride" };

/* Saisie compacte des questions : [domaine, tâche, approche, énoncé, options, bonne(s) réponse(s), explication, extra]
   - bonne réponse = index (0..3) ; tableau d'index => réponses multiples
   - extra : { fig, cs (id d'étude de cas), k:"x" + items:[[gauche, droite],...] pour l'association } */
window.QB = window.QB || []; window.CASES = window.CASES || {};
window.addQ = function (prefix, exam, list) {
  list.forEach((r, i) => {
    const [d, t, ap, q, o, c, e, x] = r;
    const item = Object.assign({ id: prefix + "-" + String(i + 1).padStart(2, "0"), x: exam, d, t, ap, q, o, c, e, k: Array.isArray(c) ? "m" : "s" }, x || {});
    window.QB.push(item);
  });
};
