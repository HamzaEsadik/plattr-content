export default [
  // snacks
  {
    id: 'date-oat-energy-balls', slots: 'snack', serves: 6, active: 15, total: 15, eq: 'blender', cuisine: 'international', tags: 'kidFriendly|batchable',
    title: ['Date and cocoa energy balls', 'Dattel-Kakao-Energiekugeln', 'Bolitas energéticas de dátiles y cacao', 'Boules d’énergie dattes-cacao'],
    summary: ['Vegan, no baking, keep for a week in the fridge.', 'Vegan, ohne Backen, eine Woche im Kühlschrank haltbar.', 'Veganas, sin horno; se conservan una semana en la nevera.', 'Véganes, sans cuisson, se gardent une semaine au frais.'],
    ing: [['dates', 200, 'g'], ['oats', 80, 'g'], ['peanut-butter', 60, 'g'], ['cocoa-powder', 2, 'tbsp']],
    steps: [
      ['Blend {{qty:dates}} dates, {{qty:oats}} oats, {{qty:peanut-butter}} peanut butter and {{qty:cocoa-powder}} cocoa into a sticky dough.', 'Püriere {{qty:dates}} Datteln, {{qty:oats}} Haferflocken, {{qty:peanut-butter}} Erdnussbutter und {{qty:cocoa-powder}} Kakao zu einem klebrigen Teig.', 'Tritura {{qty:dates}} de dátiles, {{qty:oats}} de avena, {{qty:peanut-butter}} de crema de cacahuete y {{qty:cocoa-powder}} de cacao hasta obtener una masa pegajosa.', 'Mixez {{qty:dates}} de dattes, {{qty:oats}} d’avoine, {{qty:peanut-butter}} de beurre de cacahuète et {{qty:cocoa-powder}} de cacao en une pâte collante.'],
      ['Roll into 18 balls and chill for {{time:30}}.', 'Forme 18 Kugeln und stelle sie {{time:30}} kalt.', 'Forma 18 bolitas y refrigéralas {{time:30}}.', 'Formez 18 boules et réfrigérez {{time:30}}.', { timer: 30 }],
    ],
  },
  {
    id: 'apple-peanut-butter-slices', slots: 'snack', serves: 2, active: 3, total: 3, cuisine: 'american', tags: 'kidFriendly',
    title: ['Apple slices with peanut butter', 'Apfelspalten mit Erdnussbutter', 'Manzana en gajos con crema de cacahuete', 'Pomme en quartiers et beurre de cacahuète'],
    summary: ['Crunchy, sweet and vegan.', 'Knackig, süß und vegan.', 'Crujiente, dulce y vegano.', 'Croquant, sucré et végan.'],
    ing: [['apples', 2, 'pcs'], ['peanut-butter', 40, 'g'], ['cinnamon', 0.25, 'tsp']],
    steps: [
      ['Slice {{qty:apples}} apples and serve with {{qty:peanut-butter}} peanut butter dusted with {{qty:cinnamon}} cinnamon.', 'Schneide {{qty:apples}} Äpfel in Spalten und serviere sie mit {{qty:peanut-butter}} Erdnussbutter, bestäubt mit {{qty:cinnamon}} Zimt.', 'Corta {{qty:apples}} manzanas en gajos y sírvelas con {{qty:peanut-butter}} de crema de cacahuete espolvoreada con {{qty:cinnamon}} de canela.', 'Coupez {{qty:apples}} pommes en quartiers et servez avec {{qty:peanut-butter}} de beurre de cacahuète saupoudré de {{qty:cinnamon}} de cannelle.'],
    ],
  },
  {
    id: 'roasted-paprika-chickpeas', slots: 'snack', serves: 4, active: 5, total: 30, eq: 'oven', cuisine: 'mediterranean', tags: 'batchable',
    title: ['Crispy paprika chickpeas', 'Knusprige Paprika-Kichererbsen', 'Garbanzos crujientes al pimentón', 'Pois chiches croustillants au paprika'],
    summary: ['A vegan, gluten-free crunchy snack.', 'Ein veganer, glutenfreier Knabbersnack.', 'Un snack crujiente, vegano y sin gluten.', 'Un en-cas croquant, végan et sans gluten.'],
    ing: [['chickpeas', 480, 'g'], ['olive-oil', 1, 'tbsp'], ['paprika', 2, 'tsp'], ['salt', 0.5, 'tsp']],
    steps: [
      ['Pat {{qty:chickpeas}} chickpeas dry and toss with {{qty:olive-oil}} oil, {{qty:paprika}} paprika and salt.', 'Tupfe {{qty:chickpeas}} Kichererbsen trocken und mische sie mit {{qty:olive-oil}} Öl, {{qty:paprika}} Paprikapulver und Salz.', 'Seca {{qty:chickpeas}} de garbanzos y mézclalos con {{qty:olive-oil}} de aceite, {{qty:paprika}} de pimentón y sal.', 'Séchez {{qty:chickpeas}} de pois chiches et mélangez-les avec {{qty:olive-oil}} d’huile, {{qty:paprika}} de paprika et du sel.'],
      ['Roast at {{temp:200}} for {{time:25}}, shaking halfway.', 'Röste sie bei {{temp:200}} {{time:25}} und schüttle sie nach der Hälfte der Zeit.', 'Ásalos a {{temp:200}} durante {{time:25}}, removiendo a mitad.', 'Rôtissez à {{temp:200}} pendant {{time:25}} en remuant à mi-cuisson.', { timer: 25, temp: 200 }],
    ],
  },
  {
    id: 'skyr-dip-veg-sticks', slots: 'snack|lunchbox', serves: 2, active: 5, total: 5, cuisine: 'nordic',
    title: ['Herb skyr dip with vegetable sticks', 'Kräuter-Skyr-Dip mit Gemüsesticks', 'Dip de skyr con hierbas y bastones de verdura', 'Dip de skyr aux herbes et bâtonnets de légumes'],
    summary: ['High-protein, low-carb and gluten-free.', 'Eiweißreich, Low Carb und glutenfrei.', 'Rico en proteína, bajo en carbohidratos y sin gluten.', 'Riche en protéines, pauvre en glucides et sans gluten.'],
    ing: [['skyr', 300, 'g'], ['chives', 0.5, 'pcs'], ['garlic', 1, 'pcs'], ['cucumber', 0.5, 'pcs'], ['red-pepper', 1, 'pcs'], ['carrots', 2, 'pcs'], ['salt', 0.25, 'tsp']],
    steps: [
      ['Stir {{qty:skyr}} skyr with chopped {{qty:chives}} chives, {{qty:garlic}} garlic and salt.', 'Verrühre {{qty:skyr}} Skyr mit gehacktem {{qty:chives}} Schnittlauch, {{qty:garlic}} Knoblauch und Salz.', 'Mezcla {{qty:skyr}} de skyr con {{qty:chives}} de cebollino picado, {{qty:garlic}} ajo y sal.', 'Mélangez {{qty:skyr}} de skyr avec {{qty:chives}} de ciboulette ciselée, {{qty:garlic}} ail et du sel.'],
      ['Serve with {{qty:cucumber}} cucumber, {{qty:red-pepper}} pepper and {{qty:carrots}} carrots cut into sticks.', 'Serviere den Dip mit {{qty:cucumber}} Gurke, {{qty:red-pepper}} Paprika und {{qty:carrots}} Karotten in Sticks.', 'Sirve con {{qty:cucumber}} pepino, {{qty:red-pepper}} pimiento y {{qty:carrots}} zanahorias en bastones.', 'Servez avec {{qty:cucumber}} concombre, {{qty:red-pepper}} poivron et {{qty:carrots}} carottes en bâtonnets.'],
    ],
  },
  {
    id: 'banana-oat-cookies', slots: 'snack|breakfast', serves: 4, active: 10, total: 25, eq: 'oven', cuisine: 'international', tags: 'kidFriendly|batchable',
    title: ['Banana oat cookies', 'Bananen-Hafer-Kekse', 'Galletas de plátano y avena', 'Cookies banane-avoine'],
    summary: ['Vegan cookies sweetened only with banana and raisins.', 'Vegane Kekse, nur mit Banane und Rosinen gesüßt.', 'Galletas veganas endulzadas solo con plátano y pasas.', 'Des cookies véganes sucrés uniquement à la banane et aux raisins.'],
    ing: [['bananas', 2, 'pcs'], ['oats', 150, 'g'], ['raisins', 40, 'g'], ['cinnamon', 0.5, 'tsp']],
    steps: [
      ['Mash {{qty:bananas}} bananas and mix with {{qty:oats}} oats, {{qty:raisins}} raisins and {{qty:cinnamon}} cinnamon.', 'Zerdrücke {{qty:bananas}} Bananen und vermische sie mit {{qty:oats}} Haferflocken, {{qty:raisins}} Rosinen und {{qty:cinnamon}} Zimt.', 'Machaca {{qty:bananas}} plátanos y mézclalos con {{qty:oats}} de avena, {{qty:raisins}} de pasas y {{qty:cinnamon}} de canela.', 'Écrasez {{qty:bananas}} bananes et mélangez avec {{qty:oats}} d’avoine, {{qty:raisins}} de raisins secs et {{qty:cinnamon}} de cannelle.'],
      ['Shape 12 cookies on a tray and bake at {{temp:180}} for {{time:15}}.', 'Forme 12 Kekse auf einem Blech und backe sie bei {{temp:180}} {{time:15}}.', 'Forma 12 galletas en una bandeja y hornéalas a {{temp:180}} durante {{time:15}}.', 'Formez 12 cookies sur une plaque et enfournez à {{temp:180}} pendant {{time:15}}.', { timer: 15, temp: 180 }],
    ],
  },
  {
    id: 'boiled-eggs-snack', slots: 'snack|lunchbox', serves: 2, active: 2, total: 12, eq: 'stovetop', cuisine: 'international',
    title: ['Boiled eggs with paprika salt', 'Gekochte Eier mit Paprikasalz', 'Huevos cocidos con sal de pimentón', 'Œufs durs au sel paprika'],
    summary: ['A keto, gluten-free snack to keep in the fridge.', 'Ein ketogeeigneter, glutenfreier Snack für den Kühlschrank.', 'Un snack cetogénico y sin gluten para tener en la nevera.', 'Un en-cas céto et sans gluten à garder au frais.'],
    ing: [['eggs', 4, 'pcs'], ['paprika', 0.5, 'tsp'], ['salt', 0.25, 'tsp']],
    steps: [
      ['Boil {{qty:eggs}} eggs for {{time:9}}, cool in cold water and peel. Serve with {{qty:paprika}} paprika mixed with salt.', 'Koche {{qty:eggs}} Eier {{time:9}}, schrecke sie kalt ab und schäle sie. Serviere sie mit {{qty:paprika}} Paprikapulver, gemischt mit Salz.', 'Cuece {{qty:eggs}} huevos {{time:9}}, enfríalos en agua fría y pélalos. Sírvelos con {{qty:paprika}} de pimentón mezclado con sal.', 'Faites cuire {{qty:eggs}} œufs {{time:9}}, refroidissez-les à l’eau froide et écalez-les. Servez avec {{qty:paprika}} de paprika mélangé au sel.', { timer: 9 }],
    ],
  },
  {
    id: 'cottage-cheese-berries', slots: 'snack|breakfast', serves: 2, active: 3, total: 3, cuisine: 'international',
    title: ['Cottage cheese with berries', 'Hüttenkäse mit Beeren', 'Queso cottage con frutos rojos', 'Cottage cheese aux fruits rouges'],
    summary: ['High protein, gluten-free, three minutes.', 'Eiweißreich, glutenfrei, drei Minuten.', 'Rico en proteína, sin gluten, tres minutos.', 'Riche en protéines, sans gluten, trois minutes.'],
    ing: [['cottage-cheese', 400, 'g'], ['blueberries', 125, 'g'], ['honey', 1, 'tsp']],
    steps: [
      ['Divide {{qty:cottage-cheese}} cottage cheese between two bowls, top with {{qty:blueberries}} blueberries and {{qty:honey}} honey.', 'Verteile {{qty:cottage-cheese}} Hüttenkäse auf zwei Schalen und gib {{qty:blueberries}} Heidelbeeren und {{qty:honey}} Honig darauf.', 'Reparte {{qty:cottage-cheese}} de queso cottage en dos boles y cubre con {{qty:blueberries}} de arándanos y {{qty:honey}} de miel.', 'Répartissez {{qty:cottage-cheese}} de cottage cheese dans deux bols et garnissez de {{qty:blueberries}} de myrtilles et {{qty:honey}} de miel.'],
    ],
  },
  {
    id: 'salted-edamame', slots: 'snack', serves: 2, active: 2, total: 7, eq: 'stovetop', cuisine: 'japanese',
    title: ['Salted edamame', 'Gesalzene Edamame', 'Edamame con sal', 'Edamame salés'],
    summary: ['Vegan, gluten-free and full of protein.', 'Vegan, glutenfrei und voller Eiweiß.', 'Vegano, sin gluten y lleno de proteína.', 'Végan, sans gluten et plein de protéines.'],
    ing: [['edamame', 300, 'g'], ['salt', 0.5, 'tsp'], ['chili-flakes', 0.25, 'tsp', { opt: true }]],
    steps: [
      ['Boil {{qty:edamame}} edamame for {{time:5}}, drain and sprinkle with salt and {{qty:chili-flakes}} chili.', 'Koche {{qty:edamame}} Edamame {{time:5}}, gieße sie ab und bestreue sie mit Salz und {{qty:chili-flakes}} Chili.', 'Hierve {{qty:edamame}} de edamame {{time:5}}, escúrrelos y espolvorea sal y {{qty:chili-flakes}} de guindilla.', 'Faites bouillir {{qty:edamame}} d’edamame {{time:5}}, égouttez et saupoudrez de sel et de {{qty:chili-flakes}} de piment.', { timer: 5 }],
    ],
  },
  {
    id: 'rice-cakes-peanut-banana', slots: 'snack', serves: 2, active: 3, total: 3, cuisine: 'international', tags: 'kidFriendly',
    title: ['Rice cakes with peanut butter and banana', 'Reiswaffeln mit Erdnussbutter und Banane', 'Tortitas de arroz con crema de cacahuete y plátano', 'Galettes de riz, beurre de cacahuète et banane'],
    summary: ['A vegan, gluten-free after-school snack.', 'Ein veganer, glutenfreier Snack nach der Schule.', 'Una merienda vegana y sin gluten.', 'Un goûter végan et sans gluten.'],
    ing: [['rice-cakes', 4, 'pcs'], ['peanut-butter', 30, 'g'], ['bananas', 1, 'pcs']],
    steps: [
      ['Spread {{qty:peanut-butter}} peanut butter on {{qty:rice-cakes}} rice cakes and top with {{qty:bananas}} sliced banana.', 'Bestreiche {{qty:rice-cakes}} Reiswaffeln mit {{qty:peanut-butter}} Erdnussbutter und belege sie mit {{qty:bananas}} Banane in Scheiben.', 'Unta {{qty:peanut-butter}} de crema de cacahuete sobre {{qty:rice-cakes}} tortitas de arroz y cubre con {{qty:bananas}} plátano en rodajas.', 'Tartinez {{qty:peanut-butter}} de beurre de cacahuète sur {{qty:rice-cakes}} galettes de riz et garnissez de {{qty:bananas}} banane en rondelles.'],
    ],
  },
  {
    id: 'almonds-and-pear', slots: 'snack', serves: 2, active: 2, total: 2, cuisine: 'international',
    title: ['Pear with almonds', 'Birne mit Mandeln', 'Pera con almendras', 'Poire et amandes'],
    summary: ['A simple vegan, gluten-free snack.', 'Ein einfacher veganer, glutenfreier Snack.', 'Un snack sencillo, vegano y sin gluten.', 'Un en-cas simple, végan et sans gluten.'],
    ing: [['pears', 2, 'pcs'], ['almonds', 40, 'g']],
    steps: [
      ['Slice {{qty:pears}} pears and serve with {{qty:almonds}} almonds.', 'Schneide {{qty:pears}} Birnen in Spalten und serviere sie mit {{qty:almonds}} Mandeln.', 'Corta {{qty:pears}} peras en gajos y sírvelas con {{qty:almonds}} de almendras.', 'Coupez {{qty:pears}} poires en quartiers et servez avec {{qty:almonds}} d’amandes.'],
    ],
  },
  {
    id: 'frozen-yogurt-berry-bark', slots: 'snack', serves: 4, active: 10, total: 130, cuisine: 'international', tags: 'kidFriendly|freezable',
    title: ['Frozen yoghurt berry bark', 'Gefrorene Joghurt-Beeren-Tafel', 'Láminas de yogur helado con frutos rojos', 'Écorces de yaourt glacé aux fruits rouges'],
    summary: ['A cool snack made from Greek yoghurt and berries.', 'Ein kühler Snack aus griechischem Joghurt und Beeren.', 'Un snack fresco de yogur griego y frutos rojos.', 'Un en-cas frais au yaourt à la grecque et aux fruits rouges.'],
    ing: [['greek-yogurt', 400, 'g'], ['honey', 2, 'tbsp'], ['frozen-berries', 150, 'g'], ['almonds', 30, 'g']],
    steps: [
      ['Stir {{qty:honey}} honey into {{qty:greek-yogurt}} yoghurt and spread on a lined tray about 1 cm thick.', 'Rühre {{qty:honey}} Honig unter {{qty:greek-yogurt}} Joghurt und streiche ihn etwa 1 cm dick auf ein mit Backpapier belegtes Blech.', 'Mezcla {{qty:honey}} de miel con {{qty:greek-yogurt}} de yogur y extiéndelo en una bandeja con papel, de 1 cm de grosor.', 'Mélangez {{qty:honey}} de miel avec {{qty:greek-yogurt}} de yaourt et étalez sur une plaque recouverte de papier, sur environ 1 cm.'],
      ['Scatter over {{qty:frozen-berries}} berries and {{qty:almonds}} chopped almonds and freeze for {{time:120}}. Break into pieces.', 'Streue {{qty:frozen-berries}} Beeren und {{qty:almonds}} gehackte Mandeln darüber und friere alles {{time:120}} ein. In Stücke brechen.', 'Esparce {{qty:frozen-berries}} de frutos rojos y {{qty:almonds}} de almendras picadas y congela {{time:120}}. Rómpelo en trozos.', 'Parsemez de {{qty:frozen-berries}} de fruits rouges et {{qty:almonds}} d’amandes concassées et congelez {{time:120}}. Cassez en morceaux.', { timer: 120 }],
    ],
  },
  {
    id: 'ham-cucumber-rolls', slots: 'snack|lunchbox', serves: 2, active: 5, total: 5, cuisine: 'international', tags: 'kidFriendly',
    title: ['Ham and cream cheese cucumber rolls', 'Schinken-Frischkäse-Gurkenröllchen', 'Rollitos de jamón, queso crema y pepino', 'Roulés jambon, fromage frais et concombre'],
    summary: ['Keto, gluten-free finger food.', 'Ketogeeignetes, glutenfreies Fingerfood.', 'Bocados cetogénicos y sin gluten.', 'Des bouchées céto et sans gluten.'],
    ing: [['ham', 100, 'g'], ['cream-cheese', 60, 'g'], ['cucumber', 0.5, 'pcs'], ['chives', 0.25, 'pcs']],
    steps: [
      ['Spread {{qty:cream-cheese}} cream cheese on {{qty:ham}} slices of ham, sprinkle with {{qty:chives}} chives, add a stick of {{qty:cucumber}} cucumber to each and roll up.', 'Bestreiche {{qty:ham}} Schinkenscheiben mit {{qty:cream-cheese}} Frischkäse, bestreue sie mit {{qty:chives}} Schnittlauch, lege je einen Stick von {{qty:cucumber}} Gurke darauf und rolle sie auf.', 'Unta {{qty:cream-cheese}} de queso crema sobre {{qty:ham}} de lonchas de jamón, espolvorea {{qty:chives}} de cebollino, pon un bastón de {{qty:cucumber}} pepino en cada una y enrolla.', 'Tartinez {{qty:cream-cheese}} de fromage frais sur {{qty:ham}} de tranches de jambon, parsemez de {{qty:chives}} de ciboulette, ajoutez un bâtonnet de {{qty:cucumber}} concombre et roulez.'],
    ],
  },

  // breakfasts for vegan, gluten-free, lactose-free and keto households
  {
    id: 'vegan-gluten-free-oat-bowl', slots: 'breakfast', serves: 2, active: 8, total: 8, eq: 'stovetop', cuisine: 'international',
    title: ['Vegan gluten-free porridge with berries', 'Veganes glutenfreies Porridge mit Beeren', 'Porridge vegano sin gluten con frutos rojos', 'Porridge végan sans gluten aux fruits rouges'],
    summary: ['Gluten-free oats, soya drink, berries and seeds.', 'Glutenfreie Haferflocken, Sojadrink, Beeren und Kerne.', 'Avena sin gluten, bebida de soja, frutos rojos y semillas.', 'Avoine sans gluten, boisson au soja, fruits rouges et graines.'],
    ing: [['gluten-free-oats', 100, 'g'], ['soy-drink', 400, 'ml'], ['frozen-berries', 150, 'g'], ['chia-seeds', 15, 'g'], ['maple-syrup', 1, 'tbsp']],
    steps: [
      ['Cook {{qty:gluten-free-oats}} oats in {{qty:soy-drink}} soya drink for {{time:5}}, stirring.', 'Koche {{qty:gluten-free-oats}} Haferflocken in {{qty:soy-drink}} Sojadrink unter Rühren {{time:5}}.', 'Cuece {{qty:gluten-free-oats}} de avena en {{qty:soy-drink}} de bebida de soja {{time:5}}, removiendo.', 'Faites cuire {{qty:gluten-free-oats}} d’avoine dans {{qty:soy-drink}} de boisson au soja {{time:5}} en remuant.', { timer: 5 }],
      ['Top with {{qty:frozen-berries}} warmed berries, {{qty:chia-seeds}} chia seeds and {{qty:maple-syrup}} maple syrup.', 'Gib {{qty:frozen-berries}} erwärmte Beeren, {{qty:chia-seeds}} Chiasamen und {{qty:maple-syrup}} Ahornsirup darauf.', 'Cubre con {{qty:frozen-berries}} de frutos rojos calientes, {{qty:chia-seeds}} de chía y {{qty:maple-syrup}} de sirope de arce.', 'Garnissez de {{qty:frozen-berries}} de fruits rouges réchauffés, {{qty:chia-seeds}} de chia et {{qty:maple-syrup}} de sirop d’érable.'],
    ],
  },
  {
    id: 'tofu-spinach-scramble-high-protein', slots: 'breakfast', serves: 2, active: 12, total: 12, eq: 'stovetop', cuisine: 'international',
    title: ['Big tofu scramble with beans', 'Große Rührtofu-Pfanne mit Bohnen', 'Gran revuelto de tofu con alubias', 'Grande brouillade de tofu aux haricots'],
    summary: ['A vegan breakfast with over 30 g of protein.', 'Ein veganes Frühstück mit über 30 g Eiweiß.', 'Un desayuno vegano con más de 30 g de proteína.', 'Un petit-déjeuner végan avec plus de 30 g de protéines.'],
    ing: [['tofu', 400, 'g'], ['white-beans', 250, 'g'], ['cherry-tomatoes', 150, 'g'], ['baby-spinach', 60, 'g'], ['paprika', 1, 'tsp'], ['vegetable-oil', 1, 'tbsp'], ['salt', 0.5, 'tsp']],
    steps: [
      ['Crumble {{qty:tofu}} tofu into {{qty:vegetable-oil}} hot oil with {{qty:paprika}} paprika and salt and fry for {{time:5}}.', 'Bröckle {{qty:tofu}} Tofu in {{qty:vegetable-oil}} heißes Öl, gib {{qty:paprika}} Paprikapulver und Salz dazu und brate alles {{time:5}}.', 'Desmenuza {{qty:tofu}} de tofu en {{qty:vegetable-oil}} de aceite caliente con {{qty:paprika}} de pimentón y sal y saltea {{time:5}}.', 'Émiettez {{qty:tofu}} de tofu dans {{qty:vegetable-oil}} d’huile chaude avec {{qty:paprika}} de paprika et du sel, et faites revenir {{time:5}}.', { timer: 5 }],
      ['Add {{qty:white-beans}} beans, {{qty:cherry-tomatoes}} tomatoes and {{qty:baby-spinach}} spinach and heat for {{time:3}}.', 'Gib {{qty:white-beans}} Bohnen, {{qty:cherry-tomatoes}} Tomaten und {{qty:baby-spinach}} Spinat dazu und erhitze alles {{time:3}}.', 'Añade {{qty:white-beans}} de alubias, {{qty:cherry-tomatoes}} de tomates y {{qty:baby-spinach}} de espinacas y calienta {{time:3}}.', 'Ajoutez {{qty:white-beans}} de haricots, {{qty:cherry-tomatoes}} de tomates et {{qty:baby-spinach}} d’épinards et réchauffez {{time:3}}.', { timer: 3 }],
    ],
  },
  {
    id: 'bacon-eggs-tomatoes', slots: 'breakfast', serves: 2, active: 10, total: 10, eq: 'stovetop', cuisine: 'british',
    title: ['Bacon, eggs and grilled tomatoes', 'Speck, Eier und gebratene Tomaten', 'Bacon, huevos y tomates a la plancha', 'Lardons, œufs et tomates poêlées'],
    summary: ['A keto, dairy-free cooked breakfast.', 'Ein ketogeeignetes, laktosefreies warmes Frühstück.', 'Un desayuno caliente cetogénico y sin lactosa.', 'Un petit-déjeuner chaud, céto et sans lactose.'],
    ing: [['bacon', 125, 'g'], ['eggs', 4, 'pcs'], ['tomatoes', 2, 'pcs'], ['baby-spinach', 60, 'g'], ['black-pepper', 0.25, 'tsp']],
    steps: [
      ['Fry {{qty:bacon}} bacon for {{time:4}}. Add {{qty:tomatoes}} halved tomatoes cut side down.', 'Brate {{qty:bacon}} Speck {{time:4}}. Lege {{qty:tomatoes}} halbierte Tomaten mit der Schnittfläche nach unten dazu.', 'Fríe {{qty:bacon}} de bacon {{time:4}}. Añade {{qty:tomatoes}} tomates partidos con el corte hacia abajo.', 'Faites dorer {{qty:bacon}} de lardons {{time:4}}. Ajoutez {{qty:tomatoes}} tomates coupées en deux, côté coupé vers le bas.', { timer: 4 }],
      ['Crack in {{qty:eggs}} eggs and cook for {{time:3}}. Wilt {{qty:baby-spinach}} spinach alongside and season with pepper.', 'Schlage {{qty:eggs}} Eier hinein und gare sie {{time:3}}. Lass {{qty:baby-spinach}} Spinat daneben zusammenfallen und pfeffere alles.', 'Casca {{qty:eggs}} huevos y cuécelos {{time:3}}. Saltea {{qty:baby-spinach}} de espinacas al lado y añade pimienta.', 'Cassez {{qty:eggs}} œufs et faites cuire {{time:3}}. Faites tomber {{qty:baby-spinach}} d’épinards à côté et poivrez.', { timer: 3 }],
    ],
  },
  {
    id: 'smoked-salmon-avocado-plate', slots: 'breakfast|lunch', serves: 2, active: 5, total: 5, cuisine: 'nordic',
    title: ['Smoked salmon and avocado plate', 'Räucherlachs-Avocado-Teller', 'Plato de salmón ahumado y aguacate', 'Assiette saumon fumé et avocat'],
    summary: ['Keto, gluten-free and dairy-free.', 'Ketogeeignet, glutenfrei und laktosefrei.', 'Cetogénico, sin gluten y sin lactosa.', 'Céto, sans gluten et sans lactose.'],
    ing: [['smoked-salmon', 200, 'g'], ['avocado', 1, 'pcs'], ['eggs', 2, 'pcs'], ['cucumber', 0.25, 'pcs'], ['lemon', 0.5, 'pcs'], ['dill', 0.25, 'pcs']],
    steps: [
      ['Boil {{qty:eggs}} eggs for {{time:8}} and halve them.', 'Koche {{qty:eggs}} Eier {{time:8}} und halbiere sie.', 'Cuece {{qty:eggs}} huevos {{time:8}} y pártelos por la mitad.', 'Faites cuire {{qty:eggs}} œufs {{time:8}} et coupez-les en deux.', { timer: 8 }],
      ['Arrange {{qty:smoked-salmon}} salmon, {{qty:avocado}} sliced avocado, {{qty:cucumber}} cucumber and the eggs. Finish with {{qty:lemon}} lemon and {{qty:dill}} dill.', 'Richte {{qty:smoked-salmon}} Lachs, {{qty:avocado}} Avocado in Scheiben, {{qty:cucumber}} Gurke und die Eier an. Mit {{qty:lemon}} Zitrone und {{qty:dill}} Dill vollenden.', 'Coloca {{qty:smoked-salmon}} de salmón, {{qty:avocado}} aguacate en láminas, {{qty:cucumber}} pepino y los huevos. Termina con {{qty:lemon}} limón y {{qty:dill}} de eneldo.', 'Disposez {{qty:smoked-salmon}} de saumon, {{qty:avocado}} avocat en tranches, {{qty:cucumber}} concombre et les œufs. Terminez avec {{qty:lemon}} citron et {{qty:dill}} d’aneth.'],
    ],
  },
  {
    id: 'soy-yogurt-protein-bowl', slots: 'breakfast|snack', serves: 2, active: 5, total: 5, cuisine: 'international',
    title: ['Soya yoghurt bowl with peanut butter and seeds', 'Soja-Joghurt-Bowl mit Erdnussbutter und Kernen', 'Bol de yogur de soja con crema de cacahuete y semillas', 'Bol de yaourt au soja, beurre de cacahuète et graines'],
    summary: ['Vegan, gluten-free and dairy-free.', 'Vegan, glutenfrei und laktosefrei.', 'Vegano, sin gluten y sin lactosa.', 'Végan, sans gluten et sans lactose.'],
    ing: [['soy-yogurt', 500, 'g'], ['peanut-butter', 40, 'g'], ['sunflower-seeds', 30, 'g'], ['chia-seeds', 15, 'g'], ['bananas', 1, 'pcs']],
    steps: [
      ['Divide {{qty:soy-yogurt}} yoghurt between two bowls. Add {{qty:bananas}} sliced banana, {{qty:peanut-butter}} peanut butter, {{qty:sunflower-seeds}} sunflower seeds and {{qty:chia-seeds}} chia seeds.', 'Verteile {{qty:soy-yogurt}} Joghurt auf zwei Schalen. Gib {{qty:bananas}} Banane in Scheiben, {{qty:peanut-butter}} Erdnussbutter, {{qty:sunflower-seeds}} Sonnenblumenkerne und {{qty:chia-seeds}} Chiasamen darauf.', 'Reparte {{qty:soy-yogurt}} de yogur en dos boles. Añade {{qty:bananas}} plátano en rodajas, {{qty:peanut-butter}} de crema de cacahuete, {{qty:sunflower-seeds}} de pipas y {{qty:chia-seeds}} de chía.', 'Répartissez {{qty:soy-yogurt}} de yaourt dans deux bols. Ajoutez {{qty:bananas}} banane en rondelles, {{qty:peanut-butter}} de beurre de cacahuète, {{qty:sunflower-seeds}} de graines de tournesol et {{qty:chia-seeds}} de chia.'],
    ],
  },
  {
    id: 'turkey-veggie-omelette', slots: 'breakfast|lunch', serves: 2, active: 12, total: 12, eq: 'stovetop', cuisine: 'international',
    title: ['Turkey and pepper omelette', 'Omelett mit Pute und Paprika', 'Tortilla de pavo y pimiento', 'Omelette à la dinde et au poivron'],
    summary: ['High-protein, dairy-free and gluten-free.', 'Eiweißreich, laktose- und glutenfrei.', 'Rica en proteína, sin lactosa y sin gluten.', 'Riche en protéines, sans lactose ni gluten.'],
    ing: [['eggs', 5, 'pcs'], ['turkey-steaks', 150, 'g'], ['red-pepper', 1, 'pcs'], ['spring-onions', 0.5, 'pcs'], ['vegetable-oil', 1, 'tbsp'], ['salt', 0.5, 'tsp']],
    steps: [
      ['Fry {{qty:turkey-steaks}} diced turkey and {{qty:red-pepper}} pepper in {{qty:vegetable-oil}} oil for {{time:5}}.', 'Brate {{qty:turkey-steaks}} gewürfelte Pute und {{qty:red-pepper}} Paprika in {{qty:vegetable-oil}} Öl {{time:5}}.', 'Fríe {{qty:turkey-steaks}} de pavo en dados y {{qty:red-pepper}} pimiento en {{qty:vegetable-oil}} de aceite {{time:5}}.', 'Faites revenir {{qty:turkey-steaks}} de dinde en dés et {{qty:red-pepper}} poivron dans {{qty:vegetable-oil}} d’huile {{time:5}}.', { timer: 5 }],
      ['Pour over {{qty:eggs}} eggs beaten with salt and {{qty:spring-onions}} spring onions, cover and cook for {{time:4}}.', 'Gieße {{qty:eggs}} Eier, verquirlt mit Salz und {{qty:spring-onions}} Frühlingszwiebeln, darüber und gare alles zugedeckt {{time:4}}.', 'Vierte {{qty:eggs}} huevos batidos con sal y {{qty:spring-onions}} de cebolleta, tapa y cuece {{time:4}}.', 'Versez {{qty:eggs}} œufs battus avec du sel et {{qty:spring-onions}} d’oignons nouveaux, couvrez et laissez cuire {{time:4}}.', { timer: 4 }],
    ],
  },

  // more dinners
  {
    id: 'creamy-mushroom-chicken-thighs', slots: 'dinner', serves: 4, active: 15, total: 30, eq: 'stovetop', cuisine: 'french',
    title: ['Chicken thighs in creamy mushroom sauce', 'Hähnchenschenkel in Champignonrahm', 'Contramuslos en salsa cremosa de champiñones', 'Hauts de cuisse sauce crème-champignons'],
    summary: ['Keto and gluten-free, serve with a green salad.', 'Ketogeeignet und glutenfrei, dazu grüner Salat.', 'Cetogénico y sin gluten; sírvelo con ensalada verde.', 'Céto et sans gluten, à servir avec une salade verte.'],
    ing: [['chicken-thighs', 800, 'g'], ['mushrooms', 400, 'g'], ['cream', 200, 'ml'], ['garlic', 2, 'pcs'], ['baby-spinach', 100, 'g'], ['butter', 15, 'g'], ['salt', 1, 'tsp'], ['black-pepper', 0.5, 'tsp']],
    steps: [
      ['Season {{qty:chicken-thighs}} chicken and brown in {{qty:butter}} butter for {{time:6}} on each side. Set aside.', 'Würze {{qty:chicken-thighs}} Hähnchen und brate es in {{qty:butter}} Butter {{time:6}} pro Seite an. Herausnehmen.', 'Salpimienta {{qty:chicken-thighs}} de pollo y dóralo en {{qty:butter}} de mantequilla {{time:6}} por cada lado. Resérvalo.', 'Assaisonnez {{qty:chicken-thighs}} de poulet et faites-le dorer dans {{qty:butter}} de beurre {{time:6}} de chaque côté. Réservez.', { timer: 6 }],
      ['Fry {{qty:mushrooms}} mushrooms and {{qty:garlic}} garlic for {{time:5}}. Add {{qty:cream}} cream, the chicken and {{qty:baby-spinach}} spinach and simmer for {{time:8}}.', 'Brate {{qty:mushrooms}} Champignons und {{qty:garlic}} Knoblauch {{time:5}}. Gib {{qty:cream}} Sahne, das Hähnchen und {{qty:baby-spinach}} Spinat dazu und lass alles {{time:8}} köcheln.', 'Sofríe {{qty:mushrooms}} de champiñones y {{qty:garlic}} ajo {{time:5}}. Añade {{qty:cream}} de nata, el pollo y {{qty:baby-spinach}} de espinacas y cuece {{time:8}}.', 'Faites revenir {{qty:mushrooms}} de champignons et {{qty:garlic}} ail {{time:5}}. Ajoutez {{qty:cream}} de crème, le poulet et {{qty:baby-spinach}} d’épinards et laissez mijoter {{time:8}}.', { timer: 8 }],
    ],
  },
  {
    id: 'tuna-avocado-salad', slots: 'lunch|dinner', serves: 2, active: 10, total: 10, cuisine: 'international',
    title: ['Tuna, egg and avocado salad', 'Thunfisch-Ei-Avocado-Salat', 'Ensalada de atún, huevo y aguacate', 'Salade thon, œuf et avocat'],
    summary: ['Keto, gluten-free and dairy-free.', 'Ketogeeignet, glutenfrei und laktosefrei.', 'Cetogénica, sin gluten y sin lactosa.', 'Céto, sans gluten et sans lactose.'],
    ing: [['tuna', 150, 'g'], ['eggs', 2, 'pcs'], ['avocado', 1, 'pcs'], ['lettuce', 0.5, 'pcs'], ['cucumber', 0.5, 'pcs'], ['olive-oil', 2, 'tbsp'], ['lemon', 0.5, 'pcs'], ['salt', 0.25, 'tsp']],
    steps: [
      ['Boil {{qty:eggs}} eggs for {{time:9}}, cool and quarter.', 'Koche {{qty:eggs}} Eier {{time:9}}, schrecke sie ab und viertle sie.', 'Cuece {{qty:eggs}} huevos {{time:9}}, enfríalos y córtalos en cuartos.', 'Faites cuire {{qty:eggs}} œufs {{time:9}}, refroidissez-les et coupez-les en quartiers.', { timer: 9 }],
      ['Toss {{qty:lettuce}} lettuce, {{qty:cucumber}} cucumber, {{qty:avocado}} avocado and {{qty:tuna}} tuna with {{qty:olive-oil}} oil, the juice of {{qty:lemon}} lemon and salt. Add the eggs.', 'Mische {{qty:lettuce}} Salat, {{qty:cucumber}} Gurke, {{qty:avocado}} Avocado und {{qty:tuna}} Thunfisch mit {{qty:olive-oil}} Öl, dem Saft von {{qty:lemon}} Zitrone und Salz. Die Eier dazugeben.', 'Mezcla {{qty:lettuce}} lechuga, {{qty:cucumber}} pepino, {{qty:avocado}} aguacate y {{qty:tuna}} de atún con {{qty:olive-oil}} de aceite, el zumo de {{qty:lemon}} limón y sal. Añade los huevos.', 'Mélangez {{qty:lettuce}} laitue, {{qty:cucumber}} concombre, {{qty:avocado}} avocat et {{qty:tuna}} de thon avec {{qty:olive-oil}} d’huile, le jus de {{qty:lemon}} citron et du sel. Ajoutez les œufs.'],
    ],
  },
  {
    id: 'courgette-lasagne-beef', slots: 'dinner', serves: 4, active: 25, total: 65, eq: 'oven|stovetop', cuisine: 'italian', tags: 'freezable', left: 2,
    title: ['Courgette lasagne with beef', 'Zucchini-Lasagne mit Rinderhack', 'Lasaña de calabacín con carne', 'Lasagnes de courgettes au bœuf'],
    summary: ['Lasagne without pasta: low-carb and gluten-free.', 'Lasagne ohne Nudeln: Low Carb und glutenfrei.', 'Lasaña sin pasta: baja en carbohidratos y sin gluten.', 'Des lasagnes sans pâtes : pauvres en glucides et sans gluten.'],
    ing: [['courgette', 3, 'pcs'], ['minced-beef', 500, 'g'], ['chopped-tomatoes', 400, 'g'], ['onion', 1, 'pcs'], ['garlic', 2, 'pcs'], ['mozzarella', 250, 'g'], ['parmesan', 40, 'g'], ['dried-herbs', 1, 'tsp'], ['salt', 1, 'tsp']],
    steps: [
      ['Brown {{qty:minced-beef}} beef with {{qty:onion}} onion and {{qty:garlic}} garlic for {{time:8}}. Add {{qty:chopped-tomatoes}} tomatoes, {{qty:dried-herbs}} herbs and salt and simmer for {{time:10}}.', 'Brate {{qty:minced-beef}} Rinderhack mit {{qty:onion}} Zwiebel und {{qty:garlic}} Knoblauch {{time:8}} an. Gib {{qty:chopped-tomatoes}} Tomaten, {{qty:dried-herbs}} Kräuter und Salz dazu und lass alles {{time:10}} köcheln.', 'Dora {{qty:minced-beef}} de carne con {{qty:onion}} cebolla y {{qty:garlic}} ajo {{time:8}}. Añade {{qty:chopped-tomatoes}} de tomate, {{qty:dried-herbs}} de hierbas y sal y cuece {{time:10}}.', 'Faites dorer {{qty:minced-beef}} de bœuf avec {{qty:onion}} oignon et {{qty:garlic}} ail {{time:8}}. Ajoutez {{qty:chopped-tomatoes}} de tomates, {{qty:dried-herbs}} d’herbes et du sel et laissez mijoter {{time:10}}.', { timer: 10 }],
      ['Slice {{qty:courgette}} courgettes lengthways and layer with the sauce and {{qty:mozzarella}} mozzarella in a dish. Top with {{qty:parmesan}} parmesan.', 'Schneide {{qty:courgette}} Zucchini längs in Scheiben und schichte sie mit Soße und {{qty:mozzarella}} Mozzarella in eine Form. Mit {{qty:parmesan}} Parmesan bestreuen.', 'Corta {{qty:courgette}} calabacines a lo largo y alterna capas con la salsa y {{qty:mozzarella}} de mozzarella en una fuente. Cubre con {{qty:parmesan}} de parmesano.', 'Tranchez {{qty:courgette}} courgettes dans la longueur et alternez avec la sauce et {{qty:mozzarella}} de mozzarella dans un plat. Parsemez de {{qty:parmesan}} de parmesan.'],
      ['Bake at {{temp:190}} for {{time:35}}.', 'Backe alles bei {{temp:190}} {{time:35}}.', 'Hornea a {{temp:190}} durante {{time:35}}.', 'Enfournez à {{temp:190}} pendant {{time:35}}.', { timer: 35, temp: 190 }],
    ],
  },
  {
    id: 'tofu-lentil-shepherds-pie', slots: 'dinner', serves: 4, active: 30, total: 60, eq: 'oven|stovetop', cuisine: 'british', tags: 'batchable|freezable', left: 3,
    title: ['Vegan lentil and tofu shepherd’s pie', 'Veganer Linsen-Tofu-Auflauf mit Kartoffelhaube', 'Pastel vegano de lentejas y tofu con puré', 'Hachis parmentier végan aux lentilles et tofu'],
    summary: ['High-protein vegan comfort food under a potato crust.', 'Eiweißreiches veganes Wohlfühlessen unter einer Kartoffelhaube.', 'Comida reconfortante vegana y proteica bajo una capa de puré.', 'Un plat végan réconfortant et protéiné sous une croûte de purée.'],
    ing: [['tofu', 600, 'g'], ['red-lentils', 200, 'g'], ['carrots', 2, 'pcs'], ['onion', 1, 'pcs'], ['tomato-paste', 2, 'tbsp'], ['stock-cubes', 1, 'pcs'], ['potatoes', 800, 'g'], ['soy-drink', 150, 'ml'], ['vegetable-oil', 2, 'tbsp'], ['salt', 1, 'tsp']],
    steps: [
      ['Boil {{qty:potatoes}} potatoes for {{time:20}} and mash with {{qty:soy-drink}} soya drink, half of {{qty:vegetable-oil}} oil and salt.', 'Koche {{qty:potatoes}} Kartoffeln {{time:20}} und stampfe sie mit {{qty:soy-drink}} Sojadrink, der Hälfte von {{qty:vegetable-oil}} Öl und Salz.', 'Cuece {{qty:potatoes}} de patatas {{time:20}} y hazlas puré con {{qty:soy-drink}} de bebida de soja, la mitad de {{qty:vegetable-oil}} de aceite y sal.', 'Faites cuire {{qty:potatoes}} de pommes de terre {{time:20}} et écrasez-les avec {{qty:soy-drink}} de boisson au soja, la moitié de {{qty:vegetable-oil}} d’huile et du sel.', { timer: 20 }],
      ['Crumble {{qty:tofu}} tofu and fry with {{qty:onion}} onion and {{qty:carrots}} carrots in the rest of the oil for {{time:8}}. Add {{qty:red-lentils}} lentils, {{qty:tomato-paste}} tomato purée, 600 ml water and {{qty:stock-cubes}} stock cube and simmer for {{time:12}}.', 'Bröckle {{qty:tofu}} Tofu und brate ihn mit {{qty:onion}} Zwiebel und {{qty:carrots}} Karotten im restlichen Öl {{time:8}}. Gib {{qty:red-lentils}} Linsen, {{qty:tomato-paste}} Tomatenmark, 600 ml Wasser und {{qty:stock-cubes}} Brühwürfel dazu und lass alles {{time:12}} köcheln.', 'Desmenuza {{qty:tofu}} de tofu y sofríelo con {{qty:onion}} cebolla y {{qty:carrots}} zanahorias en el resto del aceite {{time:8}}. Añade {{qty:red-lentils}} de lentejas, {{qty:tomato-paste}} de concentrado, 600 ml de agua y {{qty:stock-cubes}} pastilla de caldo y cuece {{time:12}}.', 'Émiettez {{qty:tofu}} de tofu et faites-le revenir avec {{qty:onion}} oignon et {{qty:carrots}} carottes dans le reste d’huile {{time:8}}. Ajoutez {{qty:red-lentils}} de lentilles, {{qty:tomato-paste}} de concentré, 600 ml d’eau et {{qty:stock-cubes}} cube de bouillon et laissez mijoter {{time:12}}.', { timer: 12 }],
      ['Top with the mash and bake at {{temp:200}} for {{time:20}}.', 'Bedecke alles mit dem Püree und backe es bei {{temp:200}} {{time:20}}.', 'Cubre con el puré y hornea a {{temp:200}} durante {{time:20}}.', 'Couvrez de purée et enfournez à {{temp:200}} pendant {{time:20}}.', { timer: 20, temp: 200 }],
    ],
  },
  {
    id: 'tofu-edamame-stir-fry', slots: 'dinner|lunch', serves: 4, active: 20, total: 20, eq: 'stovetop', cuisine: 'asian',
    title: ['Tofu, edamame and broccoli stir-fry', 'Tofu-Edamame-Brokkoli-Pfanne', 'Salteado de tofu, edamame y brócoli', 'Sauté de tofu, edamame et brocoli'],
    summary: ['Vegan, high in protein and low in carbs.', 'Vegan, eiweißreich und kohlenhydratarm.', 'Vegano, rico en proteína y bajo en carbohidratos.', 'Végan, riche en protéines et pauvre en glucides.'],
    ing: [['tofu', 800, 'g'], ['edamame', 400, 'g'], ['broccoli', 500, 'g'], ['garlic', 3, 'pcs'], ['ginger', 20, 'g'], ['soy-sauce', 3, 'tbsp'], ['vegetable-oil', 2, 'tbsp'], ['chili-flakes', 0.5, 'tsp']],
    steps: [
      ['Fry {{qty:tofu}} diced tofu in {{qty:vegetable-oil}} oil for {{time:8}} until golden.', 'Brate {{qty:tofu}} gewürfelten Tofu in {{qty:vegetable-oil}} Öl {{time:8}} goldbraun.', 'Fríe {{qty:tofu}} de tofu en dados en {{qty:vegetable-oil}} de aceite {{time:8}} hasta dorarlo.', 'Faites dorer {{qty:tofu}} de tofu en dés dans {{qty:vegetable-oil}} d’huile {{time:8}}.', { timer: 8 }],
      ['Add {{qty:broccoli}} broccoli, {{qty:edamame}} edamame, {{qty:garlic}} garlic, {{qty:ginger}} ginger and {{qty:chili-flakes}} chili and stir-fry for {{time:5}}. Add {{qty:soy-sauce}} soy sauce.', 'Gib {{qty:broccoli}} Brokkoli, {{qty:edamame}} Edamame, {{qty:garlic}} Knoblauch, {{qty:ginger}} Ingwer und {{qty:chili-flakes}} Chili dazu und brate alles {{time:5}}. Mit {{qty:soy-sauce}} Sojasauce ablöschen.', 'Añade {{qty:broccoli}} de brócoli, {{qty:edamame}} de edamame, {{qty:garlic}} ajo, {{qty:ginger}} de jengibre y {{qty:chili-flakes}} de guindilla y saltea {{time:5}}. Añade {{qty:soy-sauce}} de salsa de soja.', 'Ajoutez {{qty:broccoli}} de brocoli, {{qty:edamame}} d’edamame, {{qty:garlic}} ail, {{qty:ginger}} de gingembre et {{qty:chili-flakes}} de piment, et faites sauter {{time:5}}. Ajoutez {{qty:soy-sauce}} de sauce soja.', { timer: 5 }],
    ],
  },
  {
    id: 'smoked-tofu-chickpea-curry', slots: 'dinner', serves: 4, active: 15, total: 30, eq: 'stovetop', cuisine: 'indian',
    title: ['Smoked tofu and chickpea curry', 'Räuchertofu-Kichererbsen-Curry', 'Curry de tofu ahumado y garbanzos', 'Curry de tofu fumé et pois chiches'],
    summary: ['A vegan, gluten-free curry with lots of protein.', 'Ein veganes, glutenfreies Curry mit viel Eiweiß.', 'Un curry vegano y sin gluten con mucha proteína.', 'Un curry végan et sans gluten, riche en protéines.'],
    ing: [['smoked-tofu', 600, 'g'], ['chickpeas', 480, 'g'], ['chopped-tomatoes', 400, 'g'], ['coconut-milk', 200, 'ml'], ['onion', 1, 'pcs'], ['garlic', 2, 'pcs'], ['ginger', 20, 'g'], ['curry-powder', 1, 'tbsp'], ['baby-spinach', 100, 'g'], ['vegetable-oil', 1, 'tbsp'], ['salt', 0.5, 'tsp']],
    steps: [
      ['Fry {{qty:smoked-tofu}} diced smoked tofu in {{qty:vegetable-oil}} oil for {{time:5}}. Add {{qty:onion}} onion, {{qty:garlic}} garlic, {{qty:ginger}} ginger and {{qty:curry-powder}} curry powder for {{time:3}}.', 'Brate {{qty:smoked-tofu}} gewürfelten Räuchertofu in {{qty:vegetable-oil}} Öl {{time:5}}. Gib {{qty:onion}} Zwiebel, {{qty:garlic}} Knoblauch, {{qty:ginger}} Ingwer und {{qty:curry-powder}} Currypulver für {{time:3}} dazu.', 'Fríe {{qty:smoked-tofu}} de tofu ahumado en dados en {{qty:vegetable-oil}} de aceite {{time:5}}. Añade {{qty:onion}} cebolla, {{qty:garlic}} ajo, {{qty:ginger}} de jengibre y {{qty:curry-powder}} de curry durante {{time:3}}.', 'Faites dorer {{qty:smoked-tofu}} de tofu fumé en dés dans {{qty:vegetable-oil}} d’huile {{time:5}}. Ajoutez {{qty:onion}} oignon, {{qty:garlic}} ail, {{qty:ginger}} de gingembre et {{qty:curry-powder}} de curry pendant {{time:3}}.', { timer: 5 }],
      ['Add {{qty:chickpeas}} chickpeas, {{qty:chopped-tomatoes}} tomatoes and {{qty:coconut-milk}} coconut milk and simmer for {{time:15}}. Stir in {{qty:baby-spinach}} spinach and salt.', 'Gib {{qty:chickpeas}} Kichererbsen, {{qty:chopped-tomatoes}} Tomaten und {{qty:coconut-milk}} Kokosmilch dazu und lass alles {{time:15}} köcheln. Rühre {{qty:baby-spinach}} Spinat und Salz unter.', 'Añade {{qty:chickpeas}} de garbanzos, {{qty:chopped-tomatoes}} de tomate y {{qty:coconut-milk}} de leche de coco y cuece {{time:15}}. Incorpora {{qty:baby-spinach}} de espinacas y sal.', 'Ajoutez {{qty:chickpeas}} de pois chiches, {{qty:chopped-tomatoes}} de tomates et {{qty:coconut-milk}} de lait de coco et laissez mijoter {{time:15}}. Incorporez {{qty:baby-spinach}} d’épinards et du sel.', { timer: 15 }],
    ],
  },
  {
    id: 'quark-stuffed-peppers', slots: 'dinner', serves: 4, active: 15, total: 45, eq: 'oven', cuisine: 'german',
    title: ['Peppers stuffed with quark and feta', 'Paprika gefüllt mit Quark und Feta', 'Pimientos rellenos de quark y feta', 'Poivrons farcis au fromage blanc et à la feta'],
    summary: ['Vegetarian, gluten-free and high in protein.', 'Vegetarisch, glutenfrei und eiweißreich.', 'Vegetarianos, sin gluten y ricos en proteína.', 'Végétariens, sans gluten et riches en protéines.'],
    ing: [['red-pepper', 4, 'pcs'], ['quark', 500, 'g'], ['feta', 200, 'g'], ['eggs', 2, 'pcs'], ['baby-spinach', 100, 'g'], ['grated-cheese', 80, 'g'], ['dried-herbs', 1, 'tsp'], ['black-pepper', 0.5, 'tsp']],
    steps: [
      ['Mix {{qty:quark}} quark, {{qty:feta}} crumbled feta, {{qty:eggs}} eggs, {{qty:baby-spinach}} chopped spinach, {{qty:dried-herbs}} herbs and pepper.', 'Vermische {{qty:quark}} Quark, {{qty:feta}} zerbröckelten Feta, {{qty:eggs}} Eier, {{qty:baby-spinach}} gehackten Spinat, {{qty:dried-herbs}} Kräuter und Pfeffer.', 'Mezcla {{qty:quark}} de quark, {{qty:feta}} de feta desmenuzado, {{qty:eggs}} huevos, {{qty:baby-spinach}} de espinacas picadas, {{qty:dried-herbs}} de hierbas y pimienta.', 'Mélangez {{qty:quark}} de fromage blanc, {{qty:feta}} de feta émiettée, {{qty:eggs}} œufs, {{qty:baby-spinach}} d’épinards hachés, {{qty:dried-herbs}} d’herbes et du poivre.'],
      ['Halve {{qty:red-pepper}} peppers, fill them, top with {{qty:grated-cheese}} cheese and bake at {{temp:190}} for {{time:30}}.', 'Halbiere {{qty:red-pepper}} Paprika, fülle sie, bestreue sie mit {{qty:grated-cheese}} Käse und backe sie bei {{temp:190}} {{time:30}}.', 'Parte {{qty:red-pepper}} pimientos por la mitad, rellénalos, cubre con {{qty:grated-cheese}} de queso y hornea a {{temp:190}} durante {{time:30}}.', 'Coupez {{qty:red-pepper}} poivrons en deux, farcissez-les, parsemez de {{qty:grated-cheese}} de fromage et enfournez à {{temp:190}} pendant {{time:30}}.', { timer: 30, temp: 190 }],
    ],
  },
  {
    id: 'egg-curry-spinach', slots: 'dinner', serves: 4, active: 15, total: 30, eq: 'stovetop', cuisine: 'indian',
    title: ['Egg and spinach curry', 'Eier-Spinat-Curry', 'Curry de huevo y espinacas', 'Curry d’œufs aux épinards'],
    summary: ['Vegetarian, gluten-free, with rice or on its own.', 'Vegetarisch und glutenfrei, mit Reis oder pur.', 'Vegetariano y sin gluten, con arroz o solo.', 'Végétarien et sans gluten, avec du riz ou seul.'],
    ing: [['eggs', 8, 'pcs'], ['frozen-spinach', 450, 'g'], ['chopped-tomatoes', 400, 'g'], ['natural-yogurt', 150, 'g'], ['onion', 1, 'pcs'], ['garlic', 2, 'pcs'], ['ginger', 15, 'g'], ['curry-powder', 1, 'tbsp'], ['vegetable-oil', 1, 'tbsp'], ['rice', 200, 'g'], ['salt', 1, 'tsp']],
    steps: [
      ['Boil {{qty:eggs}} eggs for {{time:9}}, cool and peel. Cook {{qty:rice}} rice.', 'Koche {{qty:eggs}} Eier {{time:9}}, schrecke sie ab und schäle sie. Koche {{qty:rice}} Reis.', 'Cuece {{qty:eggs}} huevos {{time:9}}, enfríalos y pélalos. Cuece {{qty:rice}} de arroz.', 'Faites cuire {{qty:eggs}} œufs {{time:9}}, refroidissez-les et écalez-les. Faites cuire {{qty:rice}} de riz.', { timer: 9 }],
      ['Fry {{qty:onion}} onion, {{qty:garlic}} garlic, {{qty:ginger}} ginger and {{qty:curry-powder}} curry powder in {{qty:vegetable-oil}} oil for {{time:4}}. Add {{qty:chopped-tomatoes}} tomatoes and {{qty:frozen-spinach}} spinach and simmer for {{time:10}}.', 'Brate {{qty:onion}} Zwiebel, {{qty:garlic}} Knoblauch, {{qty:ginger}} Ingwer und {{qty:curry-powder}} Currypulver in {{qty:vegetable-oil}} Öl {{time:4}}. Gib {{qty:chopped-tomatoes}} Tomaten und {{qty:frozen-spinach}} Spinat dazu und lass alles {{time:10}} köcheln.', 'Sofríe {{qty:onion}} cebolla, {{qty:garlic}} ajo, {{qty:ginger}} de jengibre y {{qty:curry-powder}} de curry en {{qty:vegetable-oil}} de aceite {{time:4}}. Añade {{qty:chopped-tomatoes}} de tomate y {{qty:frozen-spinach}} de espinacas y cuece {{time:10}}.', 'Faites revenir {{qty:onion}} oignon, {{qty:garlic}} ail, {{qty:ginger}} de gingembre et {{qty:curry-powder}} de curry dans {{qty:vegetable-oil}} d’huile {{time:4}}. Ajoutez {{qty:chopped-tomatoes}} de tomates et {{qty:frozen-spinach}} d’épinards et laissez mijoter {{time:10}}.', { timer: 10 }],
      ['Stir in {{qty:natural-yogurt}} yoghurt off the heat, add the halved eggs and salt, and serve with the rice.', 'Rühre {{qty:natural-yogurt}} Joghurt neben dem Herd ein, gib die halbierten Eier und Salz dazu und serviere alles mit dem Reis.', 'Fuera del fuego, añade {{qty:natural-yogurt}} de yogur, los huevos partidos y sal, y sirve con el arroz.', 'Hors du feu, incorporez {{qty:natural-yogurt}} de yaourt, les œufs coupés en deux et du sel, et servez avec le riz.'],
    ],
  },
  {
    id: 'turkey-steak-mediterranean-veg', slots: 'dinner', serves: 4, active: 20, total: 25, eq: 'stovetop', cuisine: 'mediterranean',
    title: ['Turkey steaks with Mediterranean vegetables', 'Putensteaks mit Mittelmeergemüse', 'Filetes de pavo con verduras mediterráneas', 'Escalopes de dinde aux légumes du soleil'],
    summary: ['Lean, keto-friendly and dairy-free.', 'Mager, ketogeeignet und laktosefrei.', 'Magro, apto para dieta cetogénica y sin lactosa.', 'Maigre, compatible céto et sans lactose.'],
    ing: [['turkey-steaks', 700, 'g'], ['courgette', 2, 'pcs'], ['aubergine', 1, 'pcs'], ['cherry-tomatoes', 250, 'g'], ['garlic', 2, 'pcs'], ['olive-oil', 3, 'tbsp'], ['dried-herbs', 2, 'tsp'], ['salt', 1, 'tsp']],
    steps: [
      ['Fry {{qty:aubergine}} diced aubergine and {{qty:courgette}} courgettes in two thirds of {{qty:olive-oil}} oil for {{time:10}}. Add {{qty:cherry-tomatoes}} tomatoes, {{qty:garlic}} garlic, {{qty:dried-herbs}} herbs and salt.', 'Brate {{qty:aubergine}} gewürfelte Aubergine und {{qty:courgette}} Zucchini in zwei Dritteln von {{qty:olive-oil}} Öl {{time:10}}. Gib {{qty:cherry-tomatoes}} Tomaten, {{qty:garlic}} Knoblauch, {{qty:dried-herbs}} Kräuter und Salz dazu.', 'Fríe {{qty:aubergine}} berenjena y {{qty:courgette}} calabacines en dados en dos tercios de {{qty:olive-oil}} de aceite {{time:10}}. Añade {{qty:cherry-tomatoes}} de tomates, {{qty:garlic}} ajo, {{qty:dried-herbs}} de hierbas y sal.', 'Faites revenir {{qty:aubergine}} aubergine et {{qty:courgette}} courgettes en dés dans les deux tiers de {{qty:olive-oil}} d’huile {{time:10}}. Ajoutez {{qty:cherry-tomatoes}} de tomates, {{qty:garlic}} ail, {{qty:dried-herbs}} d’herbes et du sel.', { timer: 10 }],
      ['Fry {{qty:turkey-steaks}} turkey steaks in the rest of the oil for {{time:4}} on each side and serve on the vegetables.', 'Brate {{qty:turkey-steaks}} Putensteaks im restlichen Öl {{time:4}} pro Seite und serviere sie auf dem Gemüse.', 'Fríe {{qty:turkey-steaks}} de filetes de pavo en el resto del aceite {{time:4}} por cada lado y sírvelos sobre las verduras.', 'Faites cuire {{qty:turkey-steaks}} d’escalopes de dinde dans le reste d’huile {{time:4}} de chaque côté et servez sur les légumes.', { timer: 4 }],
    ],
  },
  {
    id: 'salmon-cauliflower-mash', slots: 'dinner', serves: 4, active: 20, total: 25, eq: 'stovetop|blender', cuisine: 'nordic',
    title: ['Salmon with cauliflower mash and green beans', 'Lachs mit Blumenkohlpüree und grünen Bohnen', 'Salmón con puré de coliflor y judías verdes', 'Saumon, purée de chou-fleur et haricots verts'],
    summary: ['Keto and gluten-free, and still a proper dinner.', 'Ketogeeignet, glutenfrei und trotzdem ein richtiges Abendessen.', 'Cetogénico, sin gluten y una cena completa.', 'Céto, sans gluten et un vrai dîner.'],
    ing: [['salmon-fillet', 600, 'g'], ['cauliflower', 1, 'pcs'], ['green-beans', 400, 'g'], ['butter', 30, 'g'], ['cream', 50, 'ml'], ['lemon', 1, 'pcs'], ['salt', 1, 'tsp'], ['black-pepper', 0.5, 'tsp']],
    steps: [
      ['Boil {{qty:cauliflower}} cauliflower florets for {{time:10}} and blend with {{qty:butter}} butter, {{qty:cream}} cream and salt.', 'Gare {{qty:cauliflower}} Blumenkohlröschen {{time:10}} und püriere sie mit {{qty:butter}} Butter, {{qty:cream}} Sahne und Salz.', 'Cuece {{qty:cauliflower}} coliflor en ramitos {{time:10}} y tritúrala con {{qty:butter}} de mantequilla, {{qty:cream}} de nata y sal.', 'Faites cuire {{qty:cauliflower}} chou-fleur en fleurettes {{time:10}} et mixez avec {{qty:butter}} de beurre, {{qty:cream}} de crème et du sel.', { timer: 10 }],
      ['Boil {{qty:green-beans}} beans for {{time:7}}. Fry {{qty:salmon-fillet}} salmon for {{time:4}} on each side and finish with {{qty:lemon}} lemon and pepper.', 'Gare {{qty:green-beans}} Bohnen {{time:7}}. Brate {{qty:salmon-fillet}} Lachs {{time:4}} pro Seite und beträufle ihn mit {{qty:lemon}} Zitrone, dazu Pfeffer.', 'Hierve {{qty:green-beans}} de judías {{time:7}}. Fríe {{qty:salmon-fillet}} de salmón {{time:4}} por cada lado y termina con {{qty:lemon}} limón y pimienta.', 'Faites bouillir {{qty:green-beans}} de haricots {{time:7}}. Faites cuire {{qty:salmon-fillet}} de saumon {{time:4}} de chaque côté et terminez avec {{qty:lemon}} citron et du poivre.', { timer: 7 }],
    ],
  },
  {
    id: 'pollock-curry-coconut', slots: 'dinner', serves: 4, active: 15, total: 25, eq: 'stovetop', cuisine: 'thai',
    title: ['Coconut fish curry', 'Fisch-Kokos-Curry', 'Curry de pescado con coco', 'Curry de poisson au coco'],
    summary: ['Pollock in a mild coconut sauce, gluten- and dairy-free.', 'Seelachs in milder Kokossoße, gluten- und laktosefrei.', 'Abadejo en salsa suave de coco, sin gluten ni lactosa.', 'Lieu dans une sauce coco douce, sans gluten ni lactose.'],
    ing: [['frozen-pollock', 800, 'g'], ['coconut-milk', 400, 'ml'], ['red-pepper', 1, 'pcs'], ['frozen-peas', 150, 'g'], ['ginger', 20, 'g'], ['garlic', 2, 'pcs'], ['curry-powder', 1, 'tbsp'], ['lime', 1, 'pcs'], ['rice', 250, 'g'], ['vegetable-oil', 1, 'tbsp'], ['salt', 1, 'tsp']],
    steps: [
      ['Cook {{qty:rice}} rice. Fry {{qty:garlic}} garlic, {{qty:ginger}} ginger and {{qty:curry-powder}} curry powder in {{qty:vegetable-oil}} oil for {{time:2}}.', 'Koche {{qty:rice}} Reis. Brate {{qty:garlic}} Knoblauch, {{qty:ginger}} Ingwer und {{qty:curry-powder}} Currypulver in {{qty:vegetable-oil}} Öl {{time:2}}.', 'Cuece {{qty:rice}} de arroz. Sofríe {{qty:garlic}} ajo, {{qty:ginger}} de jengibre y {{qty:curry-powder}} de curry en {{qty:vegetable-oil}} de aceite {{time:2}}.', 'Faites cuire {{qty:rice}} de riz. Faites revenir {{qty:garlic}} ail, {{qty:ginger}} de gingembre et {{qty:curry-powder}} de curry dans {{qty:vegetable-oil}} d’huile {{time:2}}.'],
      ['Add {{qty:coconut-milk}} coconut milk and {{qty:red-pepper}} pepper and simmer for {{time:5}}. Add {{qty:frozen-pollock}} thawed fish in chunks and {{qty:frozen-peas}} peas and simmer for {{time:7}}. Finish with {{qty:lime}} lime and salt.', 'Gib {{qty:coconut-milk}} Kokosmilch und {{qty:red-pepper}} Paprika dazu und lass alles {{time:5}} köcheln. Gib {{qty:frozen-pollock}} aufgetauten Fisch in Stücken und {{qty:frozen-peas}} Erbsen dazu und gare alles {{time:7}}. Mit {{qty:lime}} Limette und Salz abschmecken.', 'Añade {{qty:coconut-milk}} de leche de coco y {{qty:red-pepper}} pimiento y cuece {{time:5}}. Agrega {{qty:frozen-pollock}} de pescado descongelado en trozos y {{qty:frozen-peas}} de guisantes y cuece {{time:7}}. Termina con {{qty:lime}} lima y sal.', 'Ajoutez {{qty:coconut-milk}} de lait de coco et {{qty:red-pepper}} poivron et laissez mijoter {{time:5}}. Ajoutez {{qty:frozen-pollock}} de poisson décongelé en morceaux et {{qty:frozen-peas}} de petits pois et laissez mijoter {{time:7}}. Terminez avec {{qty:lime}} citron vert et du sel.', { timer: 7 }],
    ],
  },
  {
    id: 'mince-stuffed-courgettes', slots: 'dinner', serves: 4, active: 20, total: 50, eq: 'oven|stovetop', cuisine: 'mediterranean',
    title: ['Courgettes stuffed with mince', 'Gefüllte Zucchini mit Hackfleisch', 'Calabacines rellenos de carne', 'Courgettes farcies à la viande'],
    summary: ['Low-carb, gluten-free and family friendly.', 'Low Carb, glutenfrei und familienfreundlich.', 'Bajos en carbohidratos, sin gluten y para toda la familia.', 'Pauvres en glucides, sans gluten et pour toute la famille.'],
    ing: [['courgette', 4, 'pcs'], ['mixed-mince', 500, 'g'], ['onion', 1, 'pcs'], ['garlic', 2, 'pcs'], ['tomato-passata', 300, 'g'], ['grated-cheese', 100, 'g'], ['dried-herbs', 1, 'tsp'], ['salt', 1, 'tsp']],
    steps: [
      ['Halve {{qty:courgette}} courgettes lengthways and scoop out the middle. Chop it.', 'Halbiere {{qty:courgette}} Zucchini längs und höhle sie aus. Hacke das Innere.', 'Parte {{qty:courgette}} calabacines a lo largo y vacíalos. Pica la pulpa.', 'Coupez {{qty:courgette}} courgettes en deux dans la longueur et évidez-les. Hachez la chair.'],
      ['Brown {{qty:mixed-mince}} mince with {{qty:onion}} onion, {{qty:garlic}} garlic and the chopped courgette for {{time:8}}. Add {{qty:tomato-passata}} passata, {{qty:dried-herbs}} herbs and salt.', 'Brate {{qty:mixed-mince}} Hackfleisch mit {{qty:onion}} Zwiebel, {{qty:garlic}} Knoblauch und dem gehackten Zucchinifleisch {{time:8}} an. Gib {{qty:tomato-passata}} passierte Tomaten, {{qty:dried-herbs}} Kräuter und Salz dazu.', 'Dora {{qty:mixed-mince}} de carne picada con {{qty:onion}} cebolla, {{qty:garlic}} ajo y la pulpa del calabacín {{time:8}}. Añade {{qty:tomato-passata}} de tomate, {{qty:dried-herbs}} de hierbas y sal.', 'Faites dorer {{qty:mixed-mince}} de viande hachée avec {{qty:onion}} oignon, {{qty:garlic}} ail et la chair de courgette {{time:8}}. Ajoutez {{qty:tomato-passata}} de coulis, {{qty:dried-herbs}} d’herbes et du sel.', { timer: 8 }],
      ['Fill the courgettes, top with {{qty:grated-cheese}} cheese and bake at {{temp:190}} for {{time:25}}.', 'Fülle die Zucchini, bestreue sie mit {{qty:grated-cheese}} Käse und backe sie bei {{temp:190}} {{time:25}}.', 'Rellena los calabacines, cubre con {{qty:grated-cheese}} de queso y hornea a {{temp:190}} durante {{time:25}}.', 'Farcissez les courgettes, parsemez de {{qty:grated-cheese}} de fromage et enfournez à {{temp:190}} pendant {{time:25}}.', { timer: 25, temp: 190 }],
    ],
  },
];
