const stations = [
{title:"Dans l’espace",tag:"Espace",color:"#69d9fc",activities:[1,5],award:"Observateur des étoiles",lessons:[
["Les premiers voyages","En 1957, Spoutnik 1 envoie un signal radio depuis l’orbite terrestre. La même année, la chienne Laïka devient le premier animal en orbite. En 1961, Youri Gagarine fait le tour de la Terre. Valentina Terechkova est la première femme dans l’espace en 1963. En 1965, Alexeï Leonov quitte son vaisseau pour la première sortie dans l’espace."],
["Un laboratoire en orbite","À bord de Mir, les cosmonautes partageaient les repas, réparaient les appareils et étudiaient la vie en apesanteur. Pour comparer deux plantes, on peut mesurer leur taille chaque jour et noter les différences."],
["Et demain ?","Un lanceur place un satellite artificiel en orbite. Certains satellites observent les nuages, d’autres transmettent nos messages. Pour vivre plus loin de la Terre, les équipages devront produire de la nourriture et recycler l’eau."]],words:"une orbite — орбита · un lanceur — ракета-носитель · un équipage — экипаж"},
{title:"À toute vitesse !",tag:"Transport",color:"#ffac83",activities:[2],award:"Pilote de ligne",lessons:[
["Du rail à la grande vitesse","Les locomotives à vapeur tiraient les premiers trains de grandes lignes. Aujourd’hui, des trains électriques à grande vitesse relient des villes éloignées. Le Shinkansen circule au Japon depuis 1964. En France, le premier TGV commercial relie Paris à Lyon en 1981."],
["Le courrier prend l’avion","Jean Mermoz, Henri Guillaumet et Antoine de Saint-Exupéry ont transporté le courrier sur les lignes de l’Aéropostale. Ils traversaient la mer ou les montagnes malgré le mauvais temps. Saint-Exupéry a aussi raconté la vie des pilotes dans ses livres."],
["Quel véhicule choisir ?","Le train arrive souvent en centre-ville mais dépend des rails. L’avion traverse les océans mais demande un aéroport. Pour aller en orbite, il faut un lanceur. Sergueï Korolev a dirigé la conception des fusées des premiers vols spatiaux soviétiques. Les fusées européennes Ariane lancent des satellites. Quel moyen de transport préfères-tu et pourquoi ?"]],words:"les rails — рельсы · le courrier — почта · traverser — пересекать"},
{title:"Les inventions",tag:"Inventions",color:"#a8edbd",activities:[4],award:"Jeune inventeur",lessons:[
["Une carte toute petite","Au XXᵉ siècle, Roland Moreno développe la carte à puce. La petite puce électronique conserve des informations. Quand on insère la carte dans un lecteur, les deux appareils peuvent échanger des données."],
["Comment voyage une image ?","Une caméra transforme la lumière en signal. On transmet ce signal jusqu’au téléviseur, qui recompose l’image sur son écran. Après les premiers écrans en noir et blanc, la couleur puis la télévision numérique changent notre façon de voir le monde."],
["De la chaîne hi-fi au Walkman","Le Walkman à cassette permet d’emporter sa musique et de l’écouter au casque. Des composants plus petits rendent les appareils plus faciles à transporter. Mais que fait-on d’un appareil quand on le remplace ? Réparer et réutiliser sont aussi des choix techniques."]],words:"une puce — микрочип · un écran — экран · un casque — наушники"},
{title:"Les merveilles",tag:"Cinéma",color:"#c4a4ff",activities:[3],award:"Architecte des illusions",lessons:[
["Voyager sans quitter son siège","Près de Poitiers, le Futuroscope invite le public à découvrir des images et des sensations. Un très grand écran occupe presque tout le champ de vision. Avec la 3D, chaque œil reçoit une image légèrement différente : on perçoit le relief."],
["Le Tapis magique","Dans l’ancienne salle du Tapis magique, un écran se trouvait devant le public et un autre sous ses pieds. En voyant le paysage défiler en dessous, on avait l’impression de voler."],
["Inventer une attraction","Un simulateur coordonne le mouvement des sièges avec les images. Le vent et le son peuvent renforcer la sensation de vitesse. Demain, le spectateur choisira peut-être lui-même le trajet. « Tu viens essayer le simulateur ? — Volontiers ! » Pour refuser : « Merci, mais je préfère rester ici. »"]],words:"le relief — объём · un siège — кресло · une projection — проекция"},
{title:"Science et avenir",tag:"Avenir",color:"#f0c26f",activities:[6,7],award:"Chercheur de demain",lessons:[
["Des ailes et des limites","Dans le mythe grec, Dédale fabrique des ailes pour fuir avec son fils Icare. Malgré le conseil de son père, Icare monte trop près du soleil. La cire fond et il tombe. Inventer donne une liberté nouvelle, mais oblige aussi à prévoir les risques."],
["Observer avant de conclure","Une plante près de la fenêtre pousse plus vite. Est-ce la lumière ? Voilà une hypothèse. Comparons deux plantes avec la même quantité d’eau. Un chercheur doit être attentif, patient et prêt à changer d’avis. Une observation isolée ne suffit pas pour conclure."],
["Une source magique","Imaginons une source dont l’eau permettrait de vivre toujours. Qui pourrait y boire ? Les ressources suffiraient-elles à tous ? À partir du thème du récit « Une source magique », discute de l’immortalité. « À mon avis…, parce que… » Écoute un autre avis puis réponds : « Je comprends, mais… »"]],words:"une hypothèse — гипотеза · un risque — риск · l’immortalité — бессмертие"}];
const activities=["La prononciation des explorateurs","Le laboratoire des mots","La machine à voyager dans le temps","Le journal d’un jeune inventeur","Un appel depuis la station spatiale","Imagine le monde de demain !","Centre de contrôle"];
const skills=["Phonétique","Lexique","Grammaire","Lecture","Écoute","Expression","Évaluation"];
const journal=`Lundi, dans le train du retour, j’ai remarqué quelque chose de curieux. Ma petite sœur voulait lire, mais la lumière au-dessus de son siège ne marchait plus. Elle a fermé son livre avec regret. Alors, j’ai dessiné dans mon carnet une lampe qui se fixe sur la couverture d’un livre.

Mardi, au club de sciences, Lina m’a prêté une petite lampe et une pince. Nous avons construit un premier modèle. Il éclairait bien la page de gauche, mais celle de droite restait dans l’ombre. « Et si on changeait la position de la lampe ? » a proposé Lina. Nous avons essayé trois positions et noté les résultats dans un tableau.

Mercredi, ma sœur a testé notre invention. Elle a lu deux chapitres sans déranger son voisin. Pourtant, la pince a laissé une marque sur son livre préféré. Il faut donc protéger les pages. Demain, nous ajouterons un morceau de tissu autour de la pince. Quand nous aurons terminé ce travail, nous présenterons notre modèle à la classe.

Je pensais qu’un inventeur devait surtout avoir de bonnes idées. Maintenant, je crois qu’il doit aussi observer les petits problèmes, écouter les autres et recommencer.`;
const tests=["Grammaire","Lexique et découvertes","Mission finale"];
// Each row contains the prompt, the key, distractors (empty for written answers), and feedback.
const banks={
1:[
["Dans « plan », quel son nasal entends-tu ?","[ɑ̃]","[ɔ̃]|[ɛ̃]","Plan, temps et savant ont le son [ɑ̃]."],
["Quel mot se termine par le même son que « nom » ?","ballon","chemin|savant","Nom, ballon et station se terminent par [ɔ̃]."],
["Complète la série : matin, demain, …","chemin","","La fin de ces trois mots se prononce [ɛ̃]."],
["Que vont observer Martin et le savant ?","une plante","un moteur|un train","Écoute la dernière phrase : « Ils observeront une plante »."]],
2:[
["Associe « un lanceur » à sa définition.","une fusée qui place un satellite en orbite","un appareil qui reçoit les images|un véhicule sur rails","Un lanceur transporte une charge dans l’espace."],
["Associe « le courrier » à son sens.","les lettres à transporter","les rails du train|les sièges de l’avion","Les pilotes de l’Aéropostale transportaient des lettres."],
["Classe le Shinkansen.","transport ferroviaire","aviation|cinéma","Ce train japonais roule sur des rails."],
["Classe le simulateur du Futuroscope.","loisirs et cinéma","poste aérienne|transport ferroviaire","Ses mouvements accompagnent les images."],
["Complète : le téléviseur affiche une image sur son …","écran","","On regarde l’image sur un écran."]],
3:[
["Au présent : nous … le train (prendre).","prenons","","Nous prenons, mais ils prennent."],
["Demain, vous … le simulateur (voir).","verrez","voyez|avez vu","Le radical du futur est verr- et la terminaison est -ez."],
["Quand elle … à la gare, elle appellera Zépi (arriver).","sera arrivée","","Arriver se conjugue avec être. Arrivée s’accorde avec elle."],
["Le siège est vide. « Il sera parti. » Que signifie cette phrase ?","Je suppose qu’il est déjà parti.","Je lui demande de partir.|Je vois son départ.","Le futur antérieur exprime ici une supposition sur le passé."],
["« Tu dois attacher ta ceinture. » Que marque devoir ?","une obligation","une invitation|une hypothèse sur le passé","Il s’agit d’une règle à respecter."]],
4:[
["Où l’idée de la lampe est-elle née ?","dans un train","dans une fusée|dans une bibliothèque","Le narrateur observe sa sœur dans le train du retour."],
["Pourquoi Lina propose-t-elle de déplacer la lampe ?","Une page reste dans l’ombre.","La pile est vide.|La pince est cassée.","Seule la page de gauche est bien éclairée."],
["Combien de positions les élèves testent-ils ?","trois","deux|quatre","Ils comparent trois positions dans un tableau."],
["À quoi servira le tissu ?","à protéger les pages","à cacher la lumière|à décorer le siège","La pince a laissé une marque."],
["Quelle leçon le narrateur retient-il ?","Il faut écouter et refaire des essais.","La première idée suffit.|Un inventeur travaille toujours seul.","Il apprend en observant puis en améliorant son modèle."]],
5:[
["D’où Zépi téléphone-t-il ?","d’une station spatiale","d’un train|d’un avion","Zépi dit qu’il est à bord de la station."],
["Que voit-il par la fenêtre ?","les océans, les continents et les nuages","la surface de Mars|les rails et les gares","Zépi regarde la Terre."],
["Pourquoi observer des plantes ?","pour apprendre à produire de la nourriture","pour décorer la station|pour fabriquer du papier","Les futurs voyageurs auront besoin de nourriture."],
["À qui enverra-t-il les résultats ?","aux scientifiques sur Terre","aux pilotes de ligne|aux visiteurs du parc","Les scientifiques étudieront les observations."],
["Quand reviendra-t-il sur Terre ?","dans deux semaines","demain matin|dans deux mois","L’équipage aura préparé un rapport avant son départ."],
["Quel conseil donne-t-il à Léa ?","Continuer à poser des questions.","Acheter un télescope.|Voyager seule.","Pour Zépi, une question peut être le début d’une découverte."]]};
