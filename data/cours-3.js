/* Formation — Modules 4 à 8 */
window.COURS = window.COURS || [];
(function () {
  const en = window.enablers;
  window.COURS.push({
    id: "m4", icone: "🏛️", titre: "Module 4 — Domaine Business Environment (26 %)",
    resume: "Le domaine qui passe de 8 % à 26 % : gouvernance, conformité, changements, obstacles et problèmes, risques, amélioration continue, changement organisationnel, environnement externe.",
    lecons: [
      { id: "l1", titre: "4.1 Définir et établir la gouvernance du projet (BE1)", quiz: ["BE-1"], html: `${en("BE", 1)}
<p>La gouvernance définit <b>qui décide quoi, comment et avec quel niveau d'autorité</b>. Elle relie le projet à la stratégie et aux règles de l'organisation.</p>
<h2>Les composantes</h2>
<table><tr><th>Élément</th><th>Contenu</th></tr>
<tr><td>Structure</td><td>Sponsor, comité de pilotage (steering committee), CCB, PMO, PO, rôles et responsabilités.</td></tr>
<tr><td>Règles et procédures</td><td>Processus de décision, d'approbation, de changement, de gestion des risques. Issues des <b>OPA</b> (organizational process assets : politiques, modèles, procédures, historique, leçons apprises).</td></tr>
<tr><td>Reporting</td><td>Fréquence, contenu, destinataires (revue de phase, comité mensuel).</td></tr>
<tr><td>Éthique et politiques</td><td>Code de conduite, conflits d'intérêts, conformité.</td></tr>
<tr><td><b>Métriques de succès</b></td><td>Définies au démarrage avec le sponsor : objectifs métier, KPI, critères d'acceptation, bénéfices.</td></tr>
<tr><td><b>Seuils et voies d'escalade</b></td><td>Tolérances (ex. écart de coût &gt; 5 % ou retard &gt; 2 semaines → comité de pilotage) et chemin d'escalade.</td></tr></table>
<h2>OPA et facteurs environnementaux (EEF)</h2>
<ul><li><b>OPA</b> (internes, modifiables par le projet) : processus, modèles, bases de connaissances, leçons apprises.</li>
<li><b>EEF</b> (contraintes que le projet ne contrôle pas) : culture, réglementation, marché, infrastructure, conditions économiques.</li></ul>
<h2>Gouvernance adaptative</h2>
<p>En agile, la gouvernance est plus légère et plus fréquente : revues de sprint, démonstrations, métriques de valeur, décisions déléguées à l'équipe dans un cadre clair. En hybride, les jalons et revues de phase (« stage gates ») coexistent avec les sprints.</p>
<div class="ex"><b>Situation type :</b> un écart de coût de 8 % est détecté alors que la tolérance définie est de 5 %. Réponse attendue : analyser, préparer les options, puis <b>remonter selon la voie d'escalade définie</b> (comité de pilotage). Sous le seuil, le chef de projet gère seul et documente.</div>
<div class="trap">Piège : escalader « tout de suite au sponsor » un problème qui est dans les tolérances du chef de projet est une mauvaise réponse. Ne pas escalader un dépassement de seuil en est une autre.</div>` },
      { id: "l2", titre: "4.2 Planifier et gérer la conformité (BE2)", quiz: ["BE-2"], html: `${en("BE", 2)}
<h2>Catégories de conformité</h2>
<table><tr><th>Catégorie</th><th>Exemples</th></tr>
<tr><td>Réglementaire et légale</td><td>Lois sectorielles (finance, santé, énergie), fiscalité, marchés publics, accessibilité.</td></tr>
<tr><td>Protection des données</td><td>RGPD et lois nationales : consentement, minimisation, droits des personnes, localisation des données.</td></tr>
<tr><td>Sécurité de l'information</td><td>Normes (ISO 27001), contrôle d'accès, chiffrement, tests d'intrusion, gestion des vulnérabilités.</td></tr>
<tr><td>Santé et sécurité au travail</td><td>Équipements de protection, procédures, permis de travail, incidents.</td></tr>
<tr><td>Durabilité / environnement</td><td>Normes environnementales, reporting ESG, émissions, déchets.</td></tr>
<tr><td>Politiques internes</td><td>Code de conduite, achats, sécurité, usage de l'IA.</td></tr>
<tr><td>Normes et certifications</td><td>ISO, normes techniques, licences.</td></tr></table>
<h2>Démarche</h2>
<ol><li><b>Confirmer les exigences</b> avec les experts (juridique, conformité, sécurité, HSE) dès la planification.</li>
<li><b>Classer</b> les exigences et les intégrer au périmètre, aux critères d'acceptation et à la DoD.</li>
<li><b>Identifier les menaces</b> à la conformité (nouveau fournisseur, données transférées à l'étranger, outil d'IA non validé) et les inscrire au registre des risques.</li>
<li><b>Méthodes de soutien :</b> listes de contrôle, audits, revues, formation, contrôles automatisés, matrice de conformité.</li>
<li><b>Analyser les conséquences</b> d'une non-conformité : amendes, arrêt du projet, réputation, responsabilité pénale.</li>
<li><b>Mesurer</b> le niveau de conformité (audits, indicateurs) et corriger.</li></ol>
<div class="key">Une exigence de conformité <b>n'est pas négociable et ne se priorise pas comme une fonctionnalité</b> : elle est obligatoire. En agile, elle entre dans la DoD ou en haut du backlog.</div>
<div class="ex"><b>Situation type :</b> le PO veut reporter les contrôles d'accès à une release ultérieure pour livrer plus vite, alors que l'application traite des données de santé. Réponse attendue : expliquer que c'est une exigence réglementaire obligatoire, impliquer le responsable conformité, et l'intégrer dans la release.</div>` },
      { id: "l3", titre: "4.3 Gérer et maîtriser les changements (BE3)", quiz: ["BE-3"], html: `${en("BE", 3)}
<h2>Le processus en prédictif (à connaître par cœur)</h2>
<ol><li>Une demande de changement est soumise (par écrit). Si elle est verbale, la faire formaliser.</li>
<li>Enregistrer dans le <b>journal des changements</b>.</li>
<li><b>Analyser l'impact</b> sur le périmètre, l'échéancier, les coûts, la qualité, les risques, les ressources et les parties prenantes.</li>
<li>Identifier les options.</li>
<li>Soumettre au <b>CCB</b> (comité de contrôle des changements) ou au décideur défini.</li>
<li>Communiquer la décision (approuvée, rejetée, reportée).</li>
<li>Si approuvée : mettre à jour le plan, les baselines et les documents, puis mettre en œuvre.</li>
<li>Vérifier la mise en œuvre et informer les parties prenantes.</li></ol>
<div class="key">Ordre à retenir : <b>analyser l'impact → options → décision CCB → mise à jour des documents → mise en œuvre → communication</b>. Le chef de projet n'approuve pas seul un changement qui touche une baseline (sauf délégation prévue dans le plan).</div>
<h2>En agile</h2>
<ul><li>Le changement est bienvenu : la demande devient un élément du <b>backlog</b>, que le PO priorise.</li>
<li>On ne change pas le contenu d'un sprint en cours (sauf décision du PO d'annuler le sprint si l'objectif devient obsolète).</li>
<li>Les impacts sur les jalons, budgets ou contrats en hybride passent par la gouvernance.</li></ul>
<h2>Types de changements</h2>
<p>Action corrective (ramener la performance vers le plan), action préventive (éviter un écart futur), réparation de défaut, mise à jour de document.</p>
<div class="trap">Pièges : 1) Mettre en œuvre un changement « petit et gratuit » sans processus = scope creep. 2) Refuser un changement sans l'analyser est aussi une erreur. 3) Le client demande directement un changement à un développeur : le rediriger vers le processus ou vers le PO.</div>` },
      { id: "l4", titre: "4.4 Lever les obstacles et gérer les problèmes (BE4)", quiz: ["BE-4"], html: `${en("BE", 4)}
<h2>Obstacle, problème, risque : les différences</h2>
<table><tr><th>Notion</th><th>Définition</th><th>Outil</th></tr>
<tr><td><b>Risque</b></td><td>Événement incertain futur (menace ou opportunité).</td><td>Registre des risques</td></tr>
<tr><td><b>Problème</b> (issue)</td><td>Événement actuel qui affecte le projet. Souvent un risque qui s'est réalisé.</td><td>Journal des problèmes (issue log) : description, priorité, responsable, échéance, statut.</td></tr>
<tr><td><b>Obstacle</b> (impediment, blocker)</td><td>Ce qui empêche l'équipe d'avancer.</td><td>Daily scrum, tableau des obstacles, radiateur d'information.</td></tr></table>
<h2>Démarche</h2>
<ol><li><b>Évaluer l'impact</b> de l'obstacle (sur l'objectif du sprint, le chemin critique, la valeur).</li>
<li><b>Prioriser et rendre visible</b> (tableau, daily scrum).</li>
<li><b>Intervenir</b> : le Scrum Master ou le chef de projet lève l'obstacle (ou facilite sa levée par l'équipe), négocie avec les autres départements, obtient des ressources.</li>
<li><b>Réévaluer en continu</b>.</li></ol>
<h2>Quand un risque devient un problème</h2>
<ul><li>Si une réponse a été planifiée : <b>appliquer le plan de réponse</b> prévu dans le registre des risques.</li>
<li>Si ce n'était pas un risque identifié : <b>solution de contournement</b> (workaround), puis mise à jour du journal des problèmes et du registre des risques (risques secondaires).</li>
<li><b>Collaborer</b> avec les parties concernées pour résoudre, puis capitaliser (leçons apprises).</li></ul>
<div class="ex"><b>Situation type :</b> lors du daily scrum, un développeur indique qu'il attend depuis 4 jours un accès à l'environnement de test géré par une autre équipe. Réponse attendue : le Scrum Master prend l'obstacle en charge, contacte l'équipe responsable pour le lever et le rend visible. Il ne laisse pas le développeur se débrouiller seul et ne remet pas à la rétrospective.</div>
<div class="trap">Piège : le daily scrum n'est pas une réunion de résolution. On y signale les obstacles ; on les traite juste après avec les personnes concernées.</div>` },
      { id: "l5", titre: "4.5 Planifier et gérer les risques (BE5)", quiz: ["BE-5"], html: `${en("BE", 5)}
<h2>Le cycle</h2>
<ol><li><b>Plan de management des risques :</b> méthodologie, rôles, budget, fréquence, catégories (RBS), échelles de probabilité et d'impact, <b>appétence et seuils de risque</b>.</li>
<li><b>Identifier :</b> brainstorming, entretiens, checklists, analyse SWOT, analyse des hypothèses, Delphi, revue de documents, prompt-lists (PESTLE, TECOP). Formulation : « En raison de [cause], [événement] peut se produire, ce qui entraînerait [effet] ».</li>
<li><b>Analyse qualitative :</b> matrice probabilité × impact, urgence, proximité. Priorisation rapide de tous les risques.</li>
<li><b>Analyse quantitative</b> (risques prioritaires, gros projets) : EMV, arbre de décision, simulation de Monte-Carlo, analyse de sensibilité (diagramme en tornade).</li>
<li><b>Planifier les réponses</b> et nommer un <b>propriétaire</b> pour chaque risque.</li>
<li><b>Mettre en œuvre</b> les réponses.</li>
<li><b>Surveiller :</b> déclencheurs, audits de risques, réévaluation, risques résiduels et secondaires, mise à jour du registre.</li></ol>
<h2>Les stratégies de réponse</h2>
<table><tr><th>Menaces</th><th>Opportunités</th></tr>
<tr><td><b>Escalader</b> (hors de l'autorité du projet)</td><td><b>Escalader</b></td></tr>
<tr><td><b>Éviter</b> (supprimer la cause, changer le plan)</td><td><b>Exploiter</b> (garantir qu'elle se réalise)</td></tr>
<tr><td><b>Transférer</b> (assurance, contrat au prix fixe, garantie)</td><td><b>Partager</b> (partenariat, joint-venture)</td></tr>
<tr><td><b>Atténuer</b> (réduire la probabilité ou l'impact)</td><td><b>Améliorer</b> (augmenter la probabilité ou l'impact)</td></tr>
<tr><td><b>Accepter</b> (active : réserve ; passive : rien)</td><td><b>Accepter</b></td></tr></table>
<ul><li><b>Risque résiduel :</b> ce qui reste après la réponse. <b>Risque secondaire :</b> créé par la réponse elle-même.</li>
<li><b>Plan de repli</b> (fallback) : si la réponse principale échoue. <b>Contournement</b> : réponse non planifiée à un problème.</li>
<li><b>Appétence</b> au risque (ce qu'on est prêt à accepter), <b>tolérance</b>, <b>seuil</b> (niveau mesurable au-delà duquel on agit).</li>
<li>Incertitude, <b>ambiguïté</b> (traiter par l'expérimentation, les prototypes), <b>complexité</b> (traiter par la décomposition, la simulation), <b>volatilité</b> (traiter par les réserves et l'analyse des alternatives).</li></ul>
<h2>Risques en agile</h2>
<p>Itérations courtes = feedback rapide = risque réduit. Outils : spikes (exploration technique timeboxée), backlog ajusté au risque, burndown des risques, discussion des risques au sprint planning et en rétrospective.</p>
<h2>Sécurité et durabilité (ECO 2026)</h2>
<p>L'ECO cite explicitement les <b>risques de sécurité IT</b> (ex. faible sécurité informatique dans le registre) et les <b>risques de durabilité</b> (climat, réglementation environnementale, chaîne d'approvisionnement, impact social). Traite-les comme les autres risques : identification, propriétaire, réponse, suivi.</p>
<p><b>EMV</b> = Σ (probabilité × impact). Menace = valeur négative, opportunité = valeur positive.</p>` },
      { id: "l6", titre: "4.6 Amélioration continue (BE6)", quiz: ["BE-6"], html: `${en("BE", 6)}
<ul><li><b>Leçons apprises</b> : capturées <b>tout au long du projet</b> (registre), pas seulement à la fin. On les consulte au démarrage de chaque projet et de chaque phase.</li>
<li><b>Rétrospective</b> : à la fin de chaque sprint, l'équipe examine ce qui a bien marché, ce qui peut être amélioré, et choisit <b>1 à 3 actions concrètes</b> pour le sprint suivant. Formats : Start/Stop/Continue, voilier, 4L, mad/sad/glad.</li>
<li><b>Méthodes :</b> PDCA, Kaizen (petites améliorations continues), Lean (supprimer les gaspillages : attentes, défauts, surproduction, tâches inutiles, mouvements, stocks, talents inutilisés), Six Sigma, value stream mapping.</li>
<li><b>Mettre à jour les processus</b> d'amélioration continue : si une rétrospective révèle qu'un processus n'est plus adapté, l'équipe le modifie (dans le cadre de la gouvernance).</li>
<li><b>Mettre à jour les OPA</b> : modèles, checklists, bases de connaissances, pour que l'organisation profite de l'expérience.</li></ul>
<div class="ex"><b>Situation type :</b> les mêmes problèmes reviennent de rétrospective en rétrospective. Réponse attendue : vérifier que les actions décidées sont suivies (propriétaire, échéance), en limiter le nombre, et analyser la cause racine. Il n'est pas question de supprimer les rétrospectives.</div>` },
      { id: "l7", titre: "4.7 Accompagner le changement organisationnel (BE7)", quiz: ["BE-7"], html: `${en("BE", 7)}
<p>Le projet change souvent la façon de travailler de l'organisation. Sans adoption, pas de bénéfices.</p>
<h2>Évaluer la culture</h2>
<p>Tolérance au risque, rapport à la hiérarchie, ouverture à l'agilité, historique des changements, distance hiérarchique et individualisme (Hofstede), préparation au changement (readiness assessment).</p>
<h2>Modèles de conduite du changement</h2>
<table><tr><th>Modèle</th><th>Étapes</th></tr>
<tr><td><b>ADKAR</b> (Prosci)</td><td>Awareness (conscience) → Desire (désir) → Knowledge (connaissance) → Ability (capacité) → Reinforcement (renforcement).</td></tr>
<tr><td><b>Kotter (8 étapes)</b></td><td>Créer l'urgence → coalition → vision → communiquer → lever les obstacles → victoires rapides → consolider → ancrer dans la culture.</td></tr>
<tr><td>Lewin</td><td>Décristalliser (unfreeze) → changer → recristalliser (refreeze).</td></tr>
<tr><td>Bridges (transition)</td><td>Fin / zone neutre / nouveau départ : le côté humain et émotionnel.</td></tr>
<tr><td>Satir</td><td>Statu quo → élément étranger → chaos → intégration → nouveau statu quo (la performance baisse d'abord).</td></tr>
<tr><td>Courbe d'adoption (Rogers)</td><td>Innovateurs, adopteurs précoces, majorité précoce, majorité tardive, retardataires.</td></tr></table>
<h2>Actions concrètes</h2>
<ul><li>Impliquer tôt les utilisateurs, identifier des <b>champions</b> ou ambassadeurs.</li>
<li>Formation, communication sur le « pourquoi », support après déploiement.</li>
<li>Traiter la résistance : écouter, comprendre les causes (peur, perte de statut, manque de compétences).</li>
<li><b>Changement organisationnel qui touche le projet</b> (fusion, réorganisation, nouveau sponsor, changement de stratégie) : évaluer l'impact sur le projet et déterminer les actions (mise à jour du business case, des parties prenantes, des priorités).</li></ul>
<div class="ex"><b>Situation type :</b> une réorganisation remplace le sponsor. Réponse attendue : rencontrer rapidement le nouveau sponsor, lui présenter le projet, la charte et le business case, vérifier que les objectifs restent alignés avec ses priorités, et mettre à jour le registre des parties prenantes.</div>` },
      { id: "l8", titre: "4.8 Évaluer les changements de l'environnement externe (BE8)", quiz: ["BE-8"], html: `${en("BE", 8)}
<h2>Que surveiller ?</h2>
<p>Grille <b>PESTLE</b> : Politique (géopolitique, sanctions, élections), Économique (inflation, taux de change, pénuries), Social (attentes des consommateurs, démographie), Technologique (IA, ruptures, obsolescence), Légal (nouvelles lois, normes), Environnemental (climat, réglementation verte).</p>
<h2>Démarche</h2>
<ol><li><b>Veille</b> régulière (experts, juridique, partenaires, sources sectorielles), point permanent à l'ordre du jour.</li>
<li><b>Évaluer et prioriser l'impact</b> sur le périmètre ou le backlog : est-ce obligatoire (nouvelle loi), une opportunité (nouvelle technologie) ou une menace (pénurie) ?</li>
<li>Agir via les processus : demande de changement (prédictif), nouvel élément ou repriorisation du backlog (agile), mise à jour du registre des risques et du business case.</li>
<li><b>Réexaminer en continu</b>.</li></ol>
<div class="ex"><b>Situation type :</b> une nouvelle réglementation sur la protection des données entre en vigueur dans 4 mois et touche le produit en développement. Réponse attendue : évaluer l'impact avec l'expert juridique, créer les éléments de backlog nécessaires ou une demande de changement, et faire prioriser ces exigences obligatoires avant la date d'entrée en vigueur.</div>
<div class="trap">Piège : « attendre que la loi soit appliquée » ou « laisser le client gérer » est passif. Le PMI attend une démarche proactive.</div>` }
    ]
  });

  window.COURS.push({
    id: "m5", icone: "🔄", titre: "Module 5 — Agile et hybride (≈ 60 % des questions)",
    resume: "Manifeste, Scrum, Kanban, XP, Lean, mise à l'échelle, rôles, métriques et modèles hybrides.",
    lecons: [
      { id: "l1", titre: "5.1 Manifeste agile, Scrum et rôles", html: `
<h2>Le Manifeste agile (4 valeurs)</h2>
<ol><li>Les individus et leurs interactions plus que les processus et les outils.</li><li>Des logiciels opérationnels plus qu'une documentation exhaustive.</li><li>La collaboration avec les clients plus que la négociation contractuelle.</li><li>L'adaptation au changement plus que le suivi d'un plan.</li></ol>
<p>12 principes, dont : satisfaire le client par des livraisons rapides et continues, accueillir le changement, livrer souvent, collaboration quotidienne métier-développeurs, équipes motivées, conversation en face à face, logiciel opérationnel = mesure principale de l'avancement, rythme soutenable, excellence technique, simplicité, équipes auto-organisées, ajustements réguliers.</p>
<h2>Scrum</h2>
<table><tr><th>Élément</th><th>Détails</th></tr>
<tr><td><b>Product Owner</b></td><td>Maximise la valeur, gère et ordonne le backlog, accepte ou refuse les éléments terminés. Une seule personne (pas un comité).</td></tr>
<tr><td><b>Scrum Master</b></td><td>Servant leader : coache, facilite, lève les obstacles, protège l'équipe, fait respecter Scrum.</td></tr>
<tr><td><b>Developers</b></td><td>Équipe pluridisciplinaire auto-organisée (≈ 10 personnes au plus), estime et réalise le travail.</td></tr>
<tr><td>Sprint</td><td>1 à 4 semaines, durée constante.</td></tr>
<tr><td>Sprint planning</td><td>Quoi (objectif de sprint, éléments) et comment (tâches). Max 8 h pour 1 mois.</td></tr>
<tr><td>Daily scrum</td><td>15 min, pour les développeurs : progression vers l'objectif, obstacles.</td></tr>
<tr><td>Sprint review</td><td>Démonstration de l'incrément aux parties prenantes, feedback, mise à jour du backlog.</td></tr>
<tr><td>Rétrospective</td><td>L'équipe améliore sa façon de travailler.</td></tr>
<tr><td>Artefacts</td><td>Product backlog (objectif produit), sprint backlog (objectif de sprint), incrément (DoD).</td></tr></table>
<h2>Autres rôles et notions</h2>
<ul><li><b>Chef de projet en agile :</b> souvent servant leader, coordination avec la gouvernance, gestion des parties prenantes, budget, risques, contrats.</li>
<li><b>Équipe stable et dédiée</b> : la vélocité devient prévisible.</li>
<li><b>Spike :</b> recherche timeboxée pour réduire une incertitude technique.</li>
<li><b>Dette technique :</b> raccourcis qui ralentiront plus tard ; à rembourser via le backlog (refactoring).</li>
<li><b>Sprint 0 / itération 0 :</b> mise en place (environnement, architecture, backlog initial).</li>
<li><b>Annulation de sprint :</b> seul le PO peut l'annuler, si l'objectif devient obsolète.</li></ul>` },
      { id: "l2", titre: "5.2 Kanban, Lean, XP et mise à l'échelle", html: `
<h2>Kanban</h2>
<ul><li>Visualiser le flux, <b>limiter le travail en cours (WIP)</b>, gérer le flux, rendre les règles explicites, boucles de feedback, s'améliorer collectivement.</li>
<li>Système en flux tiré (pull) : on prend un nouvel élément seulement quand il y a de la capacité.</li>
<li>Limite WIP atteinte : <b>aider à terminer</b> les éléments en cours plutôt que d'en commencer d'autres.</li>
<li>Métriques : <b>lead time</b> (de la demande à la livraison), <b>cycle time</b> (du début du travail à la fin), <b>débit</b> (throughput), CFD.</li>
<li>Loi de Little : <span class="formula">cycle time = WIP / débit</span>.</li></ul>
<h2>Lean</h2>
<p>Éliminer les gaspillages, amplifier l'apprentissage, décider le plus tard possible, livrer vite, responsabiliser l'équipe, intégrer la qualité, optimiser l'ensemble. Value stream mapping : repérer les étapes sans valeur ajoutée et les attentes.</p>
<h2>eXtreme Programming (XP)</h2>
<p>Pair programming, <b>TDD</b> (tests écrits avant le code), intégration continue, refactoring, petites releases, conception simple, propriété collective du code, rythme soutenable, client sur site, standards de code, métaphore du système.</p>
<h2>Autres cadres</h2>
<ul><li><b>Scrumban :</b> Scrum avec flux Kanban et limites WIP.</li>
<li><b>Scrum of Scrums :</b> coordination de plusieurs équipes (un représentant par équipe).</li>
<li><b>SAFe :</b> Agile Release Train, PI Planning (planification de l'incrément de programme), portefeuille Lean.</li>
<li><b>LeSS, Disciplined Agile (DA)</b>, <b>DSDM</b> (priorisation MoSCoW, délais et coûts fixes), <b>Crystal</b> (selon la taille et la criticité), <b>FDD</b> (développement par fonctionnalités).</li></ul>` },
      { id: "l3", titre: "5.3 Modèles hybrides et transition vers l'agile", html: `
<h2>Les formes d'hybride</h2>
<table><tr><th>Modèle</th><th>Exemple</th></tr>
<tr><td>Prédictif puis agile</td><td>Infrastructure et matériel en cascade, puis développement logiciel en sprints.</td></tr>
<tr><td>Agile dans un cadre prédictif</td><td>Gouvernance par jalons et budget annuel, exécution en sprints.</td></tr>
<tr><td>En parallèle</td><td>Construction d'un bâtiment (prédictif) et application pour ses occupants (agile).</td></tr>
<tr><td>Agile avec éléments prédictifs</td><td>Équipe Scrum avec une validation réglementaire formelle avant mise en production.</td></tr></table>
<h2>Introduire l'agile dans une organisation</h2>
<ul><li>Évaluer la culture et la préparation (« agile suitability filter » : adhésion, confiance, pouvoir de décision de l'équipe, taille, expérience, accès au client, criticité, contraintes réglementaires).</li>
<li>Commencer par un <b>projet pilote</b>, former, coacher, montrer des résultats.</li>
<li>Gérer la résistance du management habitué aux rapports prédictifs : radiateurs d'information, démonstrations régulières, métriques de valeur.</li></ul>
<h2>Les réflexes agiles les plus testés</h2>
<ol><li>Nouvelle demande pendant le sprint → au PO, dans le backlog.</li>
<li>Désaccord sur une priorité → le PO décide.</li>
<li>L'équipe ne termine pas ses engagements → rétrospective, taille des stories, WIP, obstacles. Pas d'heures supplémentaires imposées.</li>
<li>Un membre domine les discussions ou ne participe pas → coaching individuel, puis règles d'équipe.</li>
<li>Le management veut un rapport détaillé → burnup ou burndown, tableau de bord, invitation à la sprint review.</li>
<li>Estimation contestée par le management → les estimations appartiennent à l'équipe ; expliquer, utiliser les données de vélocité.</li>
<li>Le PO n'est pas disponible → expliquer l'impact sur la valeur et demander un PO disponible ou un délégué ayant autorité.</li></ol>` }
    ]
  });

  window.COURS.push({
    id: "m6", icone: "🧮", titre: "Module 6 — Formules et calculs",
    resume: "EVM complet, PERT, chemin critique, communication, analyse financière, EMV et arbres de décision, avec exemples chiffrés.",
    lecons: [
      { id: "l1", titre: "6.1 Valeur acquise (EVM) et prévisions", html: `
<table><tr><th>Sigle</th><th>Nom</th><th>Formule</th><th>Interprétation</th></tr>
<tr><td>PV</td><td>Valeur planifiée</td><td>Budget du travail prévu à date</td><td></td></tr>
<tr><td>EV</td><td>Valeur acquise</td><td>% réellement achevé × BAC</td><td>Valeur du travail réalisé</td></tr>
<tr><td>AC</td><td>Coût réel</td><td>Ce qui a été dépensé</td><td></td></tr>
<tr><td>BAC</td><td>Budget à l'achèvement</td><td>Budget total (baseline)</td><td></td></tr>
<tr><td><b>SV</b></td><td>Écart de délai</td><td class="formula">EV − PV</td><td>&lt; 0 : en retard</td></tr>
<tr><td><b>CV</b></td><td>Écart de coût</td><td class="formula">EV − AC</td><td>&lt; 0 : dépassement</td></tr>
<tr><td><b>SPI</b></td><td>Indice de performance des délais</td><td class="formula">EV / PV</td><td>&lt; 1 : en retard</td></tr>
<tr><td><b>CPI</b></td><td>Indice de performance des coûts</td><td class="formula">EV / AC</td><td>&lt; 1 : dépassement</td></tr>
<tr><td><b>EAC</b></td><td>Estimation à l'achèvement</td><td class="formula">BAC / CPI</td><td>Si la performance actuelle continue (cas le plus fréquent)</td></tr>
<tr><td></td><td></td><td class="formula">AC + (BAC − EV)</td><td>Si l'écart était ponctuel (le reste au taux prévu)</td></tr>
<tr><td></td><td></td><td class="formula">AC + (BAC − EV) / (CPI × SPI)</td><td>Si délai et coûts influencent la suite</td></tr>
<tr><td></td><td></td><td class="formula">AC + ETC ascendante</td><td>L'estimation initiale n'est plus valable</td></tr>
<tr><td><b>ETC</b></td><td>Reste à faire</td><td class="formula">EAC − AC</td><td></td></tr>
<tr><td><b>VAC</b></td><td>Écart à l'achèvement</td><td class="formula">BAC − EAC</td><td>&lt; 0 : on finira en dépassement</td></tr>
<tr><td><b>TCPI</b></td><td>Indice de performance pour achever</td><td class="formula">(BAC − EV) / (BAC − AC)</td><td>&gt; 1 : il faudra être plus efficace. Avec EAC : (BAC − EV) / (EAC − AC)</td></tr></table>
<div class="ex"><b>Exemple :</b> BAC = 200 000 €. À mi-parcours prévu (PV = 100 000 €), 40 % sont réalisés et 90 000 € dépensés.<br>
EV = 0,4 × 200 000 = 80 000. SV = 80 000 − 100 000 = −20 000 (retard). CV = 80 000 − 90 000 = −10 000 (dépassement).<br>
SPI = 0,80. CPI = 0,89. EAC = 200 000 / 0,889 ≈ 225 000 €. ETC ≈ 135 000 €. VAC ≈ −25 000 €. TCPI = 120 000 / 110 000 ≈ 1,09.</div>
<div class="tip">Moyen mnémotechnique : <b>tout commence par EV</b>. Écart = EV moins quelque chose ; indice = EV divisé par quelque chose. Négatif ou inférieur à 1 = mauvais.</div>
<h2>EVM en agile</h2>
<p>% achevé = points terminés / points prévus pour la release. Ex. : release de 300 points, budget 600 000 €, après 4 sprints sur 10 prévus : 100 points faits, 260 000 € dépensés. PV = 4/10 × 600 000 = 240 000 ; EV = 100/300 × 600 000 = 200 000 ; SPI = 0,83 ; CPI = 0,77.</p>` },
      { id: "l2", titre: "6.2 Échéancier, communication, finances et risques", html: `
<h2>Estimations</h2>
<table><tr><th>Formule</th><th>Calcul</th></tr>
<tr><td>PERT (bêta)</td><td class="formula">E = (O + 4M + P) / 6 ; σ = (P − O) / 6</td></tr>
<tr><td>Triangulaire</td><td class="formula">E = (O + M + P) / 3</td></tr>
<tr><td>Intervalles de confiance</td><td>±1σ ≈ 68,3 % · ±2σ ≈ 95,5 % · ±3σ ≈ 99,7 %</td></tr></table>
<div class="ex">O = 4 j, M = 6 j, P = 14 j → E = (4 + 24 + 14) / 6 = 7 j ; σ = 10/6 ≈ 1,67 j. Avec 95 % de confiance : entre 3,7 et 10,3 j.</div>
<h2>Chemin critique : exemple</h2>
<table><tr><th>Activité</th><th>Durée</th><th>Prédécesseur</th></tr><tr><td>A</td><td>3</td><td>—</td></tr><tr><td>B</td><td>5</td><td>A</td></tr><tr><td>C</td><td>2</td><td>A</td></tr><tr><td>D</td><td>4</td><td>B, C</td></tr></table>
<p>Chemins : A-B-D = 12 ; A-C-D = 9. Chemin critique = <b>A-B-D (12 jours)</b>. Marge de C = 12 − 9 = 3 jours.</p>
<h2>Communication</h2>
<p class="formula">Canaux = N (N − 1) / 2</p><p>Ajout de personnes : calculer les deux valeurs et faire la différence (ex. 10 → 15 personnes : 45 → 105, soit +60).</p>
<h2>Indicateurs financiers</h2>
<table><tr><th>Indicateur</th><th>Règle</th></tr>
<tr><td>VAN (NPV)</td><td>Somme des flux actualisés − investissement. <b>Choisir la plus élevée</b> (positive). La durée est déjà intégrée.</td></tr>
<tr><td>Valeur actuelle</td><td class="formula">PV = FV / (1 + r)^n</td></tr>
<tr><td>TRI (IRR)</td><td>Taux pour lequel VAN = 0. <b>Le plus élevé</b> est le meilleur.</td></tr>
<tr><td>Délai de récupération (payback)</td><td>Temps pour récupérer l'investissement. <b>Le plus court</b> est le meilleur (ignore la valeur temps de l'argent).</td></tr>
<tr><td>ROI</td><td class="formula">(Gain − Coût) / Coût</td></tr>
<tr><td>BCR (rapport bénéfices/coûts)</td><td>&gt; 1 : bénéfices supérieurs aux coûts.</td></tr>
<tr><td>Coût d'opportunité</td><td>Valeur du projet <b>non retenu</b> (on choisit A à 300 k€ plutôt que B à 250 k€ : coût d'opportunité = 250 k€).</td></tr>
<tr><td>Amortissement linéaire</td><td>(Coût − Valeur résiduelle) / Durée de vie</td></tr></table>
<h2>Risques</h2>
<p><b>EMV</b> = Σ (P × impact). Exemple : risque de 30 % de perdre 50 000 € = −15 000 € ; opportunité de 20 % de gagner 40 000 € = +8 000 € ; EMV total = −7 000 € → réserve pour aléas de 7 000 € (si ce sont les seuls risques).</p>
<p><b>Arbre de décision :</b> pour chaque option, valeur = coût de l'option + Σ (P × résultat), puis choisir la meilleure valeur.</p>
<div class="ex">Option A : construire (coût 100 k€), 60 % de chances de forte demande (gain 300 k€), 40 % de faible demande (gain 80 k€). Valeur = −100 + 0,6×300 + 0,4×80 = −100 + 180 + 32 = <b>112 k€</b>. Option B : améliorer (coût 40 k€), 60 % → 180 k€, 40 % → 60 k€. Valeur = −40 + 108 + 24 = <b>92 k€</b>. On choisit A.</div>
<h2>Autres</h2>
<ul><li>Contrat FPIF : PTA = (plafond − cible) / part acheteur + coût cible. Honoraires réels = honoraires cibles + (coût cible − coût réel) × part du vendeur.</li>
<li>Agile : sprints restants = points restants / vélocité moyenne. Loi de Little : cycle time = WIP / débit.</li>
<li>Qualité : règle des 7 points, ±3σ pour les limites de contrôle. Six Sigma = 3,4 défauts par million.</li></ul>` }
    ]
  });

  window.COURS.push({
    id: "m7", icone: "🤖", titre: "Module 7 — IA, données, durabilité et sécurité",
    resume: "Les tendances que le PMI a intégrées aux scénarios de l'examen 2026.",
    lecons: [
      { id: "l1", titre: "7.1 L'IA dans la gestion de projet", html: `
<p>L'ECO 2026 précise que l'IA et la durabilité ont servi d'intrants à l'analyse du métier. L'IA n'est pas un domaine séparé : elle apparaît <b>dans le contexte</b> des questions (outil de planification, prévision, analyse des risques, rédaction de rapports, projet de déploiement d'une solution d'IA).</p>
<h2>Usages légitimes</h2>
<ul><li>Analyse de données et prévisions (délais, coûts, risques), détection d'anomalies.</li>
<li>Rédaction de comptes rendus, synthèses, premières versions de documents.</li>
<li>Recherche dans la base de connaissances et les leçons apprises.</li>
<li>Automatisation de tâches répétitives (reporting, planification de réunions).</li>
<li>Aide à l'identification des risques et des parties prenantes.</li></ul>
<h2>Principes de comportement attendus</h2>
<table><tr><th>Principe</th><th>Comportement</th></tr>
<tr><td>Responsabilité humaine</td><td>Le chef de projet reste <b>responsable des décisions</b>. L'IA aide, elle ne décide pas.</td></tr>
<tr><td>Vérification</td><td>Contrôler les résultats (erreurs, inventions dites hallucinations, biais) avant de les utiliser ou de les communiquer.</td></tr>
<tr><td>Confidentialité et données</td><td>Ne pas saisir de données confidentielles ou personnelles dans un outil non approuvé. Respecter les politiques de l'organisation et la réglementation.</td></tr>
<tr><td>Transparence</td><td>Indiquer quand un contenu ou une analyse a été produit avec l'IA si la politique l'exige.</td></tr>
<tr><td>Équité et biais</td><td>Vérifier que les données d'entraînement ou les résultats ne discriminent pas.</td></tr>
<tr><td>Gouvernance</td><td>Utiliser les outils approuvés. Pour un projet d'IA : comité d'éthique, conformité, explicabilité, gestion des données.</td></tr>
<tr><td>Accompagnement</td><td>Former l'équipe, gérer les craintes (perte d'emploi), conduite du changement.</td></tr></table>
<div class="ex"><b>Situation type :</b> un membre de l'équipe a utilisé un assistant d'IA public pour analyser le contrat d'un client, en y collant le contrat complet. Réponse attendue : arrêter cette pratique, évaluer l'exposition des données avec le responsable sécurité ou conformité selon la politique, rappeler les règles d'usage des outils approuvés et capitaliser (leçon apprise, formation).</div>
<div class="ex"><b>Situation type :</b> l'outil de prévision par IA annonce un retard de 3 semaines alors que l'équipe pense être dans les temps. Réponse attendue : analyser les données et hypothèses du modèle avec l'équipe, comparer avec les indicateurs (SPI, vélocité) avant de communiquer ou de décider. Ne pas ignorer l'alerte, ne pas la suivre aveuglément.</div>
<h2>Projets d'IA : spécificités</h2>
<p>Forte incertitude (approche adaptative, expérimentations, PoC), qualité et disponibilité des données comme risque majeur, exigences de conformité (réglementations sur l'IA, protection des données), surveillance après déploiement (dérive du modèle), adoption par les utilisateurs.</p>` },
      { id: "l2", titre: "7.2 Durabilité, sécurité de l'information et décisions fondées sur les données", html: `
<h2>Durabilité (principe PMBOK 8 n° 5)</h2>
<ul><li><b>Triple bilan</b> (People, Planet, Profit) : impacts sociaux, environnementaux et économiques.</li>
<li>Intégrer la durabilité : exigences du plan (PR1), qualité et CoQ (PR7), critères d'achat (PR5), risques (BE5), conformité (BE2).</li>
<li>Coût sur tout le cycle de vie (fabrication, exploitation, fin de vie), pas seulement le coût du projet.</li>
<li>Exemples : critère carbone dans la sélection des fournisseurs, matériaux recyclables, réduction des déplacements, réutilisation, accessibilité, emploi local.</li></ul>
<h2>Sécurité de l'information</h2>
<ul><li>Exigences de sécurité dès la conception (<i>security by design</i>), dans la DoD et les critères d'acceptation.</li>
<li>Risques typiques : faible sécurité IT, fuite de données, accès non autorisés, fournisseur non sécurisé, outils non approuvés.</li>
<li>Réponses : contrôles d'accès, chiffrement, audits et tests d'intrusion, clauses contractuelles, formation.</li>
<li>Incident de sécurité : appliquer la procédure de réponse aux incidents de l'organisation, impliquer l'équipe sécurité, documenter.</li></ul>
<h2>Décisions fondées sur les données</h2>
<ul><li>Collecter des données fiables (sources, qualité, fréquence), analyser (tendances, causes, prévisions), décider, documenter.</li>
<li>Outils : tableaux de bord, analyse de tendance, analyse des écarts, analyse de scénarios (what-if), simulation.</li>
<li>Se méfier des biais (confirmation, ancrage) et des données incomplètes.</li></ul>` }
    ]
  });

  window.COURS.push({
    id: "m8", icone: "🏁", titre: "Module 8 — Stratégie des derniers jours et jour J",
    resume: "Comment utiliser les examens blancs, la dernière semaine, la veille et le jour de l'examen.",
    lecons: [
      { id: "l1", titre: "8.1 Exploiter les examens blancs et le jour J", html: `
<h2>Utiliser les examens blancs</h2>
<ul><li>Fais-les dans les <b>conditions réelles</b> : 240 minutes, pauses, sans interruption, sans notes.</li>
<li>Passe <b>autant de temps sur la correction</b> que sur l'examen : pour chaque erreur, identifie le réflexe PMI manqué.</li>
<li>Classe tes erreurs : connaissance manquante, mauvaise lecture (« FIRST », « NOT »), mauvais réflexe (escalade trop rapide, action avant analyse).</li>
<li>Rejoue le <b>carnet d'erreurs</b> jusqu'à le vider.</li>
<li>Objectif : <b>≥ 75 %</b> sur deux examens complets, avec aucun domaine sous 65 %.</li></ul>
<h2>La dernière semaine</h2>
<ul><li>Pas de nouveau contenu lourd. Révise les formules, les flashcards, le PMP Mindset et le carnet d'erreurs.</li>
<li>Vérifie ta convocation, ta pièce d'identité (nom identique à celui du compte PMI) et l'adresse du centre ou les prérequis techniques en ligne (OnVue).</li>
<li>La veille : relecture légère, sommeil. Pas d'examen blanc.</li></ul>
<h2>Le jour J</h2>
<ul><li>Arrive 30 minutes en avance. Utilise le tutoriel (il ne compte pas dans le temps) pour te familiariser avec l'interface.</li>
<li><b>Section études de cas</b> : lis les questions avant le scénario, marque les hésitations et <b>relis-les avant la pause</b>, car tu ne pourras plus y revenir.</li>
<li>Prends <b>les deux pauses</b> : eau, mouvement, respiration.</li>
<li>Rythme : ≈ 80 s par question. Si tu bloques plus de 2 minutes, choisis la meilleure réponse provisoire, marque-la et avance.</li>
<li>Réponds à toutes les questions.</li>
<li>Gère le stress : 10 questions sont des « pretest » non notées. Une question très bizarre en fait peut-être partie : ne te laisse pas déstabiliser.</li></ul>
<div class="key"><b>Les 10 phrases à te répéter :</b> 1) Analyser avant d'agir. 2) Parler en privé d'abord. 3) Collaborer. 4) Servant leader. 5) Le PO priorise. 6) Changement = processus. 7) La valeur d'abord. 8) Risque = registre, problème = issue log. 9) Respecter la gouvernance et les seuils. 10) La conformité n'est pas négociable.</div>` }
    ]
  });
})();
