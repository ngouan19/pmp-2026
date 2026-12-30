/* Formation — Modules 0 et 1 */
window.COURS = window.COURS || [];
(function () {
  const E = window.ECO;
  const tableECO = ["P", "PR", "BE"].map(d => `<h3>Domaine ${d === "P" ? "I" : d === "PR" ? "II" : "III"} — ${E[d].nom} (${E[d].poids} %) · ${E[d].taches.length} tâches</h3>
    <table><tr><th>#</th><th>Tâche (FR)</th><th>Intitulé officiel</th></tr>${E[d].taches.map(t => `<tr><td>${t.n}</td><td>${t.fr}</td><td><i>${t.en}</i></td></tr>`).join("")}</table>`).join("");

  window.COURS.push({
    id: "m0", icone: "🎯", titre: "Module 0 — Le nouvel examen PMP 2026",
    resume: "Format officiel, les 26 tâches de l'ECO, ce qui change par rapport à 2021, le PMP Mindset et la méthode de résolution.",
    lecons: [
      { id: "l1", titre: "0.1 Ce qui a changé le 9 juillet 2026", html: `
<p>Ton examen du <b>25 janvier 2027</b> se passe sous le <b>nouvel Examination Content Outline (ECO) de juillet 2026</b>. C'est ce document, pas le PMBOK, qui définit ce qui est évalué. Le PMI le dit lui-même : l'examen « n'est écrit d'après aucun texte unique » et il existe des « différences notables » entre l'ECO et le PMBOK Guide.</p>
<h2>Le format officiel</h2>
<table><tr><th>Élément</th><th>ECO 2021 (ce que tu as révisé)</th><th>ECO juillet 2026 (ton examen)</th></tr>
<tr><td>Questions</td><td>180 (175 notées + 5 pretest)</td><td><b>180 (170 notées + 10 pretest non notées)</b></td></tr>
<tr><td>Durée</td><td>230 min</td><td><b>240 min</b> (≈ 80 s par question)</td></tr>
<tr><td>Pauses</td><td>2 × 10 min (après Q60 et Q120)</td><td><b>2 × 10 min : la 1re après la section études de cas, la 2e vers le milieu des questions indépendantes</b></td></tr>
<tr><td>People</td><td>42 %</td><td><b>33 %</b> (8 tâches)</td></tr>
<tr><td>Process</td><td>50 %</td><td><b>41 %</b> (10 tâches)</td></tr>
<tr><td>Business Environment</td><td>8 %</td><td><b>26 %</b> (8 tâches) ← le grand changement</td></tr>
<tr><td>Nombre de tâches</td><td>35</td><td><b>26</b></td></tr>
<tr><td>Approches</td><td>≈ 50 % prédictif / 50 % agile-hybride</td><td><b>≈ 40 % prédictif / 60 % agile et hybride</b></td></tr>
<tr><td>Types de questions</td><td>QCM, réponses multiples, association, hotspot, texte à trous</td><td>+ <b>Études de cas (NOUVEAU)</b> et <b>questions graphiques (NOUVEAU)</b>, association enrichie, point-and-click, liste déroulante</td></tr></table>
<div class="key"><b>À retenir :</b> environ 26 % des questions (≈ 44 notées) portent désormais sur la gouvernance, la conformité, les changements, les problèmes, les risques, l'amélioration continue, le changement organisationnel et l'environnement externe. Les risques et la maîtrise des changements sont passés de Process à Business Environment.</div>
<h2>Ce qui est déplacé ou nouveau</h2>
<ul>
<li><b>Déplacés de Process vers Business Environment :</b> gestion des changements, obstacles et problèmes, risques.</li>
<li><b>Déplacés vers People :</b> engagement des parties prenantes et communication.</li>
<li><b>Nouvelles tâches :</b> Aligner les attentes (P5), Gérer les attentes des clients (P6), Transfert de connaissances (P7), Livraison basée sur la valeur (PR3), Finances (PR6), Gouvernance (BE1), Conformité (BE2), Changement organisationnel (BE7), Environnement externe (BE8).</li>
<li><b>Thèmes transverses intégrés dans les scénarios :</b> intelligence artificielle, durabilité, sécurité de l'information, données, valeur. Ce ne sont pas des domaines séparés : ils apparaissent dans le contexte des questions.</li>
<li><b>Nouvelle définition du succès</b> (étude PMI <i>Maximizing Project Success</i>) : un projet réussi est un projet qui a délivré une <b>valeur qui valait l'effort et la dépense</b>, au-delà du triptyque délai-coût-périmètre.</li></ul>
<h2>Les règles du jour J</h2>
<ul><li>En centre Pearson VUE (recommandé) ou en ligne (OnVue). En ligne, on peut te redemander ta pièce d'identité après chaque pause.</li>
<li><b>Après le début d'une pause, tu ne peux plus revenir aux questions de la section précédente.</b> Relis tes questions marquées avant chaque pause.</li>
<li>Le tutoriel et l'enquête de fin ne comptent pas dans les 240 minutes.</li>
<li>3 tentatives maximum par année d'éligibilité.</li></ul>
<div class="tip">Le PMI ne publie pas de note de passage. Le résultat est donné par domaine (Above Target, Target, Below Target, Needs Improvement). Sur des examens blancs de bonne qualité, <b>≥ 75 % de façon régulière</b> est un bon signal de préparation.</div>` },
      { id: "l2", titre: "0.2 Les 26 tâches officielles de l'ECO", quiz: [], html: `
<p>Chaque examen couvre <b>toutes les tâches</b> de chaque domaine. Les « enablers » listés dans chaque leçon des modules 2, 3 et 4 sont des exemples officiels du travail attendu : ce sont les comportements que les questions mettent en scène.</p>
${tableECO}
<div class="key">Méthode : pour chaque tâche, sache répondre à trois questions. 1) Que fait concrètement le chef de projet ? 2) Quel artefact ou outil utilise-t-il ? 3) Quel est le premier réflexe attendu par le PMI ?</div>` },
      { id: "l3", titre: "0.3 Le PMP Mindset : 25 réflexes qui rapportent des points", html: `
<p>L'examen ne teste pas ce que tu ferais dans ton entreprise, mais ce que ferait <b>un chef de projet idéal selon le PMI</b>. Ces réflexes départagent presque toutes les questions difficiles.</p>
<h2>Réflexes de comportement</h2>
<ol>
<li><b>Analyser avant d'agir.</b> Face à un problème, la première étape est presque toujours d'évaluer l'impact, d'en trouver la cause racine ou de consulter les artefacts (registre des risques, plan, contrat, backlog).</li>
<li><b>Résoudre au niveau le plus bas possible.</b> Le chef de projet gère d'abord lui-même ou avec l'équipe. Il escalade seulement quand c'est hors de son autorité ou au-delà des seuils de tolérance définis.</li>
<li><b>Parler directement et en privé</b> à la personne concernée (conflit, comportement, sous-performance) avant d'impliquer la hiérarchie ou les RH.</li>
<li><b>Collaborer, ne pas imposer.</b> Le mode de résolution préféré est la collaboration et la résolution de problème. Forcer n'est correct qu'en cas d'urgence (sécurité, conformité, légalité).</li>
<li><b>Servant leadership en agile :</b> l'équipe s'auto-organise. Le chef de projet ou le Scrum Master facilite, coache, lève les obstacles et protège l'équipe. Il ne fait pas d'affectations de tâches.</li>
<li><b>Le Product Owner priorise le backlog.</b> Toute nouvelle demande va au PO ou dans le backlog, jamais directement à l'équipe pendant le sprint.</li>
<li><b>Aucun changement sans processus.</b> En prédictif : demande de changement → analyse d'impact → décision (CCB) → mise à jour des documents → communication. En agile : le changement entre dans le backlog et le PO le priorise.</li>
<li><b>La valeur avant tout.</b> On priorise ce qui apporte le plus de valeur métier et on vérifie que les bénéfices sont mesurés.</li>
<li><b>Les risques sont gérés de façon proactive.</b> Un risque identifié va dans le registre. Un risque qui se réalise devient un problème (issue) : on applique la réponse prévue (ou une solution de contournement) et on met à jour le journal des problèmes.</li>
<li><b>Éthique PMI : responsabilité, respect, équité, honnêteté.</b> On ne cache rien, on ne falsifie rien, on déclare les conflits d'intérêts et on respecte la loi et la propriété intellectuelle.</li>
</ol>
<h2>Réflexes de lecture</h2>
<ol start="11">
<li>Repérer <b>l'approche</b> (prédictif, agile, hybride) : la bonne réponse doit être cohérente avec le cadre du scénario.</li>
<li>Repérer <b>la phase</b> (démarrage, planification, exécution, clôture) : on ne fait pas un WBS pendant la clôture.</li>
<li>Repérer les mots <b>« FIRST » / « NEXT » / « BEST » / « MOST »</b> (en premier, ensuite, meilleur). Plusieurs réponses peuvent être justes, une seule respecte la séquence.</li>
<li>Se méfier des réponses <b>extrêmes</b> : « ignorer », « refuser catégoriquement », « renvoyer immédiatement », « escalader directement au sponsor ».</li>
<li>Se méfier des réponses qui font <b>le travail à la place de l'équipe ou du PO</b>.</li>
<li>Se méfier des réponses qui <b>contournent la gouvernance</b> : modifier la baseline seul, accepter un changement « informel », payer sans avenant.</li>
<li>Entre deux bonnes réponses, choisir celle qui est <b>la plus proactive et la plus collaborative</b>.</li>
<li>Le <b>sponsor</b> finance, soutient, arbitre les décisions qui dépassent l'autorité du chef de projet et défend le business case. On ne le sollicite pas pour un problème que le chef de projet peut régler.</li>
<li>Les <b>leçons apprises</b> se capturent tout au long du projet, pas seulement à la fin.</li>
<li>Une <b>clôture</b> exige l'acceptation formelle, le transfert, la clôture des contrats, l'archivage et la libération des ressources.</li>
</ol>
<h2>Nouveaux réflexes ECO 2026</h2>
<ol start="21">
<li><b>Gouvernance :</b> connaître les seuils et les voies d'escalade. Une décision qui dépasse les seuils suit la voie définie.</li>
<li><b>Conformité :</b> une exigence légale, de sécurité, de santé ou de protection des données n'est jamais négociable. On l'intègre au périmètre et on mesure la conformité.</li>
<li><b>Environnement externe :</b> une nouvelle réglementation, une rupture technologique ou un événement géopolitique impose d'évaluer l'impact sur le périmètre ou le backlog, puis de suivre le processus de changement.</li>
<li><b>Changement organisationnel :</b> évaluer la culture et la préparation au changement. Accompagner les utilisateurs (formation, communication, champions) pour que les bénéfices se réalisent.</li>
<li><b>IA et données :</b> l'IA aide à analyser et à décider, mais <b>le chef de projet reste responsable</b>. On vérifie les résultats, on protège les données confidentielles et on respecte les politiques de l'organisation.</li>
</ol>
<div class="trap"><b>Piège n° 1 de l'examen :</b> la réponse « techniquement efficace » qui contourne le processus (ex. : accepter une petite demande du client directement pour lui faire plaisir = <i>gold plating</i> / <i>scope creep</i>).</div>` },
      { id: "l4", titre: "0.4 Méthode de résolution, études de cas et questions graphiques", html: `
<h2>La méthode en 5 étapes (≈ 80 secondes)</h2>
<ol><li><b>Lire la dernière phrase d'abord :</b> que demande-t-on ? (première action, meilleure approche, cause probable…)</li>
<li><b>Identifier le contexte :</b> approche, phase, rôle (es-tu chef de projet, Scrum Master, membre du PMO ?), contrainte principale.</li>
<li><b>Repérer le vrai problème :</b> souvent caché derrière un détail (un conflit qui est en fait un problème de rôles, un retard qui vient d'une partie prenante non identifiée…).</li>
<li><b>Éliminer 2 réponses :</b> les extrêmes, les non-PMI (escalade immédiate, ignorer, sanctionner) et celles qui sont hors de l'approche.</li>
<li><b>Départager les 2 restantes</b> avec la séquence : analyser → planifier → agir → contrôler. Si l'une suppose une analyse non encore faite, c'est l'autre qui est première.</li></ol>
<h2>Les études de cas (NOUVEAU)</h2>
<p>Un scénario détaillé (entreprise, projet, décision), parfois avec tableaux ou graphiques, suivi d'<b>une série de questions</b>. Elles ouvrent l'examen et se terminent par la 1re pause.</p>
<div class="tip"><b>Technique :</b> lis d'abord les questions de la série, puis le scénario avec un objectif. Note mentalement les acteurs, les contraintes (date, budget, réglementation) et l'approche. Chaque question reste <b>indépendante</b> : une erreur sur l'une ne fausse pas les suivantes.</div>
<h2>Les questions graphiques (NOUVEAU)</h2>
<p>Elles demandent d'interpréter un visuel. Les visuels les plus probables :</p>
<table><tr><th>Visuel</th><th>Ce qu'il faut savoir lire</th></tr>
<tr><td>Burndown / burnup</td><td>Courbe réelle au-dessus de l'idéal = retard (burndown). Ligne plate = aucun travail terminé ou obstacle. Hausse du total en burnup = ajout de périmètre.</td></tr>
<tr><td>Diagramme de flux cumulé (CFD)</td><td>Une bande qui s'élargit = goulot d'étranglement. Largeur horizontale = délai de traversée (lead time). Hauteur verticale = travail en cours (WIP).</td></tr>
<tr><td>Courbe en S / EVM</td><td>EV &lt; PV = retard. EV &lt; AC = dépassement de coût.</td></tr>
<tr><td>Carte de contrôle</td><td>Point hors limites (UCL/LCL) ou <b>7 points consécutifs</b> du même côté de la moyenne = processus hors contrôle → enquêter.</td></tr>
<tr><td>Pareto</td><td>Traiter d'abord les 20 % de causes qui produisent 80 % des défauts.</td></tr>
<tr><td>Grille pouvoir / intérêt</td><td>Fort/fort = gérer étroitement · Fort pouvoir/faible intérêt = satisfaire · Faible/fort intérêt = tenir informé · Faible/faible = surveiller.</td></tr>
<tr><td>Diagramme de réseau</td><td>Trouver le chemin critique (le plus long), les marges, l'effet d'un retard.</td></tr>
<tr><td>Tableau Kanban</td><td>Colonne au-delà de sa limite WIP = bloquer l'entrée, aider à terminer (« stop starting, start finishing »).</td></tr>
<tr><td>Matrice de probabilité-impact, heat map</td><td>Prioriser les risques rouges, définir propriétaires et réponses.</td></tr></table>
<h2>Gestion du temps</h2>
<table><tr><th>Repère</th><th>Objectif</th></tr><tr><td>Section études de cas</td><td>≈ 80 s par question, relire les questions marquées avant la pause</td></tr>
<tr><td>Après 60 questions</td><td>≤ 80 min écoulées</td></tr><tr><td>Après 120 questions</td><td>≤ 160 min écoulées</td></tr><tr><td>Fin</td><td>Garder 10 à 15 min pour les questions marquées</td></tr></table>
<div class="trap">Ne laisse <b>jamais</b> une question sans réponse : il n'y a pas de pénalité pour une mauvaise réponse.</div>` }
    ]
  });

  window.COURS.push({
    id: "m1", icone: "📗", titre: "Module 1 — PMBOK® Guide 8e édition",
    resume: "Ce qui change depuis la 7e édition : 6 principes, 7 domaines de performance, 5 focus areas, processus non prescriptifs et tailoring.",
    lecons: [
      { id: "l1", titre: "1.1 La structure du PMBOK 8 et ce qui change depuis la 7e édition", html: `
<p>Le PMBOK® Guide 8e édition (PMI, novembre 2025) <b>conserve les fondations de la 7e édition</b> (principes et domaines de performance), mais il les <b>simplifie</b> et <b>réintroduit des processus</b> de façon non prescriptive. C'est la synthèse du « pourquoi » (principes, valeur) de la 7e édition et du « comment » (processus) de la 6e.</p>
<table><tr><th></th><th>PMBOK 6 (2017)</th><th>PMBOK 7 (2021)</th><th>PMBOK 8 (2025)</th></tr>
<tr><td>Principes</td><td>—</td><td>12 principes</td><td><b>6 principes</b></td></tr>
<tr><td>Organisation</td><td>10 domaines de connaissance</td><td>8 domaines de performance</td><td><b>7 domaines de performance</b></td></tr>
<tr><td>Processus</td><td>49 processus, 5 groupes</td><td>Aucun processus (modèles, méthodes, artefacts)</td><td><b>40 processus</b> répartis dans les domaines et classés par <b>5 focus areas</b></td></tr>
<tr><td>Approche</td><td>Surtout prédictive</td><td>Tous les cycles de vie</td><td>Prédictif, agile et hybride, avec du tailoring concret dans chaque domaine</td></tr>
<tr><td>Nouveautés</td><td>—</td><td>Système de livraison de la valeur</td><td>Contenu élargi sur l'<b>IA</b>, les <b>PMO</b>, les <b>achats</b> et la <b>durabilité</b></td></tr></table>
<h2>Les 7 domaines de performance</h2>
<ol><li><b>Gouvernance</b> (Governance)</li><li><b>Périmètre</b> (Scope)</li><li><b>Échéancier</b> (Schedule)</li><li><b>Finances</b> (Finance)</li><li><b>Parties prenantes</b> (Stakeholders)</li><li><b>Ressources</b> (Resources)</li><li><b>Risques</b> (Risk)</li></ol>
<h2>Les 5 focus areas</h2>
<p>Ce sont les anciens groupes de processus, renommés : <b>Initiating, Planning, Executing, Monitoring and Controlling, Closing</b>. Ils s'appliquent aussi à l'agile : chaque itération contient de la planification, de l'exécution, du contrôle et une clôture (revue et rétrospective).</p>
<h2>Correspondance indicative avec les 10 anciens domaines de connaissance</h2>
<table><tr><th>Anciens domaines (PMBOK 6)</th><th>Où les retrouver (PMBOK 8)</th></tr>
<tr><td>Intégration</td><td>Gouvernance (charte, plan intégré, maîtrise des changements, clôture)</td></tr>
<tr><td>Contenu</td><td>Périmètre</td></tr><tr><td>Échéancier</td><td>Échéancier</td></tr><tr><td>Coûts</td><td>Finances (budget, réserves, financement, suivi de la valeur)</td></tr>
<tr><td>Qualité</td><td>Principe « Intégrer la qualité » et activités qualité réparties dans les domaines</td></tr>
<tr><td>Ressources et approvisionnements</td><td>Ressources</td></tr>
<tr><td>Communication et parties prenantes</td><td>Parties prenantes (la communication y est intégrée)</td></tr><tr><td>Risques</td><td>Risques</td></tr></table>
<div class="key"><b>Pour l'examen :</b> on ne te demandera pas de réciter les 40 processus ou leurs ITTO. On teste si tu sais <b>quoi faire</b> dans une situation. Retiens la logique (ce qui se fait au démarrage, en planification, etc.) et les artefacts clés de chaque domaine.</div>
<div class="tip">Si tu as un exemplaire du PMBOK 8, vérifie dans la table des matières la liste exacte des processus par domaine. Cette formation se concentre sur ce que l'examen évalue.</div>` },
      { id: "l2", titre: "1.2 Les 6 principes et leur traduction en réponses d'examen", html: `
<p>Les 12 principes de la 7e édition sont condensés en 6. Chacun correspond à des comportements que les questions récompensent.</p>
<table><tr><th>Principe</th><th>Ce que cela signifie</th><th>Comportement récompensé à l'examen</th></tr>
<tr><td><b>1. Adopter une vision holistique</b><br><i>Adopt a holistic view</i></td><td>Le projet est un système relié à la stratégie, au portefeuille, aux opérations et à l'environnement externe. Une décision locale a des effets ailleurs.</td><td>Évaluer l'impact d'un changement sur tout le projet (coût, délai, risques, parties prenantes) et sur l'organisation. Coordonner avec les autres projets et les opérations.</td></tr>
<tr><td><b>2. Se concentrer sur la valeur</b><br><i>Focus on value</i></td><td>Le succès se mesure aux résultats et aux bénéfices, pas seulement aux livrables.</td><td>Prioriser par valeur, livrer de façon incrémentale, vérifier l'alignement avec le business case, mesurer les bénéfices.</td></tr>
<tr><td><b>3. Intégrer la qualité dans les processus et les livrables</b><br><i>Embed quality</i></td><td>La qualité se construit dès le départ (prévention plutôt qu'inspection) et répond aux critères d'acceptation.</td><td>Definition of Done (DoD), critères d'acceptation, revues, prévention, amélioration continue, conformité réglementaire.</td></tr>
<tr><td><b>4. Être un leader responsable</b><br><i>Be an accountable leader</i></td><td>Le chef de projet assume ses décisions, agit avec éthique, inspire et sert l'équipe.</td><td>Transparence, honnêteté, appropriation des problèmes, servant leadership, respect du code d'éthique.</td></tr>
<tr><td><b>5. Intégrer la durabilité dans tous les aspects du projet</b><br><i>Integrate sustainability</i></td><td>Prendre en compte les impacts environnementaux, sociaux et économiques sur tout le cycle de vie.</td><td>Inclure les exigences de durabilité dans le plan, la qualité, les achats et les risques. Considérer le coût total de possession et les impacts à long terme.</td></tr>
<tr><td><b>6. Bâtir une culture d'autonomie</b><br><i>Build an empowered culture</i></td><td>Des équipes de confiance, sécurité psychologique, collaboration et responsabilisation.</td><td>Déléguer les décisions à l'équipe, encourager le feedback, accepter l'erreur comme apprentissage, favoriser la diversité.</td></tr></table>
<div class="ex"><b>Exemple :</b> un fournisseur moins cher utilise des matériaux non recyclables, contrairement aux engagements RSE de l'entreprise. La réponse attendue intègre le critère de durabilité dans l'évaluation (principe 5) et la vision d'ensemble sur la réputation et la conformité (principe 1), au lieu de choisir uniquement sur le prix.</div>
<h2>Le code d'éthique PMI (toujours valable)</h2>
<table><tr><th>Valeur</th><th>Exemples</th></tr>
<tr><td>Responsabilité</td><td>Assumer ses erreurs, ne prendre que des missions que l'on peut assumer, signaler les comportements contraires à l'éthique, respecter la propriété intellectuelle.</td></tr>
<tr><td>Respect</td><td>Écouter, négocier de bonne foi, respecter les cultures, ne pas abuser de son pouvoir.</td></tr>
<tr><td>Équité</td><td>Déclarer les conflits d'intérêts, pas de favoritisme, transparence des décisions d'achat.</td></tr>
<tr><td>Honnêteté</td><td>Rapporter la vérité (même un retard), ne pas tromper, ne pas falsifier les données.</td></tr></table>` },
      { id: "l3", titre: "1.3 Les 7 domaines de performance : contenu et artefacts", html: `
<table><tr><th>Domaine</th><th>Objet</th><th>Artefacts et outils clés</th><th>Résultat attendu</th></tr>
<tr><td><b>Gouvernance</b></td><td>Cadre de décision, autorité, intégration des plans, maîtrise des changements, clôture.</td><td>Business case, charte, plan de management du projet, journal des décisions, processus de changement (CCB), registre des leçons apprises, rapports de performance.</td><td>Des décisions prises au bon niveau et un projet aligné sur la stratégie.</td></tr>
<tr><td><b>Périmètre</b></td><td>Définir et maîtriser ce qui est (et n'est pas) livré.</td><td>Exigences, matrice de traçabilité, énoncé du périmètre, WBS et dictionnaire, backlog, user stories, critères d'acceptation, DoD.</td><td>Des livrables acceptés qui répondent aux besoins.</td></tr>
<tr><td><b>Échéancier</b></td><td>Planifier et suivre le calendrier.</td><td>Liste d'activités, réseau, chemin critique, jalons, roadmap, plan de release, vélocité, burndown.</td><td>Livraison au bon moment.</td></tr>
<tr><td><b>Finances</b></td><td>Estimer, budgétiser, financer et suivre les coûts et la valeur.</td><td>Estimations, budget (baseline des coûts), réserves pour aléas et de gestion, besoins de financement, EVM, prévisions (EAC).</td><td>Un projet financièrement maîtrisé qui justifie l'investissement.</td></tr>
<tr><td><b>Parties prenantes</b></td><td>Identifier, analyser, engager et communiquer.</td><td>Registre des parties prenantes, grille pouvoir/intérêt, matrice d'engagement, plan de communication.</td><td>Des parties prenantes alignées qui soutiennent le projet.</td></tr>
<tr><td><b>Ressources</b></td><td>Équipe, ressources physiques et achats.</td><td>Charte d'équipe, RACI, calendrier des ressources, organigramme, plan des achats, contrats, critères de sélection des fournisseurs.</td><td>Les bonnes ressources disponibles au bon moment, une équipe performante.</td></tr>
<tr><td><b>Risques</b></td><td>Menaces et opportunités, incertitude, ambiguïté, complexité.</td><td>Plan de management des risques, registre des risques, matrice probabilité-impact, réserves, rapport des risques.</td><td>Moins de menaces, plus d'opportunités saisies.</td></tr></table>
<h2>Les artefacts les plus cités à l'examen</h2>
<table><tr><th>Artefact</th><th>Quand y penser</th></tr>
<tr><td>Charte du projet</td><td>Autorise le projet et nomme le chef de projet. Sans charte, pas d'autorité formelle.</td></tr>
<tr><td>Registre des hypothèses</td><td>Une hypothèse se révèle fausse.</td></tr>
<tr><td>Journal des problèmes (issue log)</td><td>Un problème actuel à suivre jusqu'à sa résolution.</td></tr>
<tr><td>Registre des risques</td><td>Événement incertain futur, réponse prévue, propriétaire.</td></tr>
<tr><td>Journal des changements</td><td>Suivre le statut des demandes de changement.</td></tr>
<tr><td>Registre des leçons apprises</td><td>Alimenté pendant tout le projet, versé aux OPA à la clôture.</td></tr>
<tr><td>Matrice de traçabilité des exigences</td><td>Relier chaque exigence à son origine et à son livrable, éviter les oublis et le gold plating.</td></tr>
<tr><td>Charte d'équipe (team charter)</td><td>Valeurs, règles de base, accords de fonctionnement, gestion des conflits.</td></tr>
<tr><td>Plan d'engagement des parties prenantes</td><td>Faire passer une partie prenante de « résistante » à « favorable ».</td></tr></table>` },
      { id: "l4", titre: "1.4 Cycles de vie, tailoring, organisation et PMO", html: `
<h2>Choisir l'approche (tâche PR1)</h2>
<table><tr><th>Approche</th><th>Quand l'utiliser</th><th>Caractéristiques</th></tr>
<tr><td><b>Prédictive</b> (cascade)</td><td>Exigences stables et connues, forte réglementation, peu de changements attendus, livrable unique (construction).</td><td>Planification détaillée au départ, baselines, maîtrise formelle des changements.</td></tr>
<tr><td><b>Itérative</b></td><td>Solution à affiner par prototypes et feedback.</td><td>Répétition de cycles pour améliorer le produit.</td></tr>
<tr><td><b>Incrémentale</b></td><td>Livrer des parties utilisables rapidement.</td><td>Ajout progressif de fonctionnalités.</td></tr>
<tr><td><b>Agile / adaptative</b></td><td>Exigences incertaines, forte incertitude technique, besoin de feedback fréquent.</td><td>Itératif et incrémental, backlog priorisé, équipes auto-organisées.</td></tr>
<tr><td><b>Hybride</b></td><td>Une partie stable (infrastructure, réglementaire) et une partie évolutive (logiciel, UX).</td><td>Combinaison : gouvernance et jalons prédictifs, développement en sprints.</td></tr></table>
<div class="key">Facteurs de choix : degré d'incertitude des exigences et de la technologie, tolérance au changement, contraintes réglementaires, disponibilité du client pour le feedback, maturité et taille de l'équipe, culture organisationnelle, fréquence de livraison souhaitée.</div>
<h2>Le tailoring (adaptation)</h2>
<p>Le tailoring consiste à adapter l'approche, la gouvernance, les processus et les artefacts au contexte. Démarche : 1) choisir l'approche initiale, 2) adapter à l'organisation, 3) adapter au projet, 4) mettre en œuvre et améliorer en continu. Le PMBOK 8 intègre des exemples de tailoring dans chaque domaine.</p>
<div class="trap">Piège : appliquer « tous les processus » ou « tous les artefacts » n'est jamais la meilleure réponse. Le PMI veut une démarche <b>adaptée et justifiée</b>.</div>
<h2>Projet, programme, portefeuille, opérations</h2>
<ul><li><b>Projet :</b> initiative temporaire dans un contexte unique, entreprise pour créer de la valeur (définition PMI reprise dans l'ECO 2026).</li>
<li><b>Programme :</b> projets liés, gérés ensemble pour obtenir des bénéfices qu'ils n'obtiendraient pas séparément.</li>
<li><b>Portefeuille :</b> projets, programmes et opérations gérés ensemble pour atteindre les objectifs stratégiques (sélection et priorisation).</li>
<li><b>Opérations :</b> activités continues. Le projet transfère son produit aux opérations à la clôture.</li></ul>
<h2>Structures organisationnelles</h2>
<table><tr><th>Structure</th><th>Autorité du chef de projet</th><th>Qui contrôle le budget</th></tr>
<tr><td>Fonctionnelle</td><td>Faible ou nulle (coordinateur ou facilitateur de projet)</td><td>Responsable fonctionnel</td></tr>
<tr><td>Matricielle faible</td><td>Faible</td><td>Responsable fonctionnel</td></tr>
<tr><td>Matricielle équilibrée</td><td>Faible à modérée</td><td>Partagé</td></tr>
<tr><td>Matricielle forte</td><td>Modérée à forte</td><td>Chef de projet</td></tr>
<tr><td>Orientée projet</td><td>Forte, voire totale</td><td>Chef de projet</td></tr></table>
<p>En matrice, les membres ont <b>deux responsables</b> : le chef de projet négocie la disponibilité avec le responsable fonctionnel.</p>
<h2>Les PMO (contenu élargi dans le PMBOK 8)</h2>
<table><tr><th>Type</th><th>Niveau de contrôle</th><th>Rôle</th></tr>
<tr><td>De soutien (supportive)</td><td>Faible</td><td>Modèles, formations, bonnes pratiques, leçons apprises.</td></tr>
<tr><td>De contrôle (controlling)</td><td>Moyen</td><td>Impose la conformité aux méthodes, outils et gouvernance. Audits.</td></tr>
<tr><td>Directif (directive)</td><td>Élevé</td><td>Gère directement les projets. Les chefs de projet en dépendent.</td></tr>
<tr><td>Agile / VMO (Value Management Office)</td><td>Variable</td><td>Centré sur la valeur, le coaching et la priorisation du flux de travail.</td></tr></table>
<h2>Le système de livraison de la valeur</h2>
<p>Stratégie → portefeuille → programmes et projets → <b>livrables</b> → <b>résultats</b> (outcomes) → <b>bénéfices</b> → <b>valeur</b>. Les documents d'affaires sont le <b>business case</b> (justification : coûts, bénéfices, options, risques) et le <b>plan de management des bénéfices</b> (quels bénéfices, quand, comment les mesurer, qui en est responsable).</p>` }
    ]
  });
})();
