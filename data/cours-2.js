/* Formation — Modules 2 (People) et 3 (Process) */
window.COURS = window.COURS || [];
window.enablers = function (d, n) {
  const t = window.ECO[d].taches.find(x => x.n === n);
  return `<div class="key"><b>Tâche ECO ${window.ECO[d].nom} ${n} — ${t.en}</b><br>Enablers officiels : <ul>${t.en_ablers.map(e => `<li>${e}</li>`).join("")}</ul></div>`;
};
(function () {
  const en = window.enablers;
  window.COURS.push({
    id: "m2", icone: "👥", titre: "Module 2 — Domaine People (33 %)",
    resume: "Vision commune, leadership, conflits, parties prenantes, alignement des attentes, transfert de connaissances, communication.",
    lecons: [
      { id: "l1", titre: "2.1 Développer une vision commune (P1)", quiz: ["P-1"], html: `${en("P", 1)}
<p>Une vision commune donne un sens au travail et sert de filtre pour toutes les décisions. Sans elle, l'équipe et les parties prenantes tirent dans des directions différentes.</p>
<h2>Les outils de la vision</h2>
<table><tr><th>Outil</th><th>Usage</th></tr>
<tr><td>Charte du projet</td><td>Objectifs, justification, critères de succès de haut niveau, sponsor.</td></tr>
<tr><td>Énoncé de vision produit / « elevator pitch »</td><td>Pour qui, quel besoin, quel produit, quel bénéfice, en quoi il est différent.</td></tr>
<tr><td>Product box / boîte du produit</td><td>Atelier où l'équipe imagine l'emballage du produit : force la clarté sur les bénéfices.</td></tr>
<tr><td>Roadmap produit</td><td>Traduit la vision en grandes étapes de valeur.</td></tr>
<tr><td>Objectif de sprint / de release</td><td>Relie le travail de court terme à la vision.</td></tr>
<tr><td>Kick-off</td><td>Réunion de lancement où la vision, les objectifs et les règles sont partagés.</td></tr></table>
<h2>Maintenir et réparer la vision</h2>
<ul><li>Rappeler la vision lors des revues, des plannings et des décisions de priorisation.</li>
<li>La mettre à jour quand l'environnement change (nouvelle stratégie, marché, réglementation), avec le sponsor et le PO.</li>
<li>Si l'équipe ou une partie prenante « ne comprend pas » la vision : <b>chercher la cause racine</b> (5 pourquoi, entretiens). Est-ce un problème de communication, d'objectifs contradictoires, d'une partie prenante non engagée, d'un changement non communiqué ?</li></ul>
<div class="ex"><b>Situation type :</b> deux départements donnent des priorités contradictoires à l'équipe. Réponse attendue : réunir les parties prenantes concernées, revenir à la vision et aux objectifs de la charte et faciliter un accord sur les priorités. Si le désaccord persiste, l'arbitrage revient au sponsor (ou au PO en agile).</div>` },
      { id: "l2", titre: "2.2 Diriger l'équipe projet (P3)", quiz: ["P-3"], html: `${en("P", 3)}
<p>Cette tâche absorbe la plupart des anciennes tâches People de 2021 : constituer l'équipe, la former, la responsabiliser, gérer la performance, soutenir les équipes virtuelles, motiver, mentorer.</p>
<h2>Styles de leadership</h2>
<table><tr><th>Style</th><th>Quand</th></tr>
<tr><td><b>Servant leadership</b></td><td>Par défaut en agile et souvent la meilleure réponse : écouter, lever les obstacles, développer les personnes, protéger l'équipe.</td></tr>
<tr><td>Directif</td><td>Urgence, crise, équipe nouvelle et inexpérimentée (stade forming).</td></tr>
<tr><td>Coach</td><td>Équipe qui progresse, développement des compétences.</td></tr>
<tr><td>Participatif / démocratique</td><td>Décisions qui demandent l'adhésion et l'expertise de l'équipe.</td></tr>
<tr><td>Délégatif (laissez-faire)</td><td>Équipe experte et autonome (performing).</td></tr>
<tr><td>Transformationnel</td><td>Inspirer le changement, donner du sens.</td></tr>
<tr><td>Leadership situationnel (Hersey-Blanchard)</td><td>Adapter le style au niveau de maturité de la personne : directif → persuasif (coaching) → participatif → délégatif.</td></tr></table>
<h2>Développement de l'équipe : Tuckman</h2>
<table><tr><th>Stade</th><th>Symptômes</th><th>Rôle du chef de projet</th></tr>
<tr><td>Forming (constitution)</td><td>Politesse, incertitude, dépendance au leader.</td><td>Clarifier objectifs, rôles, charte d'équipe.</td></tr>
<tr><td>Storming (tension)</td><td>Conflits, résistance, rivalités.</td><td>Faciliter, gérer les conflits, rappeler les règles.</td></tr>
<tr><td>Norming (normalisation)</td><td>Règles acceptées, confiance.</td><td>Soutenir, renforcer la collaboration.</td></tr>
<tr><td>Performing (performance)</td><td>Autonomie, efficacité.</td><td>Déléguer, lever les obstacles.</td></tr>
<tr><td>Adjourning (dissolution)</td><td>Fin du projet.</td><td>Reconnaître, transmettre, libérer les ressources.</td></tr></table>
<p>L'arrivée ou le départ d'un membre peut faire revenir l'équipe au stade forming.</p>
<h2>Motivation</h2>
<table><tr><th>Théorie</th><th>Idée clé</th></tr>
<tr><td>Maslow</td><td>Pyramide des besoins : physiologiques → sécurité → appartenance → estime → accomplissement.</td></tr>
<tr><td>Herzberg</td><td>Facteurs d'hygiène (salaire, conditions) : leur absence démotive, mais ils ne motivent pas. Motivateurs : reconnaissance, responsabilité, réussite, développement.</td></tr>
<tr><td>McGregor X / Y</td><td>X : les gens doivent être contrôlés. Y : les gens sont motivés et autonomes (vision agile).</td></tr>
<tr><td>McClelland</td><td>Besoins d'accomplissement, d'affiliation, de pouvoir.</td></tr>
<tr><td>Vroom (attentes)</td><td>Motivation = attente × instrumentalité × valence (l'effort mène à la performance, qui mène à une récompense qui a de la valeur).</td></tr>
<tr><td>Daniel Pink</td><td>Autonomie, maîtrise, sens (purpose).</td></tr></table>
<h2>Autres incontournables</h2>
<ul><li><b>Charte d'équipe :</b> valeurs, règles de base, processus de décision, gestion des conflits, horaires et outils. Créée <b>par l'équipe</b>.</li>
<li><b>Intelligence émotionnelle :</b> conscience de soi, maîtrise de soi, motivation, empathie, compétences sociales.</li>
<li><b>Sécurité psychologique :</b> chacun peut signaler un problème ou une erreur sans crainte.</li>
<li><b>Sous-performance d'un membre :</b> 1) entretien privé pour comprendre la cause, 2) soutien (formation, mentorat, clarification des attentes), 3) seulement ensuite l'escalade au responsable fonctionnel.</li>
<li><b>Équipes virtuelles et distribuées :</b> outils de collaboration, accords sur les fuseaux horaires, rituels réguliers, attention aux différences culturelles. La co-localisation (war room) reste l'idéal agile.</li>
<li><b>Reconnaissance :</b> elle doit être fréquente, sincère et adaptée à la culture de la personne.</li>
<li><b>Pouvoirs du chef de projet :</b> formel (légitime), récompense, coercitif, expert, référent. Les meilleurs à l'examen : <b>expert et référent</b>.</li>
<li><b>Prise de décision en équipe :</b> fist of five, roman voting (pouces), vote à points, Delphi (experts anonymes).</li></ul>
<div class="trap">Piège : en agile, le chef de projet n'affecte pas les tâches et ne fixe pas les estimations. L'équipe le fait elle-même.</div>` },
      { id: "l3", titre: "2.3 Gérer les conflits (P2)", quiz: ["P-2"], html: `${en("P", 2)}
<p>Le conflit est normal et peut être utile. L'objectif est de le traiter tôt, en privé, en se concentrant sur les faits et les intérêts plutôt que sur les personnes.</p>
<h2>Les 5 modes (Thomas-Kilmann)</h2>
<table><tr><th>Mode</th><th>Description</th><th>Quand c'est approprié</th><th>Résultat</th></tr>
<tr><td><b>Collaborer / résoudre le problème</b></td><td>Intégrer plusieurs points de vue pour trouver une solution commune.</td><td>Presque toujours la meilleure réponse si le temps le permet.</td><td>Gagnant-gagnant</td></tr>
<tr><td>Compromis / réconcilier</td><td>Chacun cède une partie.</td><td>Forces égales, besoin d'une solution temporaire.</td><td>Perdant-perdant partiel</td></tr>
<tr><td>Arranger / accommoder (smoothing)</td><td>Insister sur les points d'accord, minimiser les différences.</td><td>Préserver la relation, enjeu mineur.</td><td>Provisoire</td></tr>
<tr><td>Forcer / diriger</td><td>Imposer une solution.</td><td>Urgence, sécurité, éthique, légalité.</td><td>Gagnant-perdant</td></tr>
<tr><td>Éviter / se retirer</td><td>Reporter ou laisser les parties se calmer.</td><td>Laisser retomber l'émotion, enjeu trivial, problème qui se résoudra seul.</td><td>Aucune résolution</td></tr></table>
<h2>Sources de conflit (ordre de fréquence classique)</h2>
<p>Calendriers, priorités du projet, ressources, opinions techniques, procédures administratives, coûts, personnalités. Souvent, un conflit de personnes cache un problème de rôles, de priorités ou de règles non définies.</p>
<h2>Démarche attendue</h2>
<ol><li>Identifier la source et analyser le contexte (qui, pourquoi, depuis quand, quels enjeux).</li>
<li>Laisser d'abord les personnes concernées essayer de résoudre entre elles (en agile, l'équipe s'auto-organise).</li>
<li>Faciliter une discussion privée centrée sur les faits et les intérêts.</li>
<li>Appliquer une stratégie convenue et la documenter si nécessaire.</li>
<li>Escalader seulement si le conflit dépasse l'autorité du chef de projet ou viole des règles (harcèlement, éthique).</li></ol>
<h2>Les règles de base (ground rules)</h2>
<p>Définies dans la charte d'équipe, elles sont communiquées à l'équipe et aux parties externes. En cas de violation : <b>en parler en privé</b> avec la personne, rappeler la règle convenue et, si la règle n'est plus adaptée, la revoir <b>avec l'équipe</b> en rétrospective.</p>
<div class="key">Le modèle des niveaux de conflit de Speed Leas : 1) problème à résoudre, 2) désaccord, 3) compétition, 4) croisade, 5) guerre. Plus le niveau est élevé, plus l'intervention doit être directe.</div>
<div class="trap">Pièges : « escalader au sponsor », « demander aux RH », « remplacer la personne » ou « voter » ne sont presque jamais la première réponse.</div>` },
      { id: "l4", titre: "2.4 Engager, aligner et gérer les attentes des parties prenantes (P4, P5, P6)", quiz: ["P-4", "P-5", "P-6"], html: `${en("P", 4)}${en("P", 5)}${en("P", 6)}
<h2>Identifier et analyser</h2>
<ul><li>L'identification commence <b>dès le démarrage</b> et continue tout au long du projet. Une partie prenante découverte tard est un risque majeur.</li>
<li><b>Registre des parties prenantes :</b> identité, rôle, intérêts, influence, attentes, niveau d'engagement, stratégie.</li>
<li><b>Outils de catégorisation :</b> grille pouvoir/intérêt, pouvoir/influence, impact/influence, <b>modèle de saillance</b> (pouvoir, légitimité, urgence), cube, direction d'influence (vers le haut, le bas, l'extérieur, le côté).</li></ul>
<table><tr><th>Quadrant pouvoir / intérêt</th><th>Stratégie</th></tr>
<tr><td>Pouvoir fort / intérêt fort</td><td>Gérer étroitement (impliquer, consulter souvent)</td></tr>
<tr><td>Pouvoir fort / intérêt faible</td><td>Maintenir satisfait</td></tr>
<tr><td>Pouvoir faible / intérêt fort</td><td>Tenir informé</td></tr>
<tr><td>Pouvoir faible / intérêt faible</td><td>Surveiller</td></tr></table>
<h2>Matrice d'évaluation de l'engagement</h2>
<p>Niveaux : <b>Non informé → Résistant → Neutre → Favorable → Leader</b>. On note pour chaque partie prenante le niveau actuel (C) et le niveau souhaité (D), puis on planifie les actions pour combler l'écart.</p>
<h2>Aligner les attentes (P5, nouveau)</h2>
<ul><li>Catégoriser les parties prenantes et rendre leurs attentes explicites (entretiens, ateliers).</li>
<li>Faciliter des discussions pour concilier les attentes divergentes : ateliers de priorisation, retour aux objectifs et au business case, critères de décision partagés.</li>
<li><b>Mentorat :</b> repérer et organiser les occasions de mentorer (un nouveau membre, une partie prenante peu familière avec l'agile, un futur chef de projet).</li></ul>
<h2>Gérer les attentes des clients internes et externes (P6, nouveau)</h2>
<ul><li>Identifier ce que le client attend vraiment : critères d'acceptation, niveaux de service, résultats métier.</li>
<li>Maintenir l'alignement des résultats : démonstrations régulières, revues de sprint, validations intermédiaires.</li>
<li>Mesurer la satisfaction (enquêtes, NPS, feedback des revues) et réagir.</li></ul>
<div class="ex"><b>Situation type :</b> un directeur influent, jusqu'ici absent, découvre le projet à mi-parcours et s'oppose à une fonctionnalité. Réponse attendue : le rencontrer pour comprendre ses intérêts, mettre à jour le registre des parties prenantes et le plan d'engagement, évaluer l'impact de ses demandes et passer par le processus de changement si nécessaire. Ne pas ignorer, ne pas céder immédiatement.</div>
<div class="tip">Bâtir la confiance : tenir ses engagements, transparence sur les mauvaises nouvelles, écoute active, communication adaptée à chaque partie prenante.</div>` },
      { id: "l5", titre: "2.5 Assurer le transfert des connaissances (P7)", quiz: ["P-7"], html: `${en("P", 7)}
<h2>Deux types de connaissances</h2>
<table><tr><th>Type</th><th>Définition</th><th>Comment la transférer</th></tr>
<tr><td><b>Explicite</b></td><td>Formalisable : documents, procédures, code, manuels.</td><td>Bases de connaissances, wikis, documentation, registres, outils de recherche (y compris assistés par IA).</td></tr>
<tr><td><b>Tacite</b></td><td>Expérience, savoir-faire, intuition, difficile à écrire.</td><td>Mentorat, binômage (pair programming), observation (job shadowing), communautés de pratique, storytelling, ateliers, rotation des rôles.</td></tr></table>
<h2>Quand y penser</h2>
<ul><li><b>Départ d'un expert</b> ou d'un membre clé : plan de transfert avant son départ, binômage, documentation des décisions.</li>
<li><b>Dépendance à une seule personne</b> (« bus factor ») : risque à traiter par le partage et la polyvalence (membres en T).</li>
<li><b>Fin de phase et clôture :</b> leçons apprises, transfert aux opérations (formation, documentation, période d'accompagnement).</li>
<li><b>Prestataire externe :</b> prévoir le transfert de connaissances dans le contrat (livrables documentaires, formation).</li>
<li><b>Tout au long du projet :</b> registre des leçons apprises mis à jour en continu, rétrospectives.</li></ul>
<div class="key">Favoriser un environnement de transfert : sécurité psychologique (on partage aussi les échecs), temps alloué au partage dans le planning, reconnaissance de ceux qui partagent.</div>
<div class="trap">Piège : « demander à l'expert de tout documenter la dernière semaine » ne suffit pas : la connaissance tacite ne se transmet pas par un document. Il faut du binômage et de l'accompagnement, planifiés tôt.</div>` },
      { id: "l6", titre: "2.6 Planifier et gérer la communication (P8)", quiz: ["P-8"], html: `${en("P", 8)}
<h2>Le plan de communication</h2>
<p>Qui a besoin de quelle information, quand, sous quel format, par quel canal, et qui l'envoie. Il découle de l'analyse des parties prenantes et des <b>exigences de reporting de la gouvernance</b>.</p>
<p><b>Canaux de communication :</b> <span class="formula">N × (N − 1) / 2</span>. Exemple : passer de 8 à 12 personnes fait passer de 28 à 66 canaux (+38).</p>
<h2>Méthodes</h2>
<table><tr><th>Méthode</th><th>Exemples</th><th>Quand</th></tr>
<tr><td>Interactive</td><td>Réunions, appels, visioconférence</td><td>Conflits, décisions, sujets sensibles, compréhension immédiate requise. <b>La plus efficace.</b></td></tr>
<tr><td>Push (envoyée)</td><td>E-mails, rapports, mémos</td><td>Information à diffuser sans besoin de réponse immédiate.</td></tr>
<tr><td>Pull (consultée)</td><td>Intranet, wiki, tableaux de bord, radiateurs d'information</td><td>Grand public, consultation libre.</td></tr></table>
<ul><li><b>Osmotic communication</b> (agile) : l'information circule naturellement dans une équipe co-localisée.</li>
<li><b>Radiateurs d'information</b> (burndown, tableau Kanban) : transparence, visibles par tous.</li>
<li>Modèle émetteur-récepteur : encodage, message, canal, bruit, décodage, <b>accusé de réception et feedback</b>. Le message n'est réussi que s'il est compris.</li>
<li>Communication formelle (rapports, contrats) et informelle (échanges, discussions), écrite et orale.</li></ul>
<h2>Reporting et gouvernance</h2>
<ul><li>Adapter le rapport au public : un sponsor veut une synthèse (statut, tendances, décisions requises), l'équipe veut le détail.</li>
<li>Rapports types : statut, avancement, prévisions, tableaux de bord, rapport des risques.</li>
<li>Établir une <b>boucle de rétroaction</b> : vérifier que les rapports répondent aux besoins et les ajuster.</li>
<li>Être transparent : un mauvais indicateur ne se cache pas, il s'explique avec un plan d'action.</li></ul>
<div class="ex"><b>Situation type :</b> le sponsor se plaint que les rapports sont trop longs et qu'il ne sait pas quelles décisions on attend de lui. Réponse attendue : revoir avec lui ses besoins d'information et mettre à jour le plan de communication (tableau de bord synthétique avec les décisions en attente).</div>
<div class="trap">Piège : face à une incompréhension, la réponse « envoyer un e-mail plus détaillé » est rarement la meilleure. Préfère une communication interactive puis une confirmation écrite.</div>` }
    ]
  });

  window.COURS.push({
    id: "m3", icone: "⚙️", titre: "Module 3 — Domaine Process (41 %)",
    resume: "Plan intégré et choix d'approche, périmètre, valeur, ressources, achats, finances, qualité, échéancier, suivi et clôture.",
    lecons: [
      { id: "l1", titre: "3.1 Plan intégré et planification de la livraison (PR1)", quiz: ["PR-1"], html: `${en("PR", 1)}
<h2>Évaluer le projet pour choisir l'approche</h2>
<p>Critères : besoins, <b>complexité</b> (technique, organisationnelle, nombre d'interfaces), <b>ampleur</b> (taille, budget, durée), incertitude des exigences, contraintes réglementaires, disponibilité du client, culture. Voir le module 1.4 pour le choix prédictif, agile ou hybride.</p>
<h2>Le plan de management du projet</h2>
<p>Il intègre les plans subsidiaires (périmètre, échéancier, coûts, qualité, ressources, communication, risques, achats, parties prenantes, changements, configuration) et les <b>baselines</b> (périmètre, échéancier, coûts = mesure de la performance). En agile, il est plus léger : vision, roadmap, plan de release, DoD, charte d'équipe.</p>
<ul><li><b>Planification progressive</b> (rolling wave) : détailler le court terme, garder le long terme à haut niveau.</li>
<li><b>Information critique</b> (ex. durabilité, sécurité, conformité) : à identifier dès la planification, car elle influence les exigences et les achats.</li>
<li><b>Stratégie d'exécution :</b> interne ou sous-traité, en une fois ou par phases, MVP puis incréments, pilotes.</li>
<li><b>Estimation de l'effort</b> : analogique, paramétrique, ascendante (bottom-up), trois points, jugement d'expert, story points et planning poker.</li>
<li><b>Évaluer les plans consolidés :</b> dépendances entre plans, trous, incohérences, et vérifier que le projet garde sa valeur métier.</li>
<li><b>Maintenir le plan :</b> toute modification des baselines passe par la maîtrise des changements.</li>
<li><b>Décisions fondées sur les données :</b> collecter, analyser (tendances, prévisions, analyse de scénarios), décider, documenter dans le journal des décisions.</li></ul>
<h2>Plans clés à connaître</h2>
<table><tr><th>Plan</th><th>Contenu</th></tr>
<tr><td>Plan de management des changements</td><td>Comment les changements sont soumis, analysés, approuvés (CCB, seuils), communiqués.</td></tr>
<tr><td>Plan de management de la configuration</td><td>Versions des livrables et des documents, identification, traçabilité.</td></tr>
<tr><td>Plan de management des exigences</td><td>Comment les exigences sont recueillies, priorisées, tracées.</td></tr>
<tr><td>Plan de transition / mise en service</td><td>Comment le livrable passe aux opérations.</td></tr></table>
<div class="trap">Piège : le kick-off a lieu <b>après</b> la planification (en prédictif) pour présenter le plan, ou au lancement du projet agile. La charte, elle, vient avant tout.</div>` },
      { id: "l2", titre: "3.2 Développer et gérer le périmètre (PR2)", quiz: ["PR-2"], html: `${en("PR", 2)}
<h2>En prédictif</h2>
<ol><li><b>Recueillir les exigences :</b> entretiens, ateliers (JAD), focus groups, questionnaires, observation, prototypes, benchmarking, analyse de documents.</li>
<li><b>Définir le périmètre :</b> énoncé du périmètre (description, livrables, critères d'acceptation, <b>exclusions</b>, contraintes, hypothèses).</li>
<li><b>Créer la WBS</b> (décomposition hiérarchique orientée livrables) jusqu'aux <b>lots de travail</b>, avec le <b>dictionnaire de la WBS</b>. Règle des 100 % : la WBS contient tout le travail, et rien d'autre. Baseline du périmètre = énoncé + WBS + dictionnaire.</li>
<li><b>Valider le périmètre :</b> acceptation formelle des livrables par le client (après le contrôle qualité interne).</li>
<li><b>Maîtriser le périmètre :</b> comparer au baseline, traiter les écarts via les demandes de changement.</li></ol>
<h2>En agile</h2>
<ul><li><b>Backlog produit</b> : liste ordonnée par le PO, raffinée en continu (backlog refinement).</li>
<li><b>Épopées → fonctionnalités → user stories</b> : « En tant que [rôle], je veux [besoin] afin de [bénéfice] ».</li>
<li><b>INVEST</b> : Indépendante, Négociable, Valorisable, Estimable, Small (petite), Testable.</li>
<li><b>Critères d'acceptation</b> (propres à une story) et <b>Definition of Done</b> (commune à toutes les stories). Definition of Ready : une story est prête à entrer en sprint.</li>
<li>Story mapping : organiser les stories selon le parcours utilisateur et définir les releases.</li>
<li>Le périmètre est variable ; le temps (sprint) et l'équipe sont fixes.</li></ul>
<h2>Obtenir l'accord sur le périmètre</h2>
<p>Revues formelles et signature en prédictif ; revue de sprint, démonstration et feedback du PO en agile. La <b>matrice de traçabilité</b> relie chaque exigence à un objectif et à un livrable.</p>
<div class="trap"><b>Scope creep</b> = ajout non contrôlé de périmètre (souvent à la demande du client). <b>Gold plating</b> = l'équipe ajoute d'elle-même des extras non demandés. Les deux sont à refuser : toute demande passe par le processus de changement ou le backlog.</div>
<div class="tip">Différence clé : <b>valider le périmètre</b> = le client accepte (externe). <b>Contrôler la qualité</b> = l'équipe vérifie la conformité (interne, avant).</div>` },
      { id: "l3", titre: "3.3 Assurer une livraison basée sur la valeur (PR3)", quiz: ["PR-3"], html: `${en("PR", 3)}
<h2>Identifier la valeur</h2>
<p>La valeur peut être financière (revenus, économies), stratégique, réglementaire, sociale ou environnementale, ou liée à la satisfaction client. On l'identifie <b>avec les parties prenantes clés</b> et on la relie au business case et au plan de management des bénéfices.</p>
<h2>Techniques de priorisation</h2>
<table><tr><th>Technique</th><th>Principe</th></tr>
<tr><td>MoSCoW</td><td>Must have, Should have, Could have, Won't have (cette fois).</td></tr>
<tr><td>Modèle de Kano</td><td>Fonctions de base (attendues), de performance (plus = mieux), enthousiasmantes (surprise), indifférentes.</td></tr>
<tr><td>Valeur / effort, WSJF</td><td>Weighted Shortest Job First = coût du délai / durée (ou taille).</td></tr>
<tr><td>Dot voting, 100 points, comparaison par paires</td><td>Priorisation collective.</td></tr>
<tr><td>Valeur ajustée au risque</td><td>Traiter tôt les éléments risqués à forte valeur.</td></tr></table>
<h2>Livrer de façon incrémentale</h2>
<ul><li><b>MVP (Minimum Viable Product)</b> : la plus petite version qui permet d'apprendre et de valider une hypothèse auprès des utilisateurs.</li>
<li><b>MMF (Minimum Marketable Feature)</b> : le plus petit ensemble de fonctionnalités qui a une valeur sur le marché.</li>
<li>Releases fréquentes, feedback, ajustement du backlog. Les incréments permettent de capter de la valeur plus tôt et de réduire le risque.</li>
<li>Options de livraison : pilote, déploiement progressif, A/B test, prototype, preuve de concept (PoC).</li></ul>
<h2>Examiner et mesurer la valeur</h2>
<ul><li>Revoir périodiquement la justification du projet : <b>si le business case n'est plus valable</b> (marché disparu, coûts prohibitifs), le chef de projet le signale au sponsor, qui peut décider d'arrêter. Arrêter un projet sans valeur est une bonne décision.</li>
<li>Vérifier qu'un <b>système de mesure des bénéfices</b> existe : KPI, propriétaire du bénéfice, échéances (souvent après la fin du projet).</li>
<li>Indicateurs financiers : VAN (NPV), TRI (IRR), délai de récupération (payback), ROI, BCR (voir le module Formules).</li></ul>
<div class="ex"><b>Situation type :</b> à mi-projet, un concurrent lance un produit similaire. Réponse attendue : réévaluer la valeur et la priorisation avec le PO ou le sponsor, et éventuellement accélérer un MVP différenciant. Ne pas « continuer comme prévu ».</div>` },
      { id: "l4", titre: "3.4 Planifier et gérer les ressources (PR4)", quiz: ["PR-4"], html: `${en("PR", 4)}
<ul><li><b>Plan de management des ressources :</b> identification, acquisition, gestion et libération des ressources humaines et physiques.</li>
<li><b>Estimer les ressources</b> à partir des exigences et des activités. La structure de découpage des ressources (RBS) les classe par type.</li>
<li><b>Matrice RACI :</b> Responsible (réalise), <b>Accountable (un seul par tâche)</b>, Consulted, Informed.</li>
<li><b>Calendrier des ressources :</b> disponibilité (congés, autres projets, matériel).</li>
<li><b>Acquisition :</b> pré-affectation (nommés dans la charte ou le contrat), négociation avec les responsables fonctionnels, recrutement externe, équipes virtuelles.</li>
<li><b>Membres en T</b> (T-shaped) : expertise profonde dans un domaine et compétences larges ; favorisent la flexibilité en agile.</li></ul>
<h2>Optimiser les ressources</h2>
<table><tr><th>Technique</th><th>Effet</th></tr>
<tr><td><b>Nivellement</b> (leveling)</td><td>Résout les sur-allocations ; <b>peut allonger la durée et modifier le chemin critique</b>.</td></tr>
<tr><td><b>Lissage</b> (smoothing)</td><td>Ajuste dans les marges ; <b>ne change pas la date de fin</b> ni le chemin critique.</td></tr></table>
<ul><li>Ressources physiques : juste-à-temps (JIT), Kaizen, gestion des stocks, théorie des contraintes.</li>
<li>Conflit de disponibilité avec un autre projet : négocier avec le responsable fonctionnel. Si non résolu, escalade selon la gouvernance (priorités du portefeuille).</li>
<li>Ressource perdue en cours de projet : évaluer l'impact, consulter le registre des risques (réponse prévue ?), trouver un remplacement ou ajuster le plan.</li></ul>
<div class="trap">Piège : en agile, ce n'est pas le chef de projet qui répartit les tâches. L'équipe s'organise et tire le travail (pull).</div>` },
      { id: "l5", titre: "3.5 Planifier et gérer les approvisionnements (PR5)", quiz: ["PR-5"], html: `${en("PR", 5)}
<h2>Le processus d'achat</h2>
<ol><li><b>Analyse make-or-buy</b> (faire ou acheter) : coûts, compétences, risques, propriété intellectuelle, délais.</li>
<li><b>Plan de management des approvisionnements</b> et <b>énoncé des travaux</b> (SOW) ou termes de référence.</li>
<li><b>Documents d'appel d'offres :</b> RFI (information), RFQ (prix), RFP (proposition de solution).</li>
<li><b>Conférence des soumissionnaires :</b> même information pour tous les fournisseurs (équité).</li>
<li><b>Critères de sélection :</b> capacité, coût total, expérience, approche technique, stabilité financière, <b>critères de durabilité et de sécurité</b>.</li>
<li><b>Négociation</b> et attribution. Stratégie de négociation : objectifs, marges de manœuvre, BATNA (meilleure solution de rechange), gagnant-gagnant.</li>
<li><b>Gérer le contrat :</b> suivre la performance (inspections, audits, revues), gérer les réclamations, payer selon les termes.</li>
<li><b>Clôturer :</b> vérifier que tous les livrables sont acceptés, régler les réclamations, archiver, évaluer le fournisseur.</li></ol>
<h2>Types de contrats</h2>
<table><tr><th>Type</th><th>Risque principal pour</th><th>Quand</th></tr>
<tr><td><b>Prix fixe ferme (FFP)</b></td><td>Fournisseur</td><td>Périmètre bien défini.</td></tr>
<tr><td>Prix fixe avec intéressement (FPIF)</td><td>Partagé</td><td>Incitation à la performance avec un plafond.</td></tr>
<tr><td>Prix fixe avec ajustement économique (FP-EPA)</td><td>Partagé</td><td>Contrats longs, inflation.</td></tr>
<tr><td>Coût + honoraires fixes (CPFF)</td><td>Acheteur</td><td>Périmètre incertain.</td></tr>
<tr><td>Coût + intéressement (CPIF)</td><td>Acheteur (partagé)</td><td>Partage des économies ou dépassements.</td></tr>
<tr><td>Coût + prime (CPAF)</td><td>Acheteur</td><td>Prime selon une évaluation subjective.</td></tr>
<tr><td><b>Temps et matériel (T&M)</b></td><td>Acheteur</td><td>Petits travaux, renfort, périmètre flou. Prévoir un plafond.</td></tr></table>
<h2>Contrats agiles</h2>
<p>Périmètre variable, prix ou durée fixe par itération : contrat cadre avec avenants par sprint, <b>T&M plafonné</b>, prix fixe par incrément, « money for nothing / change for free » (le client peut arrêter tôt ou échanger des fonctionnalités de même taille), priorités révisables.</p>
<h2>Calcul : Point of Total Assumption (PTA), contrats FPIF</h2>
<p><span class="formula">PTA = ((Prix plafond − Prix cible) / Part de l'acheteur) + Coût cible</span>. Au-delà du PTA, le vendeur supporte tous les surcoûts.</p>
<div class="trap">Pièges : 1) Seule une modification <b>écrite et approuvée</b> du contrat est valable (pas d'accord verbal). 2) Une réclamation contestée se règle d'abord par la <b>négociation</b>, puis par les modes alternatifs (ADR : médiation, arbitrage) avant le tribunal. 3) Le chef de projet ne contacte pas un fournisseur hors du cadre défini par les achats ou le juridique.</div>` },
      { id: "l6", titre: "3.6 Planifier et gérer les finances (PR6)", quiz: ["PR-6"], html: `${en("PR", 6)}
<h2>Estimer et budgétiser</h2>
<table><tr><th>Méthode</th><th>Description</th><th>Précision</th></tr>
<tr><td>Analogique (top-down)</td><td>Basée sur un projet similaire.</td><td>Rapide, peu précise.</td></tr>
<tr><td>Paramétrique</td><td>Relation statistique (coût par m², par point de fonction).</td><td>Bonne si les données sont fiables.</td></tr>
<tr><td>Ascendante (bottom-up)</td><td>Somme des estimations détaillées des lots de travail.</td><td>La plus précise, la plus longue.</td></tr>
<tr><td>Trois points (PERT)</td><td>(O + 4M + P) / 6</td><td>Prend en compte l'incertitude.</td></tr></table>
<p>Fourchettes : estimation grossière (ROM) <b>−25 % à +75 %</b> au démarrage ; estimation définitive <b>−5 % à +10 %</b>.</p>
<h2>Structure du budget</h2>
<table><tr><th>Niveau</th><th>Contenu</th><th>Qui le contrôle</th></tr>
<tr><td>Estimations des activités + <b>réserves pour aléas</b> (contingency)</td><td>Pour les risques <b>identifiés</b> (« known unknowns »).</td><td>Chef de projet</td></tr>
<tr><td>= <b>Baseline des coûts</b> (BAC)</td><td>Base de mesure de la performance (EVM).</td><td>Chef de projet</td></tr>
<tr><td>+ <b>Réserve de gestion</b> (management reserve)</td><td>Pour les risques <b>non identifiés</b> (« unknown unknowns »).</td><td>Direction / sponsor (accès via changement)</td></tr>
<tr><td>= <b>Budget total</b> du projet</td><td></td><td></td></tr></table>
<ul><li><b>Besoins de financement :</b> le financement arrive souvent par tranches. Le <b>rapprochement avec la limite de financement</b> peut obliger à replanifier des activités.</li>
<li><b>Quantifier les réserves :</b> valeur monétaire attendue (EMV) des risques, simulation de Monte-Carlo, pourcentage du budget.</li>
<li><b>Suivi :</b> EVM (voir le module Formules), courbe en S, prévisions (EAC, ETC, TCPI), tableaux de bord.</li>
<li><b>Anticiper</b> les difficultés : inflation, taux de change, coupes budgétaires, hausse des coûts des matières premières.</li>
<li><b>Travailler avec la gouvernance :</b> au-delà des seuils de tolérance, l'écart est remonté selon la voie d'escalade définie.</li>
<li><b>Finances agiles :</b> coût par sprint = coût de l'équipe × durée ; budget par incrément ; burn rate.</li></ul>
<div class="trap">Pièges : 1) Utiliser la réserve de gestion exige l'approbation de la direction, via changement. 2) Les coûts irrécupérables (sunk costs) ne doivent pas influencer la décision de poursuivre un projet. 3) Le coût d'opportunité = la valeur de l'option non choisie.</div>` },
      { id: "l7", titre: "3.7 Planifier et optimiser la qualité (PR7)", quiz: ["PR-7"], html: `${en("PR", 7)}
<h2>Concepts</h2>
<ul><li><b>Qualité</b> = degré de conformité aux exigences. <b>Grade</b> = catégorie de caractéristiques (une voiture d'entrée de gamme peut être de haute qualité). Une faible qualité est toujours un problème, un grade bas ne l'est pas forcément.</li>
<li><b>Précision</b> (resserrement des mesures) ≠ <b>exactitude</b> (proximité de la valeur cible).</li>
<li><b>Prévention plutôt qu'inspection</b> : il coûte moins cher d'empêcher un défaut que de le corriger.</li>
<li><b>Gestion de la qualité</b> (assurance qualité : les processus sont-ils suivis et efficaces ? audits) ≠ <b>contrôle qualité</b> (le livrable est-il conforme ? inspection, tests).</li>
<li>Responsabilité : la direction est responsable de la qualité de l'organisation ; chaque membre de l'équipe de la qualité de son travail.</li></ul>
<h2>Coût de la qualité (CoQ)</h2>
<table><tr><th>Coûts de conformité</th><th>Coûts de non-conformité</th></tr>
<tr><td><b>Prévention :</b> formation, documentation, équipements, temps pour bien faire.<br><b>Évaluation :</b> tests, inspections, audits.</td><td><b>Défaillances internes :</b> reprises, rebuts (trouvés par le projet).<br><b>Défaillances externes :</b> garanties, rappels, perte de réputation, responsabilité (trouvés par le client). <b>Les plus chers.</b></td></tr></table>
<h2>Outils</h2>
<table><tr><th>Outil</th><th>Usage</th></tr>
<tr><td>Diagramme de cause à effet (Ishikawa, arête de poisson)</td><td>Trouver les causes racines.</td></tr>
<tr><td>Pareto</td><td>80 % des problèmes viennent de 20 % des causes : prioriser.</td></tr>
<tr><td>Carte de contrôle</td><td>Stabilité du processus : limites de contrôle (UCL/LCL, ±3σ) ≠ limites de spécification (exigences client). <b>Règle des 7 points</b> consécutifs d'un même côté = hors contrôle.</td></tr>
<tr><td>Histogramme, diagramme de dispersion, feuille de relevé, logigramme</td><td>Analyse des données et des processus.</td></tr>
<tr><td>Échantillonnage statistique, plans d'expériences (DOE)</td><td>Tester efficacement, identifier les facteurs qui influencent la qualité.</td></tr>
<tr><td>5 pourquoi, analyse des causes racines</td><td>Remonter à la cause.</td></tr></table>
<h2>Amélioration continue et approches</h2>
<p>PDCA (Plan-Do-Check-Act, Deming), Kaizen, Six Sigma (DMAIC), Lean (élimination des gaspillages). En agile : DoD, tests automatisés, intégration continue, TDD, pair programming, rétrospectives.</p>
<h2>Conformité réglementaire et durabilité</h2>
<p>Les normes et réglementations (ISO, sécurité, environnement, accessibilité, données personnelles) deviennent des <b>exigences qualité obligatoires</b>. La durabilité entre dans le CoQ : choix de matériaux, consommation d'énergie, durée de vie, recyclabilité.</p>` },
      { id: "l8", titre: "3.8 Planifier et gérer l'échéancier (PR8)", quiz: ["PR-8"], html: `${en("PR", 8)}
<h2>En prédictif</h2>
<ol><li>Définir les activités (à partir des lots de travail), puis les séquencer.</li>
<li><b>Dépendances :</b> FS (fin-début, la plus courante), SS, FF, SF. Obligatoires (hard logic), discrétionnaires (soft logic), externes, internes. <b>Avance</b> (lead) = chevauchement ; <b>retard</b> (lag) = attente.</li>
<li>Estimer les durées (analogique, paramétrique, trois points, ascendante).</li>
<li>Développer l'échéancier : <b>méthode du chemin critique (CPM)</b>.</li>
<li>Établir la baseline, suivre, analyser les écarts (SV, SPI), mettre à jour.</li></ol>
<h2>Chemin critique</h2>
<ul><li>Le <b>plus long chemin</b> du réseau = la durée minimale du projet. Marge totale = 0 (en général).</li>
<li><b>Passe avant :</b> ES = max(EF des prédécesseurs) ; EF = ES + durée − 1 (en jours, convention « début jour 1 ») ou ES + durée (convention « début 0 »).</li>
<li><b>Passe arrière :</b> LF = min(LS des successeurs) ; LS = LF − durée (+1 selon la convention).</li>
<li><b>Marge totale</b> = LS − ES = LF − EF (retard possible sans décaler la fin du projet). <b>Marge libre</b> = retard possible sans retarder le successeur.</li>
<li>Plusieurs chemins critiques = risque plus élevé.</li></ul>
<h2>Compression</h2>
<table><tr><th>Technique</th><th>Comment</th><th>Effet secondaire</th></tr>
<tr><td><b>Crashing</b></td><td>Ajouter des ressources sur les activités critiques (choisir le coût le plus faible par jour gagné).</td><td><b>Augmente le coût.</b></td></tr>
<tr><td><b>Fast tracking</b></td><td>Exécuter en parallèle des activités prévues en séquence.</td><td><b>Augmente le risque</b> et les reprises.</td></tr></table>
<p>On ne compresse que les activités <b>du chemin critique</b>. Ajouter des ressources à une activité non critique ne raccourcit pas le projet.</p>
<h2>En agile</h2>
<ul><li><b>Timeboxing :</b> sprints de 1 à 4 semaines.</li>
<li><b>Story points</b> et <b>planning poker</b> (suite de Fibonacci) ; estimation relative par affinité (T-shirt sizing).</li>
<li><b>Vélocité</b> = points terminés par sprint (moyenne de plusieurs sprints). Nombre de sprints restants ≈ points restants / vélocité. La vélocité <b>ne se compare pas</b> entre équipes.</li>
<li><b>Plan de release</b>, roadmap, jalons. En Kanban : lead time, cycle time, débit (throughput).</li>
<li>Hybride : jalons fixes (contractuels, réglementaires) et sprints entre les jalons.</li></ul>
<h2>Autres notions</h2>
<p>Coordination avec les autres projets et les opérations (fenêtres de mise en production, ressources partagées), benchmarks et données historiques, méthode de la chaîne critique (tampons de projet et d'alimentation), loi de Parkinson (le travail s'étend pour remplir le temps disponible), syndrome de l'étudiant (on commence au dernier moment).</p>` },
      { id: "l9", titre: "3.9 Évaluer l'état du projet (PR9)", quiz: ["PR-9"], html: `${en("PR", 9)}
<h2>Métriques</h2>
<table><tr><th>Type</th><th>Exemples</th></tr>
<tr><td>Prédictif</td><td>EVM (SV, CV, SPI, CPI, EAC), % d'avancement, jalons atteints, écarts à la baseline.</td></tr>
<tr><td>Agile</td><td>Vélocité, burndown, burnup, CFD, lead time, cycle time, débit, taux de défauts, valeur livrée.</td></tr>
<tr><td>Valeur et résultats</td><td>KPI métier, satisfaction client (NPS), adoption, bénéfices réalisés.</td></tr></table>
<p>Bonnes métriques : <b>SMART</b>, utiles à la décision, peu nombreuses. Attention aux métriques « de vanité » et à l'effet Hawthorne (on améliore ce qui est mesuré, parfois au détriment du reste). Le <b>rapprochement</b> consiste à vérifier la cohérence entre sources (temps saisi, coûts réels, avancement déclaré).</p>
<h2>Les artefacts</h2>
<ul><li><b>Identifier et adapter</b> les artefacts nécessaires (tailoring) : pas plus que ce qui sert.</li>
<li>S'assurer qu'ils sont <b>créés, revus, mis à jour et documentés</b>, avec une gestion de version (gestion de la configuration).</li>
<li><b>Accessibilité :</b> les bonnes personnes doivent pouvoir les consulter (référentiel partagé, droits d'accès, formats accessibles).</li>
<li>Évaluer régulièrement si la gestion des artefacts est efficace (sont-ils utilisés ? à jour ?).</li></ul>
<h2>Lire les graphiques</h2>
<ul><li><b>Burndown :</b> travail restant. Réel au-dessus de l'idéal = retard. Plat = rien de terminé (stories trop grosses ou obstacle).</li>
<li><b>Burnup :</b> travail terminé et ligne de périmètre total. Hausse de la ligne de périmètre = ajout de périmètre.</li>
<li><b>CFD :</b> bandes par état ; une bande qui s'élargit = goulot.</li>
<li><b>Courbe en S :</b> PV, EV, AC cumulés.</li></ul>
<h2>Communiquer l'état</h2>
<p>Rapport de performance adapté au public, transparence (pas d'indicateurs « verts » artificiels, pas de « watermelon reporting » vert dehors, rouge dedans), tendances et prévisions plutôt que photographie, actions correctives proposées.</p>` },
      { id: "l10", titre: "3.10 Gérer la clôture du projet ou de la phase (PR10)", quiz: ["PR-10"], html: `${en("PR", 10)}
<h2>Les étapes</h2>
<ol><li>Vérifier que <b>tous les critères de clôture</b> sont remplis (définis dans le plan ou la charte).</li>
<li>Obtenir l'<b>acceptation formelle</b> des livrables et de la fin du projet par les parties prenantes autorisées (client, sponsor).</li>
<li><b>Valider la préparation au transfert</b> : opérations formées, documentation, support, critères de transition, période d'hypercare.</li>
<li><b>Clôturer les contrats</b> : livrables acceptés, réclamations réglées, paiements finaux, évaluation des fournisseurs.</li>
<li><b>Clôture financière</b> : derniers coûts, comptes fermés, réserves restituées.</li>
<li><b>Leçons apprises finales et rétrospective</b>, archivage, mise à jour des OPA.</li>
<li><b>Libérer les ressources</b> et reconnaître la contribution de l'équipe.</li>
<li>Rapport final : performance, objectifs atteints ou non, bénéfices attendus.</li></ol>
<h2>Cas particuliers</h2>
<ul><li><b>Projet arrêté prématurément</b> (business case invalide, décision du sponsor) : on effectue quand même la clôture complète, en documentant les raisons et l'état des livrables.</li>
<li><b>Clôture de phase :</b> revue de fin de phase (« phase gate ») et décision de poursuivre ou non.</li>
<li><b>Agile :</b> chaque sprint se « clôture » par la revue et la rétrospective ; la release finale suit le même processus d'acceptation et de transfert.</li>
<li>Le client refuse de signer alors que les critères d'acceptation sont remplis : revenir aux critères convenus, comprendre ses réserves, documenter et escalader selon la gouvernance si nécessaire.</li></ul>
<div class="trap">Piège : le projet n'est pas terminé quand le livrable est remis. Il l'est quand l'acceptation, le transfert, la clôture administrative et contractuelle et les leçons apprises sont faits.</div>` }
    ]
  });
})();
