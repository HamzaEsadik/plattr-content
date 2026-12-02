export default [
  {
    id: 'skyr-berry-bowl', slots: 'breakfast|snack', serves: 2, active: 5, total: 5, cuisine: 'nordic', tags: 'kidFriendly',
    title: ['Skyr berry bowl', 'Skyr-Beeren-Bowl', 'Bol de skyr con frutos rojos', 'Bol de skyr aux fruits rouges'],
    summary: ['Thick skyr, berries and seeds: high protein in five minutes.', 'Cremiger Skyr mit Beeren und Kernen: viel Eiweiß in fünf Minuten.', 'Skyr cremoso con frutos rojos y semillas: mucha proteína en cinco minutos.', 'Skyr onctueux, fruits rouges et graines : plein de protéines en cinq minutes.'],
    ing: [['skyr', 500, 'g'], ['frozen-berries', 150, 'g'], ['sunflower-seeds', 20, 'g'], ['honey', 1, 'tbsp']],
    steps: [
      ['Thaw {{qty:frozen-berries}} berries for a few minutes or warm them briefly in a pan.', 'Lass {{qty:frozen-berries}} Beeren kurz antauen oder erwärme sie kurz in einer Pfanne.', 'Deja descongelar {{qty:frozen-berries}} de frutos rojos unos minutos o caliéntalos brevemente en una sartén.', 'Laissez décongeler {{qty:frozen-berries}} de fruits rouges quelques minutes ou réchauffez-les brièvement à la poêle.'],
      ['Divide {{qty:skyr}} skyr between two bowls, top with the berries, {{qty:sunflower-seeds}} seeds and {{qty:honey}} honey.', 'Verteile {{qty:skyr}} Skyr auf zwei Schalen und gib die Beeren, {{qty:sunflower-seeds}} Kerne und {{qty:honey}} Honig darauf.', 'Reparte {{qty:skyr}} de skyr en dos boles y cubre con los frutos rojos, {{qty:sunflower-seeds}} de pipas y {{qty:honey}} de miel.', 'Répartissez {{qty:skyr}} de skyr dans deux bols, ajoutez les fruits, {{qty:sunflower-seeds}} de graines et {{qty:honey}} de miel.'],
    ],
  },
  {
    id: 'cheese-herb-omelette', slots: 'breakfast|lunch', serves: 2, active: 10, total: 10, eq: 'stovetop', cuisine: 'french', tags: 'kidFriendly',
    title: ['Cheese and herb omelette', 'Käse-Kräuter-Omelett', 'Tortilla francesa de queso y hierbas', 'Omelette au fromage et aux fines herbes'],
    summary: ['Fluffy eggs with Gouda and chives, ready in ten minutes.', 'Lockere Eier mit Gouda und Schnittlauch, in zehn Minuten fertig.', 'Huevos esponjosos con gouda y cebollino, listos en diez minutos.', 'Des œufs moelleux au gouda et à la ciboulette, prêts en dix minutes.'],
    ing: [['eggs', 6, 'pcs'], ['grated-cheese', 60, 'g'], ['chives', 0.5, 'pcs'], ['butter', 10, 'g'], ['salt', 0.5, 'tsp'], ['black-pepper', 0.25, 'tsp']],
    steps: [
      ['Whisk {{qty:eggs}} eggs with salt and pepper. Chop {{qty:chives}} chives.', 'Verquirle {{qty:eggs}} Eier mit Salz und Pfeffer. Hacke {{qty:chives}} Schnittlauch.', 'Bate {{qty:eggs}} huevos con sal y pimienta. Pica {{qty:chives}} de cebollino.', 'Battez {{qty:eggs}} œufs avec le sel et le poivre. Ciselez {{qty:chives}} de ciboulette.'],
      ['Melt {{qty:butter}} butter in a pan, pour in half the eggs and cook for {{time:2}}.', 'Schmilz {{qty:butter}} Butter in einer Pfanne, gib die Hälfte der Eier hinein und gare sie {{time:2}}.', 'Derrite {{qty:butter}} de mantequilla en una sartén, vierte la mitad del huevo y cuaja {{time:2}}.', 'Faites fondre {{qty:butter}} de beurre dans une poêle, versez la moitié des œufs et laissez cuire {{time:2}}.', { timer: 2 }],
      ['Scatter over half of {{qty:grated-cheese}} cheese and the chives, fold and slide onto a plate. Repeat.', 'Streue die Hälfte von {{qty:grated-cheese}} Käse und Schnittlauch darüber, klappe das Omelett zu und gleite es auf einen Teller. Wiederhole das.', 'Esparce la mitad de {{qty:grated-cheese}} de queso y el cebollino, dobla y pásala a un plato. Repite.', 'Parsemez la moitié de {{qty:grated-cheese}} de fromage et de ciboulette, pliez et faites glisser sur une assiette. Recommencez.'],
    ],
  },
  {
    id: 'overnight-oats-apple-cinnamon', slots: 'breakfast', serves: 2, active: 5, total: 485, cuisine: 'international', tags: 'kidFriendly',
    title: ['Apple cinnamon overnight oats', 'Apfel-Zimt-Overnight-Oats', 'Avena nocturna de manzana y canela', 'Overnight oats pomme-cannelle'],
    summary: ['Soak tonight, eat tomorrow: oats, milk, apple and cinnamon.', 'Heute einweichen, morgen essen: Haferflocken, Milch, Apfel und Zimt.', 'Déjala en remojo esta noche y cómela mañana: avena, leche, manzana y canela.', 'À préparer le soir, à déguster le matin : avoine, lait, pomme et cannelle.'],
    ing: [['oats', 100, 'g'], ['milk', 250, 'ml'], ['natural-yogurt', 150, 'g'], ['apples', 1, 'pcs'], ['cinnamon', 1, 'tsp'], ['honey', 1, 'tbsp']],
    steps: [
      ['Mix {{qty:oats}} oats with {{qty:milk}} milk, {{qty:natural-yogurt}} yoghurt and {{qty:cinnamon}} cinnamon in two jars.', 'Mische {{qty:oats}} Haferflocken mit {{qty:milk}} Milch, {{qty:natural-yogurt}} Joghurt und {{qty:cinnamon}} Zimt in zwei Gläsern.', 'Mezcla {{qty:oats}} de avena con {{qty:milk}} de leche, {{qty:natural-yogurt}} de yogur y {{qty:cinnamon}} de canela en dos tarros.', 'Mélangez {{qty:oats}} d’avoine avec {{qty:milk}} de lait, {{qty:natural-yogurt}} de yaourt et {{qty:cinnamon}} de cannelle dans deux bocaux.'],
      ['Cover and leave in the fridge overnight, at least {{time:480}}.', 'Abdecken und über Nacht in den Kühlschrank stellen, mindestens {{time:480}}.', 'Tapa y deja en la nevera toda la noche, al menos {{time:480}}.', 'Couvrez et laissez au réfrigérateur toute la nuit, au moins {{time:480}}.'],
      ['In the morning grate {{qty:apples}} apple over the top and drizzle with {{qty:honey}} honey.', 'Reibe morgens {{qty:apples}} Apfel darüber und beträufle alles mit {{qty:honey}} Honig.', 'Por la mañana ralla {{qty:apples}} manzana por encima y añade {{qty:honey}} de miel.', 'Le matin, râpez {{qty:apples}} pomme par-dessus et arrosez de {{qty:honey}} de miel.'],
    ],
  },
  {
    id: 'quark-pancakes', slots: 'breakfast', serves: 2, active: 15, total: 15, eq: 'stovetop', cuisine: 'german', tags: 'kidFriendly',
    title: ['Quark pancakes with berries', 'Quarkpfannkuchen mit Beeren', 'Tortitas de quark con frutos rojos', 'Pancakes au fromage blanc et fruits rouges'],
    summary: ['Light, protein-rich pancakes made with quark and oats.', 'Leichte, eiweißreiche Pfannkuchen aus Quark und Haferflocken.', 'Tortitas ligeras y ricas en proteína con quark y avena.', 'Des pancakes légers et riches en protéines, au fromage blanc et à l’avoine.'],
    ing: [['quark', 250, 'g'], ['eggs', 2, 'pcs'], ['oats', 60, 'g'], ['baking-powder', 1, 'tsp'], ['frozen-berries', 150, 'g'], ['vegetable-oil', 1, 'tbsp']],
    steps: [
      ['Blend or whisk {{qty:quark}} quark, {{qty:eggs}} eggs, {{qty:oats}} oats and {{qty:baking-powder}} baking powder into a thick batter.', 'Mixe oder verrühre {{qty:quark}} Quark, {{qty:eggs}} Eier, {{qty:oats}} Haferflocken und {{qty:baking-powder}} Backpulver zu einem dicken Teig.', 'Bate {{qty:quark}} de quark, {{qty:eggs}} huevos, {{qty:oats}} de avena y {{qty:baking-powder}} de levadura hasta obtener una masa espesa.', 'Mixez ou fouettez {{qty:quark}} de fromage blanc, {{qty:eggs}} œufs, {{qty:oats}} d’avoine et {{qty:baking-powder}} de levure en une pâte épaisse.'],
      ['Heat {{qty:vegetable-oil}} oil and fry small pancakes for {{time:2}} on each side.', 'Erhitze {{qty:vegetable-oil}} Öl und brate kleine Pfannkuchen {{time:2}} pro Seite.', 'Calienta {{qty:vegetable-oil}} de aceite y fríe tortitas pequeñas {{time:2}} por cada lado.', 'Chauffez {{qty:vegetable-oil}} d’huile et faites cuire de petits pancakes {{time:2}} de chaque côté.', { timer: 2 }],
      ['Warm {{qty:frozen-berries}} berries in the pan and serve them on top.', 'Erwärme {{qty:frozen-berries}} Beeren in der Pfanne und gib sie darüber.', 'Calienta {{qty:frozen-berries}} de frutos rojos en la sartén y sírvelos por encima.', 'Réchauffez {{qty:frozen-berries}} de fruits rouges dans la poêle et servez-les dessus.'],
    ],
  },
  {
    id: 'shakshuka', slots: 'breakfast|lunch|dinner', serves: 2, active: 10, total: 25, eq: 'stovetop', cuisine: 'middle-eastern',
    title: ['Shakshuka', 'Shakshuka', 'Shakshuka', 'Chakchouka'],
    summary: ['Eggs poached in a spiced pepper and tomato sauce.', 'Eier, pochiert in würziger Paprika-Tomaten-Soße.', 'Huevos escalfados en una salsa especiada de pimiento y tomate.', 'Des œufs pochés dans une sauce épicée aux poivrons et tomates.'],
    ing: [['onion', 1, 'pcs'], ['red-pepper', 1, 'pcs'], ['garlic', 2, 'pcs'], ['chopped-tomatoes', 400, 'g'], ['eggs', 4, 'pcs'], ['cumin', 1, 'tsp'], ['paprika', 1, 'tsp'], ['olive-oil', 1, 'tbsp'], ['parsley', 0.5, 'pcs', { opt: true }], ['salt', 0.5, 'tsp']],
    steps: [
      ['Soften {{qty:onion}} onion, {{qty:red-pepper}} pepper and {{qty:garlic}} garlic in {{qty:olive-oil}} oil for {{time:6}}.', 'Dünste {{qty:onion}} Zwiebel, {{qty:red-pepper}} Paprika und {{qty:garlic}} Knoblauch in {{qty:olive-oil}} Öl {{time:6}} an.', 'Sofríe {{qty:onion}} cebolla, {{qty:red-pepper}} pimiento y {{qty:garlic}} ajo en {{qty:olive-oil}} de aceite durante {{time:6}}.', 'Faites revenir {{qty:onion}} oignon, {{qty:red-pepper}} poivron et {{qty:garlic}} ail dans {{qty:olive-oil}} d’huile pendant {{time:6}}.', { timer: 6 }],
      ['Stir in {{qty:cumin}} cumin, {{qty:paprika}} paprika and {{qty:chopped-tomatoes}} tomatoes and simmer for {{time:8}}.', 'Rühre {{qty:cumin}} Kreuzkümmel, {{qty:paprika}} Paprikapulver und {{qty:chopped-tomatoes}} Tomaten ein und köchle alles {{time:8}}.', 'Añade {{qty:cumin}} de comino, {{qty:paprika}} de pimentón y {{qty:chopped-tomatoes}} de tomate y cuece {{time:8}}.', 'Ajoutez {{qty:cumin}} de cumin, {{qty:paprika}} de paprika et {{qty:chopped-tomatoes}} de tomates, puis laissez mijoter {{time:8}}.', { timer: 8 }],
      ['Make four hollows, crack in {{qty:eggs}} eggs, cover and cook for {{time:6}}. Top with {{qty:parsley}} parsley.', 'Drücke vier Mulden hinein, schlage {{qty:eggs}} Eier hinein, decke die Pfanne ab und gare sie {{time:6}}. Mit {{qty:parsley}} Petersilie bestreuen.', 'Haz cuatro huecos, casca {{qty:eggs}} huevos, tapa y cuece {{time:6}}. Decora con {{qty:parsley}} de perejil.', 'Creusez quatre puits, cassez-y {{qty:eggs}} œufs, couvrez et laissez cuire {{time:6}}. Parsemez de {{qty:parsley}} de persil.', { timer: 6 }],
    ],
  },
  {
    id: 'tofu-scramble', slots: 'breakfast|lunch', serves: 2, active: 12, total: 12, eq: 'stovetop', cuisine: 'international',
    title: ['Tofu scramble with spinach', 'Rührtofu mit Spinat', 'Revuelto de tofu con espinacas', 'Brouillade de tofu aux épinards'],
    summary: ['A vegan scramble with tomatoes and spinach, seasoned like eggs.', 'Veganes Rührei-Gefühl mit Tomaten und Spinat.', 'Un revuelto vegano con tomate y espinacas.', 'Une brouillade végane aux tomates et épinards.'],
    ing: [['tofu', 400, 'g'], ['baby-spinach', 100, 'g'], ['cherry-tomatoes', 150, 'g'], ['spring-onions', 0.5, 'pcs'], ['paprika', 0.5, 'tsp'], ['vegetable-oil', 1, 'tbsp'], ['salt', 0.5, 'tsp'], ['black-pepper', 0.25, 'tsp']],
    steps: [
      ['Crumble {{qty:tofu}} tofu with a fork and slice {{qty:spring-onions}} spring onions.', 'Zerdrücke {{qty:tofu}} Tofu mit einer Gabel und schneide {{qty:spring-onions}} Frühlingszwiebeln in Ringe.', 'Desmenuza {{qty:tofu}} de tofu con un tenedor y corta {{qty:spring-onions}} de cebolleta.', 'Émiettez {{qty:tofu}} de tofu à la fourchette et émincez {{qty:spring-onions}} d’oignons nouveaux.'],
      ['Fry the tofu in {{qty:vegetable-oil}} oil with {{qty:paprika}} paprika, salt and pepper for {{time:5}}.', 'Brate den Tofu in {{qty:vegetable-oil}} Öl mit {{qty:paprika}} Paprikapulver, Salz und Pfeffer {{time:5}}.', 'Saltea el tofu en {{qty:vegetable-oil}} de aceite con {{qty:paprika}} de pimentón, sal y pimienta durante {{time:5}}.', 'Faites sauter le tofu dans {{qty:vegetable-oil}} d’huile avec {{qty:paprika}} de paprika, sel et poivre pendant {{time:5}}.', { timer: 5 }],
      ['Add {{qty:cherry-tomatoes}} halved tomatoes, {{qty:baby-spinach}} spinach and the spring onions and stir until the spinach wilts.', 'Gib {{qty:cherry-tomatoes}} halbierte Tomaten, {{qty:baby-spinach}} Spinat und die Frühlingszwiebeln dazu und rühre, bis der Spinat zusammenfällt.', 'Añade {{qty:cherry-tomatoes}} de tomates partidos, {{qty:baby-spinach}} de espinacas y la cebolleta y remueve hasta que las espinacas se ablanden.', 'Ajoutez {{qty:cherry-tomatoes}} de tomates coupées en deux, {{qty:baby-spinach}} d’épinards et les oignons, et remuez jusqu’à ce que les épinards tombent.'],
    ],
  },
  {
    id: 'avocado-egg-toast', slots: 'breakfast|lunch', serves: 2, active: 10, total: 10, eq: 'stovetop', cuisine: 'international',
    title: ['Avocado toast with fried egg', 'Avocado-Toast mit Spiegelei', 'Tostada de aguacate con huevo', 'Tartine avocat et œuf au plat'],
    summary: ['Wholegrain toast, crushed avocado and a runny egg.', 'Vollkornbrot, zerdrückte Avocado und ein weiches Spiegelei.', 'Pan integral, aguacate machacado y un huevo con la yema líquida.', 'Pain complet, avocat écrasé et œuf au jaune coulant.'],
    ing: [['wholegrain-bread', 4, 'pcs'], ['avocado', 1, 'pcs'], ['eggs', 2, 'pcs'], ['lemon', 0.5, 'pcs'], ['chili-flakes', 0.25, 'tsp'], ['vegetable-oil', 1, 'tsp'], ['salt', 0.25, 'tsp']],
    steps: [
      ['Toast {{qty:wholegrain-bread}} slices of bread. Mash {{qty:avocado}} avocado with the juice of {{qty:lemon}} lemon and salt.', 'Toaste {{qty:wholegrain-bread}} Scheiben Brot. Zerdrücke {{qty:avocado}} Avocado mit dem Saft von {{qty:lemon}} Zitrone und Salz.', 'Tuesta {{qty:wholegrain-bread}} rebanadas de pan. Machaca {{qty:avocado}} aguacate con el zumo de {{qty:lemon}} limón y sal.', 'Faites griller {{qty:wholegrain-bread}} tranches de pain. Écrasez {{qty:avocado}} avocat avec le jus de {{qty:lemon}} citron et du sel.'],
      ['Fry {{qty:eggs}} eggs in {{qty:vegetable-oil}} oil for {{time:3}}.', 'Brate {{qty:eggs}} Eier in {{qty:vegetable-oil}} Öl {{time:3}}.', 'Fríe {{qty:eggs}} huevos en {{qty:vegetable-oil}} de aceite durante {{time:3}}.', 'Faites cuire {{qty:eggs}} œufs au plat dans {{qty:vegetable-oil}} d’huile pendant {{time:3}}.', { timer: 3 }],
      ['Spread the avocado on the toast, add the eggs and finish with {{qty:chili-flakes}} chili flakes.', 'Streiche die Avocado aufs Brot, lege die Eier darauf und bestreue alles mit {{qty:chili-flakes}} Chiliflocken.', 'Unta el aguacate en el pan, pon los huevos encima y termina con {{qty:chili-flakes}} de guindilla.', 'Tartinez l’avocat sur le pain, ajoutez les œufs et terminez avec {{qty:chili-flakes}} de piment.'],
    ],
  },
  {
    id: 'chia-coconut-pudding', slots: 'breakfast|snack', serves: 2, active: 5, total: 245, cuisine: 'international',
    title: ['Coconut chia pudding with berries', 'Kokos-Chia-Pudding mit Beeren', 'Pudin de chía y coco con frutos rojos', 'Pudding chia-coco aux fruits rouges'],
    summary: ['Vegan and gluten-free; make it the evening before.', 'Vegan und glutenfrei; am Vorabend zubereiten.', 'Vegano y sin gluten; prepáralo la noche anterior.', 'Végan et sans gluten ; à préparer la veille.'],
    ing: [['chia-seeds', 60, 'g'], ['coconut-milk', 200, 'ml'], ['soy-drink', 200, 'ml'], ['maple-syrup', 1, 'tbsp'], ['frozen-berries', 150, 'g']],
    steps: [
      ['Stir {{qty:chia-seeds}} chia seeds into {{qty:coconut-milk}} coconut milk, {{qty:soy-drink}} soya drink and {{qty:maple-syrup}} maple syrup.', 'Rühre {{qty:chia-seeds}} Chiasamen in {{qty:coconut-milk}} Kokosmilch, {{qty:soy-drink}} Sojadrink und {{qty:maple-syrup}} Ahornsirup.', 'Mezcla {{qty:chia-seeds}} de chía con {{qty:coconut-milk}} de leche de coco, {{qty:soy-drink}} de bebida de soja y {{qty:maple-syrup}} de sirope de arce.', 'Mélangez {{qty:chia-seeds}} de graines de chia avec {{qty:coconut-milk}} de lait de coco, {{qty:soy-drink}} de boisson au soja et {{qty:maple-syrup}} de sirop d’érable.'],
      ['Stir again after {{time:10}}, then chill for at least {{time:240}}.', 'Rühre nach {{time:10}} noch einmal um und stelle alles mindestens {{time:240}} kalt.', 'Remueve de nuevo a los {{time:10}} y refrigera al menos {{time:240}}.', 'Remuez à nouveau après {{time:10}}, puis réfrigérez au moins {{time:240}}.', { timer: 10 }],
      ['Serve topped with {{qty:frozen-berries}} thawed berries.', 'Serviere den Pudding mit {{qty:frozen-berries}} aufgetauten Beeren.', 'Sirve con {{qty:frozen-berries}} de frutos rojos descongelados por encima.', 'Servez avec {{qty:frozen-berries}} de fruits rouges décongelés.'],
    ],
  },
  {
    id: 'banana-oat-porridge', slots: 'breakfast', serves: 2, active: 8, total: 8, eq: 'stovetop', cuisine: 'international', tags: 'kidFriendly',
    title: ['Banana porridge with peanut butter', 'Bananen-Porridge mit Erdnussbutter', 'Porridge de plátano con crema de cacahuete', 'Porridge banane et beurre de cacahuète'],
    summary: ['Warm, creamy oats with banana and a spoon of peanut butter.', 'Warme, cremige Haferflocken mit Banane und einem Löffel Erdnussbutter.', 'Avena caliente y cremosa con plátano y una cucharada de crema de cacahuete.', 'Avoine chaude et crémeuse, banane et une cuillère de beurre de cacahuète.'],
    ing: [['oats', 100, 'g'], ['milk', 400, 'ml'], ['bananas', 1, 'pcs'], ['peanut-butter', 30, 'g'], ['cinnamon', 0.5, 'tsp']],
    steps: [
      ['Bring {{qty:oats}} oats and {{qty:milk}} milk to the boil and simmer for {{time:5}}, stirring.', 'Bringe {{qty:oats}} Haferflocken und {{qty:milk}} Milch zum Kochen und köchle sie unter Rühren {{time:5}}.', 'Lleva a ebullición {{qty:oats}} de avena y {{qty:milk}} de leche y cuece {{time:5}} sin dejar de remover.', 'Portez à ébullition {{qty:oats}} d’avoine et {{qty:milk}} de lait, puis laissez cuire {{time:5}} en remuant.', { timer: 5 }],
      ['Slice {{qty:bananas}} banana and serve on the porridge with {{qty:peanut-butter}} peanut butter and {{qty:cinnamon}} cinnamon.', 'Schneide {{qty:bananas}} Banane in Scheiben und serviere sie mit {{qty:peanut-butter}} Erdnussbutter und {{qty:cinnamon}} Zimt auf dem Porridge.', 'Corta {{qty:bananas}} plátano en rodajas y sírvelo sobre el porridge con {{qty:peanut-butter}} de crema de cacahuete y {{qty:cinnamon}} de canela.', 'Coupez {{qty:bananas}} banane en rondelles et servez sur le porridge avec {{qty:peanut-butter}} de beurre de cacahuète et {{qty:cinnamon}} de cannelle.'],
    ],
  },
  {
    id: 'gluten-free-oat-porridge', slots: 'breakfast', serves: 2, active: 8, total: 8, eq: 'stovetop', cuisine: 'international', tags: 'kidFriendly',
    title: ['Gluten-free apple porridge', 'Glutenfreies Apfel-Porridge', 'Porridge de manzana sin gluten', 'Porridge aux pommes sans gluten'],
    summary: ['Certified gluten-free oats cooked with apple and cinnamon.', 'Glutenfreie Haferflocken, gekocht mit Apfel und Zimt.', 'Avena sin gluten cocida con manzana y canela.', 'Flocons d’avoine sans gluten cuits avec pomme et cannelle.'],
    ing: [['gluten-free-oats', 100, 'g'], ['milk', 400, 'ml'], ['apples', 1, 'pcs'], ['cinnamon', 1, 'tsp'], ['walnuts', 20, 'g']],
    steps: [
      ['Grate {{qty:apples}} apple and cook it with {{qty:gluten-free-oats}} oats and {{qty:milk}} milk for {{time:5}}.', 'Reibe {{qty:apples}} Apfel und koche ihn mit {{qty:gluten-free-oats}} Haferflocken und {{qty:milk}} Milch {{time:5}}.', 'Ralla {{qty:apples}} manzana y cuécela con {{qty:gluten-free-oats}} de avena y {{qty:milk}} de leche durante {{time:5}}.', 'Râpez {{qty:apples}} pomme et faites-la cuire avec {{qty:gluten-free-oats}} d’avoine et {{qty:milk}} de lait pendant {{time:5}}.', { timer: 5 }],
      ['Stir in {{qty:cinnamon}} cinnamon and top with {{qty:walnuts}} chopped walnuts.', 'Rühre {{qty:cinnamon}} Zimt ein und streue {{qty:walnuts}} gehackte Walnüsse darüber.', 'Añade {{qty:cinnamon}} de canela y cubre con {{qty:walnuts}} de nueces picadas.', 'Ajoutez {{qty:cinnamon}} de cannelle et parsemez de {{qty:walnuts}} de noix concassées.'],
    ],
  },
  {
    id: 'cottage-cheese-egg-plate', slots: 'breakfast|lunchbox', serves: 2, active: 12, total: 12, eq: 'stovetop', cuisine: 'nordic',
    title: ['Boiled eggs with cottage cheese and cucumber', 'Gekochte Eier mit Hüttenkäse und Gurke', 'Huevos cocidos con queso cottage y pepino', 'Œufs durs, cottage cheese et concombre'],
    summary: ['A no-bread, high-protein plate that packs well.', 'Ein eiweißreicher Teller ohne Brot, der sich gut mitnehmen lässt.', 'Un plato sin pan y rico en proteína, fácil de llevar.', 'Une assiette riche en protéines, sans pain, facile à emporter.'],
    ing: [['eggs', 4, 'pcs'], ['cottage-cheese', 400, 'g'], ['cucumber', 0.5, 'pcs'], ['radishes', 0.5, 'pcs'], ['chives', 0.5, 'pcs'], ['salt', 0.25, 'tsp'], ['black-pepper', 0.25, 'tsp']],
    steps: [
      ['Boil {{qty:eggs}} eggs for {{time:9}}, then cool them in cold water.', 'Koche {{qty:eggs}} Eier {{time:9}} und schrecke sie in kaltem Wasser ab.', 'Cuece {{qty:eggs}} huevos durante {{time:9}} y enfríalos en agua fría.', 'Faites cuire {{qty:eggs}} œufs pendant {{time:9}}, puis refroidissez-les à l’eau froide.', { timer: 9 }],
      ['Slice {{qty:cucumber}} cucumber and {{qty:radishes}} radishes, and chop {{qty:chives}} chives.', 'Schneide {{qty:cucumber}} Gurke und {{qty:radishes}} Radieschen in Scheiben und hacke {{qty:chives}} Schnittlauch.', 'Corta {{qty:cucumber}} pepino y {{qty:radishes}} rábanos en rodajas y pica {{qty:chives}} de cebollino.', 'Coupez {{qty:cucumber}} concombre et {{qty:radishes}} radis en rondelles et ciselez {{qty:chives}} de ciboulette.'],
      ['Serve the halved eggs with {{qty:cottage-cheese}} cottage cheese, the vegetables, chives, salt and pepper.', 'Serviere die halbierten Eier mit {{qty:cottage-cheese}} Hüttenkäse, dem Gemüse, Schnittlauch, Salz und Pfeffer.', 'Sirve los huevos partidos con {{qty:cottage-cheese}} de queso cottage, las verduras, el cebollino, sal y pimienta.', 'Servez les œufs coupés en deux avec {{qty:cottage-cheese}} de cottage cheese, les légumes, la ciboulette, sel et poivre.'],
    ],
  },
  {
    id: 'smoked-salmon-scrambled-eggs', slots: 'breakfast', serves: 2, active: 8, total: 8, eq: 'stovetop', cuisine: 'nordic',
    title: ['Scrambled eggs with smoked salmon', 'Rührei mit Räucherlachs', 'Huevos revueltos con salmón ahumado', 'Œufs brouillés au saumon fumé'],
    summary: ['Soft eggs, salmon and dill: a weekend breakfast.', 'Cremiges Rührei mit Lachs und Dill: ein Wochenendfrühstück.', 'Huevos cremosos con salmón y eneldo: un desayuno de fin de semana.', 'Œufs crémeux, saumon et aneth : un petit-déjeuner du week-end.'],
    ing: [['eggs', 5, 'pcs'], ['smoked-salmon', 100, 'g'], ['dill', 0.5, 'pcs'], ['butter', 10, 'g'], ['black-pepper', 0.25, 'tsp']],
    steps: [
      ['Whisk {{qty:eggs}} eggs and cook slowly in {{qty:butter}} butter over low heat for {{time:4}}, stirring.', 'Verquirle {{qty:eggs}} Eier und gare sie in {{qty:butter}} Butter bei niedriger Hitze unter Rühren {{time:4}}.', 'Bate {{qty:eggs}} huevos y cuájalos despacio en {{qty:butter}} de mantequilla a fuego bajo durante {{time:4}}, removiendo.', 'Battez {{qty:eggs}} œufs et faites-les cuire doucement dans {{qty:butter}} de beurre à feu doux pendant {{time:4}}, en remuant.', { timer: 4 }],
      ['Fold in {{qty:smoked-salmon}} salmon in strips, then add chopped {{qty:dill}} dill and pepper.', 'Hebe {{qty:smoked-salmon}} Lachs in Streifen unter und gib gehackten {{qty:dill}} Dill und Pfeffer dazu.', 'Incorpora {{qty:smoked-salmon}} de salmón en tiras y añade {{qty:dill}} de eneldo picado y pimienta.', 'Incorporez {{qty:smoked-salmon}} de saumon en lanières, puis ajoutez {{qty:dill}} d’aneth ciselé et du poivre.'],
    ],
  },
  {
    id: 'soy-yogurt-granola-bowl', slots: 'breakfast|snack', serves: 2, active: 15, total: 15, eq: 'oven', cuisine: 'international',
    title: ['Soya yoghurt with quick granola', 'Soja-Joghurt mit schnellem Granola', 'Yogur de soja con granola rápida', 'Yaourt au soja et granola express'],
    summary: ['Vegan yoghurt with oven-toasted oats, seeds and maple syrup.', 'Veganer Joghurt mit im Ofen gerösteten Haferflocken, Kernen und Ahornsirup.', 'Yogur vegano con avena tostada al horno, semillas y sirope de arce.', 'Yaourt végan, avoine grillée au four, graines et sirop d’érable.'],
    ing: [['soy-yogurt', 400, 'g'], ['oats', 60, 'g'], ['sunflower-seeds', 20, 'g'], ['maple-syrup', 2, 'tbsp'], ['apples', 1, 'pcs']],
    steps: [
      ['Mix {{qty:oats}} oats, {{qty:sunflower-seeds}} seeds and {{qty:maple-syrup}} maple syrup, spread on a tray and bake at {{temp:180}} for {{time:10}}.', 'Mische {{qty:oats}} Haferflocken, {{qty:sunflower-seeds}} Kerne und {{qty:maple-syrup}} Ahornsirup, verteile alles auf einem Blech und backe es bei {{temp:180}} {{time:10}}.', 'Mezcla {{qty:oats}} de avena, {{qty:sunflower-seeds}} de pipas y {{qty:maple-syrup}} de sirope, extiende en una bandeja y hornea a {{temp:180}} durante {{time:10}}.', 'Mélangez {{qty:oats}} d’avoine, {{qty:sunflower-seeds}} de graines et {{qty:maple-syrup}} de sirop, étalez sur une plaque et enfournez à {{temp:180}} pendant {{time:10}}.', { timer: 10, temp: 180 }],
      ['Serve {{qty:soy-yogurt}} yoghurt with the granola and {{qty:apples}} diced apple.', 'Serviere {{qty:soy-yogurt}} Joghurt mit dem Granola und {{qty:apples}} gewürfeltem Apfel.', 'Sirve {{qty:soy-yogurt}} de yogur con la granola y {{qty:apples}} manzana en dados.', 'Servez {{qty:soy-yogurt}} de yaourt avec le granola et {{qty:apples}} pomme en dés.'],
    ],
  },
  {
    id: 'ham-cheese-rolls', slots: 'breakfast|lunchbox', serves: 2, active: 5, total: 5, cuisine: 'german', tags: 'kidFriendly',
    title: ['Bread rolls with ham and cheese', 'Brötchen mit Schinken und Käse', 'Panecillos de jamón y queso', 'Petits pains jambon-fromage'],
    summary: ['The classic German breakfast roll, with cucumber.', 'Das klassische Frühstücksbrötchen, mit Gurke.', 'El clásico panecillo alemán del desayuno, con pepino.', 'Le petit pain allemand classique du matin, avec du concombre.'],
    ing: [['bread-rolls', 4, 'pcs'], ['ham', 100, 'g'], ['mozzarella', 125, 'g'], ['butter', 20, 'g'], ['cucumber', 0.25, 'pcs']],
    steps: [
      ['Halve {{qty:bread-rolls}} rolls and spread with {{qty:butter}} butter.', 'Halbiere {{qty:bread-rolls}} Brötchen und bestreiche sie mit {{qty:butter}} Butter.', 'Abre {{qty:bread-rolls}} panecillos y úntalos con {{qty:butter}} de mantequilla.', 'Coupez {{qty:bread-rolls}} petits pains en deux et beurrez-les avec {{qty:butter}} de beurre.'],
      ['Fill with {{qty:ham}} ham, {{qty:mozzarella}} sliced mozzarella and {{qty:cucumber}} cucumber.', 'Belege sie mit {{qty:ham}} Schinken, {{qty:mozzarella}} Mozzarella in Scheiben und {{qty:cucumber}} Gurke.', 'Rellena con {{qty:ham}} de jamón, {{qty:mozzarella}} de mozzarella en rodajas y {{qty:cucumber}} pepino.', 'Garnissez de {{qty:ham}} de jambon, {{qty:mozzarella}} de mozzarella en tranches et {{qty:cucumber}} concombre.'],
    ],
  },
  {
    id: 'quark-herb-dip-bread', slots: 'breakfast|lunchbox', serves: 2, active: 8, total: 8, cuisine: 'german',
    title: ['Herb quark on wholegrain bread', 'Kräuterquark auf Vollkornbrot', 'Quark de hierbas sobre pan integral', 'Fromage blanc aux herbes sur pain complet'],
    summary: ['Creamy herb quark with radishes on hearty bread.', 'Cremiger Kräuterquark mit Radieschen auf kräftigem Brot.', 'Quark cremoso de hierbas con rábanos sobre pan de verdad.', 'Fromage blanc aux herbes et radis sur un bon pain.'],
    ing: [['quark', 250, 'g'], ['chives', 0.5, 'pcs'], ['parsley', 0.5, 'pcs'], ['garlic', 1, 'pcs'], ['wholegrain-bread', 4, 'pcs'], ['radishes', 0.5, 'pcs'], ['salt', 0.25, 'tsp']],
    steps: [
      ['Chop {{qty:chives}} chives, {{qty:parsley}} parsley and {{qty:garlic}} garlic and stir into {{qty:quark}} quark with salt.', 'Hacke {{qty:chives}} Schnittlauch, {{qty:parsley}} Petersilie und {{qty:garlic}} Knoblauch und rühre alles mit Salz unter {{qty:quark}} Quark.', 'Pica {{qty:chives}} de cebollino, {{qty:parsley}} de perejil y {{qty:garlic}} ajo y mézclalos con {{qty:quark}} de quark y sal.', 'Hachez {{qty:chives}} de ciboulette, {{qty:parsley}} de persil et {{qty:garlic}} ail, puis mélangez avec {{qty:quark}} de fromage blanc et du sel.'],
      ['Spread on {{qty:wholegrain-bread}} slices of bread and top with {{qty:radishes}} sliced radishes.', 'Streiche ihn auf {{qty:wholegrain-bread}} Scheiben Brot und belege sie mit {{qty:radishes}} Radieschenscheiben.', 'Úntalo sobre {{qty:wholegrain-bread}} rebanadas de pan y cubre con {{qty:radishes}} rábanos en rodajas.', 'Tartinez sur {{qty:wholegrain-bread}} tranches de pain et garnissez de {{qty:radishes}} radis en rondelles.'],
    ],
  },
  {
    id: 'sweet-potato-hash-eggs', slots: 'breakfast|lunch', serves: 2, active: 15, total: 25, eq: 'stovetop', cuisine: 'american',
    title: ['Sweet potato hash with eggs', 'Süßkartoffel-Hash mit Eiern', 'Salteado de boniato con huevos', 'Poêlée de patate douce aux œufs'],
    summary: ['Crispy sweet potato, peppers and fried eggs from one pan.', 'Knusprige Süßkartoffel, Paprika und Spiegeleier aus einer Pfanne.', 'Boniato crujiente, pimiento y huevos fritos en una sola sartén.', 'Patate douce croustillante, poivron et œufs au plat dans une seule poêle.'],
    ing: [['sweet-potato', 400, 'g'], ['red-pepper', 1, 'pcs'], ['red-onion', 1, 'pcs'], ['eggs', 4, 'pcs'], ['paprika', 1, 'tsp'], ['vegetable-oil', 2, 'tbsp'], ['salt', 0.5, 'tsp']],
    steps: [
      ['Dice {{qty:sweet-potato}} sweet potato and fry in {{qty:vegetable-oil}} oil for {{time:10}}.', 'Würfle {{qty:sweet-potato}} Süßkartoffel und brate sie in {{qty:vegetable-oil}} Öl {{time:10}}.', 'Corta {{qty:sweet-potato}} de boniato en dados y fríelo en {{qty:vegetable-oil}} de aceite durante {{time:10}}.', 'Coupez {{qty:sweet-potato}} de patate douce en dés et faites-la dorer dans {{qty:vegetable-oil}} d’huile pendant {{time:10}}.', { timer: 10 }],
      ['Add {{qty:red-pepper}} pepper, {{qty:red-onion}} onion, {{qty:paprika}} paprika and salt and fry for {{time:5}}.', 'Gib {{qty:red-pepper}} Paprika, {{qty:red-onion}} Zwiebel, {{qty:paprika}} Paprikapulver und Salz dazu und brate alles {{time:5}}.', 'Añade {{qty:red-pepper}} pimiento, {{qty:red-onion}} cebolla, {{qty:paprika}} de pimentón y sal y fríe {{time:5}}.', 'Ajoutez {{qty:red-pepper}} poivron, {{qty:red-onion}} oignon, {{qty:paprika}} de paprika et du sel, puis faites revenir {{time:5}}.', { timer: 5 }],
      ['Crack in {{qty:eggs}} eggs, cover and cook for {{time:4}}.', 'Schlage {{qty:eggs}} Eier hinein, decke die Pfanne ab und gare sie {{time:4}}.', 'Casca {{qty:eggs}} huevos encima, tapa y cuece {{time:4}}.', 'Cassez {{qty:eggs}} œufs dessus, couvrez et laissez cuire {{time:4}}.', { timer: 4 }],
    ],
  },
  {
    id: 'protein-skyr-overnight-oats', slots: 'breakfast', serves: 2, active: 5, total: 485, cuisine: 'nordic',
    title: ['Protein overnight oats with skyr', 'Protein-Overnight-Oats mit Skyr', 'Avena nocturna proteica con skyr', 'Overnight oats protéinés au skyr'],
    summary: ['Oats soaked in skyr and milk, topped with banana.', 'Haferflocken in Skyr und Milch eingeweicht, mit Banane.', 'Avena en remojo con skyr y leche, con plátano.', 'Avoine trempée dans le skyr et le lait, avec de la banane.'],
    ing: [['oats', 80, 'g'], ['skyr', 400, 'g'], ['milk', 150, 'ml'], ['bananas', 1, 'pcs'], ['chia-seeds', 15, 'g']],
    steps: [
      ['Mix {{qty:oats}} oats, {{qty:skyr}} skyr, {{qty:milk}} milk and {{qty:chia-seeds}} chia seeds in two jars.', 'Mische {{qty:oats}} Haferflocken, {{qty:skyr}} Skyr, {{qty:milk}} Milch und {{qty:chia-seeds}} Chiasamen in zwei Gläsern.', 'Mezcla {{qty:oats}} de avena, {{qty:skyr}} de skyr, {{qty:milk}} de leche y {{qty:chia-seeds}} de chía en dos tarros.', 'Mélangez {{qty:oats}} d’avoine, {{qty:skyr}} de skyr, {{qty:milk}} de lait et {{qty:chia-seeds}} de chia dans deux bocaux.'],
      ['Chill overnight, at least {{time:480}}. Top with {{qty:bananas}} sliced banana.', 'Über Nacht kalt stellen, mindestens {{time:480}}. Mit {{qty:bananas}} Banane in Scheiben belegen.', 'Refrigera toda la noche, al menos {{time:480}}. Cubre con {{qty:bananas}} plátano en rodajas.', 'Réfrigérez toute la nuit, au moins {{time:480}}. Garnissez de {{qty:bananas}} banane en rondelles.'],
    ],
  },
  {
    id: 'spinach-feta-omelette', slots: 'breakfast|lunch', serves: 2, active: 12, total: 12, eq: 'stovetop', cuisine: 'mediterranean',
    title: ['Spinach and feta omelette', 'Spinat-Feta-Omelett', 'Tortilla de espinacas y feta', 'Omelette épinards-feta'],
    summary: ['Eggs, spinach and salty feta: gluten-free and filling.', 'Eier, Spinat und würziger Feta: glutenfrei und sättigend.', 'Huevos, espinacas y feta: sin gluten y saciante.', 'Œufs, épinards et feta : sans gluten et rassasiant.'],
    ing: [['eggs', 6, 'pcs'], ['baby-spinach', 100, 'g'], ['feta', 100, 'g'], ['olive-oil', 1, 'tbsp'], ['black-pepper', 0.25, 'tsp']],
    steps: [
      ['Wilt {{qty:baby-spinach}} spinach in {{qty:olive-oil}} oil for {{time:1}}.', 'Lass {{qty:baby-spinach}} Spinat in {{qty:olive-oil}} Öl {{time:1}} zusammenfallen.', 'Saltea {{qty:baby-spinach}} de espinacas en {{qty:olive-oil}} de aceite durante {{time:1}}.', 'Faites tomber {{qty:baby-spinach}} d’épinards dans {{qty:olive-oil}} d’huile pendant {{time:1}}.'],
      ['Pour over {{qty:eggs}} beaten eggs, crumble in {{qty:feta}} feta, add pepper and cook covered for {{time:5}}.', 'Gieße {{qty:eggs}} verquirlte Eier darüber, bröckle {{qty:feta}} Feta hinein, pfeffere und gare alles zugedeckt {{time:5}}.', 'Vierte {{qty:eggs}} huevos batidos, desmenuza {{qty:feta}} de feta, añade pimienta y cuece tapado {{time:5}}.', 'Versez {{qty:eggs}} œufs battus, émiettez {{qty:feta}} de feta, poivrez et laissez cuire à couvert {{time:5}}.', { timer: 5 }],
    ],
  },
  {
    id: 'peanut-banana-smoothie', slots: 'breakfast|snack', serves: 2, active: 5, total: 5, eq: 'blender', cuisine: 'american', tags: 'kidFriendly',
    title: ['Peanut butter banana smoothie', 'Erdnuss-Bananen-Smoothie', 'Batido de plátano y cacahuete', 'Smoothie banane-cacahuète'],
    summary: ['Vegan, thick and ready in five minutes.', 'Vegan, cremig und in fünf Minuten fertig.', 'Vegano, espeso y listo en cinco minutos.', 'Végan, épais et prêt en cinq minutes.'],
    ing: [['bananas', 2, 'pcs'], ['soy-drink', 400, 'ml'], ['peanut-butter', 40, 'g'], ['oats', 30, 'g'], ['cocoa-powder', 1, 'tbsp', { opt: true }]],
    steps: [
      ['Blend {{qty:bananas}} bananas, {{qty:soy-drink}} soya drink, {{qty:peanut-butter}} peanut butter and {{qty:oats}} oats until smooth.', 'Püriere {{qty:bananas}} Bananen, {{qty:soy-drink}} Sojadrink, {{qty:peanut-butter}} Erdnussbutter und {{qty:oats}} Haferflocken glatt.', 'Tritura {{qty:bananas}} plátanos, {{qty:soy-drink}} de bebida de soja, {{qty:peanut-butter}} de crema de cacahuete y {{qty:oats}} de avena hasta que quede fino.', 'Mixez {{qty:bananas}} bananes, {{qty:soy-drink}} de boisson au soja, {{qty:peanut-butter}} de beurre de cacahuète et {{qty:oats}} d’avoine jusqu’à obtenir un mélange lisse.'],
      ['Add {{qty:cocoa-powder}} cocoa if you like and blend again.', 'Gib nach Belieben {{qty:cocoa-powder}} Kakao dazu und püriere noch einmal.', 'Añade {{qty:cocoa-powder}} de cacao si quieres y vuelve a triturar.', 'Ajoutez {{qty:cocoa-powder}} de cacao si vous le souhaitez et mixez à nouveau.'],
    ],
  },
  {
    id: 'berry-quark-cream', slots: 'breakfast|snack', serves: 2, active: 5, total: 5, cuisine: 'german', tags: 'kidFriendly',
    title: ['Berry quark cream', 'Beeren-Quarkcreme', 'Crema de quark con frutos rojos', 'Crème de fromage blanc aux fruits rouges'],
    summary: ['Quark whipped with berries and a little honey.', 'Quark, mit Beeren und etwas Honig cremig gerührt.', 'Quark batido con frutos rojos y un poco de miel.', 'Fromage blanc fouetté avec des fruits rouges et un peu de miel.'],
    ing: [['quark', 500, 'g'], ['milk', 50, 'ml'], ['frozen-berries', 200, 'g'], ['honey', 1, 'tbsp']],
    steps: [
      ['Stir {{qty:quark}} quark with {{qty:milk}} milk until creamy.', 'Rühre {{qty:quark}} Quark mit {{qty:milk}} Milch cremig.', 'Bate {{qty:quark}} de quark con {{qty:milk}} de leche hasta que esté cremoso.', 'Fouettez {{qty:quark}} de fromage blanc avec {{qty:milk}} de lait jusqu’à ce qu’il soit crémeux.'],
      ['Fold in {{qty:frozen-berries}} thawed berries and {{qty:honey}} honey.', 'Hebe {{qty:frozen-berries}} aufgetaute Beeren und {{qty:honey}} Honig unter.', 'Incorpora {{qty:frozen-berries}} de frutos rojos descongelados y {{qty:honey}} de miel.', 'Incorporez {{qty:frozen-berries}} de fruits rouges décongelés et {{qty:honey}} de miel.'],
    ],
  },
  {
    id: 'turkey-egg-muffins', slots: 'breakfast|lunchbox|snack', serves: 4, active: 10, total: 30, eq: 'oven', cuisine: 'american', tags: 'batchable|freezable|kidFriendly', left: 3,
    title: ['Egg muffins with turkey and peppers', 'Eiermuffins mit Pute und Paprika', 'Muffins de huevo con pavo y pimiento', 'Muffins aux œufs, dinde et poivron'],
    summary: ['Bake twelve on Sunday, grab two each morning.', 'Am Sonntag zwölf Stück backen, jeden Morgen zwei mitnehmen.', 'Hornea doce el domingo y coge dos cada mañana.', 'Cuisez-en douze le dimanche, prenez-en deux chaque matin.'],
    ing: [['eggs', 8, 'pcs'], ['turkey-mince', 200, 'g'], ['red-pepper', 1, 'pcs'], ['spring-onions', 0.5, 'pcs'], ['grated-cheese', 60, 'g'], ['vegetable-oil', 1, 'tbsp'], ['salt', 0.5, 'tsp']],
    steps: [
      ['Brown {{qty:turkey-mince}} turkey mince in {{qty:vegetable-oil}} oil for {{time:5}}, then add {{qty:red-pepper}} diced pepper.', 'Brate {{qty:turkey-mince}} Putenhack in {{qty:vegetable-oil}} Öl {{time:5}} an und gib {{qty:red-pepper}} gewürfelte Paprika dazu.', 'Dora {{qty:turkey-mince}} de carne de pavo en {{qty:vegetable-oil}} de aceite durante {{time:5}} y añade {{qty:red-pepper}} pimiento en dados.', 'Faites dorer {{qty:turkey-mince}} de haché de dinde dans {{qty:vegetable-oil}} d’huile pendant {{time:5}}, puis ajoutez {{qty:red-pepper}} poivron en dés.', { timer: 5 }],
      ['Whisk {{qty:eggs}} eggs with salt, {{qty:grated-cheese}} cheese and {{qty:spring-onions}} sliced spring onions.', 'Verquirle {{qty:eggs}} Eier mit Salz, {{qty:grated-cheese}} Käse und {{qty:spring-onions}} Frühlingszwiebeln in Ringen.', 'Bate {{qty:eggs}} huevos con sal, {{qty:grated-cheese}} de queso y {{qty:spring-onions}} de cebolleta picada.', 'Battez {{qty:eggs}} œufs avec du sel, {{qty:grated-cheese}} de fromage et {{qty:spring-onions}} d’oignons nouveaux émincés.'],
      ['Divide everything among 12 greased muffin cups and bake at {{temp:180}} for {{time:20}}.', 'Verteile alles auf 12 gefettete Muffinmulden und backe es bei {{temp:180}} {{time:20}}.', 'Reparte todo en 12 moldes de muffin engrasados y hornea a {{temp:180}} durante {{time:20}}.', 'Répartissez dans 12 moules à muffins graissés et enfournez à {{temp:180}} pendant {{time:20}}.', { timer: 20, temp: 180 }],
    ],
  },
  {
    id: 'vegan-banana-pancakes', slots: 'breakfast', serves: 2, active: 15, total: 15, eq: 'stovetop', cuisine: 'american', tags: 'kidFriendly',
    title: ['Vegan banana pancakes', 'Vegane Bananenpfannkuchen', 'Tortitas veganas de plátano', 'Pancakes véganes à la banane'],
    summary: ['Egg-free pancakes sweetened with ripe banana.', 'Pfannkuchen ohne Ei, gesüßt mit reifer Banane.', 'Tortitas sin huevo endulzadas con plátano maduro.', 'Des pancakes sans œuf, sucrés à la banane mûre.'],
    ing: [['bananas', 1, 'pcs'], ['flour', 150, 'g'], ['soy-drink', 250, 'ml'], ['baking-powder', 2, 'tsp'], ['vegetable-oil', 1, 'tbsp'], ['maple-syrup', 2, 'tbsp']],
    steps: [
      ['Mash {{qty:bananas}} banana and whisk with {{qty:flour}} flour, {{qty:soy-drink}} soya drink and {{qty:baking-powder}} baking powder.', 'Zerdrücke {{qty:bananas}} Banane und verrühre sie mit {{qty:flour}} Mehl, {{qty:soy-drink}} Sojadrink und {{qty:baking-powder}} Backpulver.', 'Machaca {{qty:bananas}} plátano y mézclalo con {{qty:flour}} de harina, {{qty:soy-drink}} de bebida de soja y {{qty:baking-powder}} de levadura.', 'Écrasez {{qty:bananas}} banane et fouettez-la avec {{qty:flour}} de farine, {{qty:soy-drink}} de boisson au soja et {{qty:baking-powder}} de levure.'],
      ['Fry small pancakes in {{qty:vegetable-oil}} oil for {{time:2}} on each side and serve with {{qty:maple-syrup}} maple syrup.', 'Brate kleine Pfannkuchen in {{qty:vegetable-oil}} Öl {{time:2}} pro Seite und serviere sie mit {{qty:maple-syrup}} Ahornsirup.', 'Fríe tortitas pequeñas en {{qty:vegetable-oil}} de aceite {{time:2}} por lado y sírvelas con {{qty:maple-syrup}} de sirope de arce.', 'Faites cuire de petits pancakes dans {{qty:vegetable-oil}} d’huile {{time:2}} de chaque côté et servez avec {{qty:maple-syrup}} de sirop d’érable.', { timer: 2 }],
    ],
  },
  {
    id: 'gluten-free-toast-egg-avocado', slots: 'breakfast', serves: 2, active: 10, total: 10, eq: 'stovetop', cuisine: 'international',
    title: ['Gluten-free toast with egg and tomato', 'Glutenfreier Toast mit Ei und Tomate', 'Tostada sin gluten con huevo y tomate', 'Toast sans gluten, œuf et tomate'],
    summary: ['Two eggs on gluten-free bread with tomatoes.', 'Zwei Eier auf glutenfreiem Brot mit Tomaten.', 'Dos huevos sobre pan sin gluten con tomate.', 'Deux œufs sur pain sans gluten, avec des tomates.'],
    ing: [['gluten-free-bread', 4, 'pcs'], ['eggs', 4, 'pcs'], ['tomatoes', 2, 'pcs'], ['vegetable-oil', 1, 'tsp'], ['salt', 0.25, 'tsp'], ['black-pepper', 0.25, 'tsp']],
    steps: [
      ['Toast {{qty:gluten-free-bread}} slices of bread and slice {{qty:tomatoes}} tomatoes.', 'Toaste {{qty:gluten-free-bread}} Scheiben Brot und schneide {{qty:tomatoes}} Tomaten in Scheiben.', 'Tuesta {{qty:gluten-free-bread}} rebanadas de pan y corta {{qty:tomatoes}} tomates en rodajas.', 'Faites griller {{qty:gluten-free-bread}} tranches de pain et coupez {{qty:tomatoes}} tomates en rondelles.'],
      ['Fry {{qty:eggs}} eggs in {{qty:vegetable-oil}} oil for {{time:3}} and serve on the toast with the tomatoes, salt and pepper.', 'Brate {{qty:eggs}} Eier in {{qty:vegetable-oil}} Öl {{time:3}} und serviere sie mit Tomaten, Salz und Pfeffer auf dem Toast.', 'Fríe {{qty:eggs}} huevos en {{qty:vegetable-oil}} de aceite {{time:3}} y sírvelos sobre el pan con el tomate, sal y pimienta.', 'Faites cuire {{qty:eggs}} œufs dans {{qty:vegetable-oil}} d’huile {{time:3}} et servez sur le pain avec les tomates, sel et poivre.', { timer: 3 }],
    ],
  },
  {
    id: 'rice-cake-cottage-cheese', slots: 'breakfast|snack', serves: 2, active: 5, total: 5, cuisine: 'international',
    title: ['Rice cakes with cottage cheese and tomato', 'Reiswaffeln mit Hüttenkäse und Tomate', 'Tortitas de arroz con queso cottage y tomate', 'Galettes de riz, cottage cheese et tomate'],
    summary: ['Crunchy, light and gluten-free.', 'Knusprig, leicht und glutenfrei.', 'Crujiente, ligero y sin gluten.', 'Croustillant, léger et sans gluten.'],
    ing: [['rice-cakes', 6, 'pcs'], ['cottage-cheese', 200, 'g'], ['cherry-tomatoes', 150, 'g'], ['chives', 0.25, 'pcs'], ['black-pepper', 0.25, 'tsp']],
    steps: [
      ['Spread {{qty:cottage-cheese}} cottage cheese on {{qty:rice-cakes}} rice cakes.', 'Verteile {{qty:cottage-cheese}} Hüttenkäse auf {{qty:rice-cakes}} Reiswaffeln.', 'Reparte {{qty:cottage-cheese}} de queso cottage sobre {{qty:rice-cakes}} tortitas de arroz.', 'Étalez {{qty:cottage-cheese}} de cottage cheese sur {{qty:rice-cakes}} galettes de riz.'],
      ['Top with {{qty:cherry-tomatoes}} halved tomatoes, {{qty:chives}} chives and pepper.', 'Belege sie mit {{qty:cherry-tomatoes}} halbierten Tomaten, {{qty:chives}} Schnittlauch und Pfeffer.', 'Cubre con {{qty:cherry-tomatoes}} de tomates partidos, {{qty:chives}} de cebollino y pimienta.', 'Garnissez de {{qty:cherry-tomatoes}} de tomates coupées, {{qty:chives}} de ciboulette et de poivre.'],
    ],
  },
  {
    id: 'polenta-breakfast-bowl', slots: 'breakfast', serves: 2, active: 8, total: 10, eq: 'stovetop', cuisine: 'italian',
    title: ['Creamy polenta with berries', 'Cremige Polenta mit Beeren', 'Polenta cremosa con frutos rojos', 'Polenta crémeuse aux fruits rouges'],
    summary: ['A warm, gluten-free alternative to porridge.', 'Eine warme, glutenfreie Alternative zum Porridge.', 'Una alternativa caliente y sin gluten al porridge.', 'Une alternative chaude et sans gluten au porridge.'],
    ing: [['polenta', 80, 'g'], ['milk', 400, 'ml'], ['honey', 1, 'tbsp'], ['frozen-berries', 150, 'g'], ['almonds', 20, 'g']],
    steps: [
      ['Bring {{qty:milk}} milk to the boil, whisk in {{qty:polenta}} polenta and simmer for {{time:5}}.', 'Bringe {{qty:milk}} Milch zum Kochen, rühre {{qty:polenta}} Polenta ein und köchle sie {{time:5}}.', 'Lleva {{qty:milk}} de leche a ebullición, añade {{qty:polenta}} de polenta removiendo y cuece {{time:5}}.', 'Portez {{qty:milk}} de lait à ébullition, versez {{qty:polenta}} de polenta en fouettant et laissez cuire {{time:5}}.', { timer: 5 }],
      ['Sweeten with {{qty:honey}} honey and top with {{qty:frozen-berries}} berries and {{qty:almonds}} chopped almonds.', 'Süße sie mit {{qty:honey}} Honig und gib {{qty:frozen-berries}} Beeren und {{qty:almonds}} gehackte Mandeln darüber.', 'Endulza con {{qty:honey}} de miel y cubre con {{qty:frozen-berries}} de frutos rojos y {{qty:almonds}} de almendras picadas.', 'Sucrez avec {{qty:honey}} de miel et garnissez de {{qty:frozen-berries}} de fruits rouges et {{qty:almonds}} d’amandes concassées.'],
    ],
  },
  {
    id: 'smoked-tofu-breakfast-wrap', slots: 'breakfast|lunchbox', serves: 2, active: 10, total: 10, eq: 'stovetop', cuisine: 'international',
    title: ['Breakfast wrap with smoked tofu', 'Frühstückswrap mit Räuchertofu', 'Wrap de desayuno con tofu ahumado', 'Wrap du matin au tofu fumé'],
    summary: ['A vegan wrap with smoked tofu, spinach and hummus.', 'Ein veganer Wrap mit Räuchertofu, Spinat und Hummus.', 'Un wrap vegano con tofu ahumado, espinacas y hummus.', 'Un wrap végan au tofu fumé, épinards et houmous.'],
    ing: [['wraps', 2, 'pcs'], ['smoked-tofu', 200, 'g'], ['hummus', 80, 'g'], ['baby-spinach', 50, 'g'], ['tomatoes', 1, 'pcs'], ['vegetable-oil', 1, 'tsp']],
    steps: [
      ['Slice {{qty:smoked-tofu}} smoked tofu and fry in {{qty:vegetable-oil}} oil for {{time:4}}.', 'Schneide {{qty:smoked-tofu}} Räuchertofu in Scheiben und brate ihn in {{qty:vegetable-oil}} Öl {{time:4}}.', 'Corta {{qty:smoked-tofu}} de tofu ahumado y fríelo en {{qty:vegetable-oil}} de aceite durante {{time:4}}.', 'Tranchez {{qty:smoked-tofu}} de tofu fumé et faites-le dorer dans {{qty:vegetable-oil}} d’huile pendant {{time:4}}.', { timer: 4 }],
      ['Spread {{qty:hummus}} hummus on {{qty:wraps}} wraps, add {{qty:baby-spinach}} spinach, {{qty:tomatoes}} sliced tomato and the tofu, and roll up.', 'Bestreiche {{qty:wraps}} Wraps mit {{qty:hummus}} Hummus, belege sie mit {{qty:baby-spinach}} Spinat, {{qty:tomatoes}} Tomate in Scheiben und dem Tofu und rolle sie auf.', 'Unta {{qty:hummus}} de hummus en {{qty:wraps}} wraps, añade {{qty:baby-spinach}} de espinacas, {{qty:tomatoes}} tomate en rodajas y el tofu, y enróllalos.', 'Tartinez {{qty:hummus}} de houmous sur {{qty:wraps}} wraps, ajoutez {{qty:baby-spinach}} d’épinards, {{qty:tomatoes}} tomate en tranches et le tofu, puis roulez.'],
    ],
  },
  {
    id: 'apple-cinnamon-quark-bowl', slots: 'breakfast|snack', serves: 2, active: 5, total: 5, cuisine: 'german',
    title: ['Apple cinnamon quark bowl', 'Apfel-Zimt-Quark', 'Bol de quark con manzana y canela', 'Bol de fromage blanc pomme-cannelle'],
    summary: ['Quark with grated apple, cinnamon and walnuts.', 'Quark mit geriebenem Apfel, Zimt und Walnüssen.', 'Quark con manzana rallada, canela y nueces.', 'Fromage blanc, pomme râpée, cannelle et noix.'],
    ing: [['quark', 500, 'g'], ['apples', 1, 'pcs'], ['cinnamon', 1, 'tsp'], ['walnuts', 30, 'g'], ['honey', 1, 'tbsp']],
    steps: [
      ['Stir {{qty:quark}} quark with {{qty:honey}} honey and {{qty:cinnamon}} cinnamon.', 'Rühre {{qty:quark}} Quark mit {{qty:honey}} Honig und {{qty:cinnamon}} Zimt glatt.', 'Mezcla {{qty:quark}} de quark con {{qty:honey}} de miel y {{qty:cinnamon}} de canela.', 'Mélangez {{qty:quark}} de fromage blanc avec {{qty:honey}} de miel et {{qty:cinnamon}} de cannelle.'],
      ['Grate {{qty:apples}} apple over the top and add {{qty:walnuts}} chopped walnuts.', 'Reibe {{qty:apples}} Apfel darüber und gib {{qty:walnuts}} gehackte Walnüsse dazu.', 'Ralla {{qty:apples}} manzana por encima y añade {{qty:walnuts}} de nueces picadas.', 'Râpez {{qty:apples}} pomme par-dessus et ajoutez {{qty:walnuts}} de noix concassées.'],
    ],
  },
  {
    id: 'chickpea-potato-hash', slots: 'breakfast|lunch', serves: 2, active: 15, total: 20, eq: 'stovetop', cuisine: 'middle-eastern',
    title: ['Spiced chickpea and potato hash', 'Würzige Kichererbsen-Kartoffel-Pfanne', 'Salteado especiado de garbanzos y patata', 'Poêlée épicée de pois chiches et pommes de terre'],
    summary: ['Vegan and gluten-free, with cumin, spinach and lemon.', 'Vegan und glutenfrei, mit Kreuzkümmel, Spinat und Zitrone.', 'Vegano y sin gluten, con comino, espinacas y limón.', 'Végan et sans gluten, au cumin, épinards et citron.'],
    ing: [['potatoes', 400, 'g'], ['chickpeas', 240, 'g'], ['baby-spinach', 100, 'g'], ['onion', 1, 'pcs'], ['cumin', 1, 'tsp'], ['lemon', 0.5, 'pcs'], ['vegetable-oil', 2, 'tbsp'], ['salt', 0.5, 'tsp']],
    steps: [
      ['Dice {{qty:potatoes}} potatoes and fry in {{qty:vegetable-oil}} oil with {{qty:onion}} onion for {{time:12}}.', 'Würfle {{qty:potatoes}} Kartoffeln und brate sie mit {{qty:onion}} Zwiebel in {{qty:vegetable-oil}} Öl {{time:12}}.', 'Corta {{qty:potatoes}} de patatas en dados y fríelas con {{qty:onion}} cebolla en {{qty:vegetable-oil}} de aceite durante {{time:12}}.', 'Coupez {{qty:potatoes}} de pommes de terre en dés et faites-les dorer avec {{qty:onion}} oignon dans {{qty:vegetable-oil}} d’huile pendant {{time:12}}.', { timer: 12 }],
      ['Add {{qty:chickpeas}} chickpeas, {{qty:cumin}} cumin and salt and fry for {{time:3}}. Stir in {{qty:baby-spinach}} spinach and the juice of {{qty:lemon}} lemon.', 'Gib {{qty:chickpeas}} Kichererbsen, {{qty:cumin}} Kreuzkümmel und Salz dazu und brate alles {{time:3}}. Rühre {{qty:baby-spinach}} Spinat und den Saft von {{qty:lemon}} Zitrone unter.', 'Añade {{qty:chickpeas}} de garbanzos, {{qty:cumin}} de comino y sal y fríe {{time:3}}. Incorpora {{qty:baby-spinach}} de espinacas y el zumo de {{qty:lemon}} limón.', 'Ajoutez {{qty:chickpeas}} de pois chiches, {{qty:cumin}} de cumin et du sel, puis faites revenir {{time:3}}. Incorporez {{qty:baby-spinach}} d’épinards et le jus de {{qty:lemon}} citron.', { timer: 3 }],
    ],
  },
  {
    id: 'tofu-black-bean-scramble', slots: 'breakfast|lunch', serves: 2, active: 15, total: 15, eq: 'stovetop', cuisine: 'mexican',
    title: ['High-protein tofu and bean scramble', 'Proteinreiche Tofu-Bohnen-Pfanne', 'Revuelto proteico de tofu y alubias', 'Poêlée protéinée de tofu et haricots'],
    summary: ['Vegan, gluten-free and filling: tofu, black beans and peppers.', 'Vegan, glutenfrei und sättigend: Tofu, schwarze Bohnen und Paprika.', 'Vegano, sin gluten y saciante: tofu, frijoles negros y pimiento.', 'Végan, sans gluten et rassasiant : tofu, haricots noirs et poivron.'],
    ing: [['tofu', 400, 'g'], ['black-beans', 250, 'g'], ['red-pepper', 1, 'pcs'], ['cumin', 1, 'tsp'], ['paprika', 1, 'tsp'], ['vegetable-oil', 1, 'tbsp'], ['coriander', 0.5, 'pcs', { opt: true }], ['salt', 0.5, 'tsp']],
    steps: [
      ['Fry {{qty:red-pepper}} diced pepper in {{qty:vegetable-oil}} oil for {{time:3}}, then crumble in {{qty:tofu}} tofu.', 'Brate {{qty:red-pepper}} gewürfelte Paprika in {{qty:vegetable-oil}} Öl {{time:3}} und bröckle {{qty:tofu}} Tofu hinein.', 'Fríe {{qty:red-pepper}} pimiento en dados en {{qty:vegetable-oil}} de aceite {{time:3}} y desmenuza {{qty:tofu}} de tofu encima.', 'Faites revenir {{qty:red-pepper}} poivron en dés dans {{qty:vegetable-oil}} d’huile {{time:3}}, puis émiettez {{qty:tofu}} de tofu.', { timer: 3 }],
      ['Add {{qty:black-beans}} beans, {{qty:cumin}} cumin, {{qty:paprika}} paprika and salt and fry for {{time:5}}. Top with {{qty:coriander}} coriander.', 'Gib {{qty:black-beans}} Bohnen, {{qty:cumin}} Kreuzkümmel, {{qty:paprika}} Paprikapulver und Salz dazu und brate alles {{time:5}}. Mit {{qty:coriander}} Koriander bestreuen.', 'Añade {{qty:black-beans}} de frijoles, {{qty:cumin}} de comino, {{qty:paprika}} de pimentón y sal y saltea {{time:5}}. Decora con {{qty:coriander}} de cilantro.', 'Ajoutez {{qty:black-beans}} de haricots, {{qty:cumin}} de cumin, {{qty:paprika}} de paprika et du sel, et faites revenir {{time:5}}. Parsemez de {{qty:coriander}} de coriandre.', { timer: 5 }],
    ],
  },
  {
    id: 'greek-yogurt-honey-walnuts', slots: 'breakfast|snack', serves: 2, active: 3, total: 3, cuisine: 'greek',
    title: ['Greek yoghurt with honey and walnuts', 'Griechischer Joghurt mit Honig und Walnüssen', 'Yogur griego con miel y nueces', 'Yaourt à la grecque, miel et noix'],
    summary: ['Three ingredients, three minutes.', 'Drei Zutaten, drei Minuten.', 'Tres ingredientes, tres minutos.', 'Trois ingrédients, trois minutes.'],
    ing: [['greek-yogurt', 300, 'g'], ['honey', 2, 'tbsp'], ['walnuts', 30, 'g']],
    steps: [
      ['Divide {{qty:greek-yogurt}} yoghurt between two bowls, drizzle with {{qty:honey}} honey and scatter over {{qty:walnuts}} walnuts.', 'Verteile {{qty:greek-yogurt}} Joghurt auf zwei Schalen, beträufle ihn mit {{qty:honey}} Honig und streue {{qty:walnuts}} Walnüsse darüber.', 'Reparte {{qty:greek-yogurt}} de yogur en dos boles, añade {{qty:honey}} de miel y esparce {{qty:walnuts}} de nueces.', 'Répartissez {{qty:greek-yogurt}} de yaourt dans deux bols, arrosez de {{qty:honey}} de miel et parsemez de {{qty:walnuts}} de noix.'],
    ],
  },
];
