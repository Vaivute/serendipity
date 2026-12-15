// Each short title has a full catalogue record in credits.js.
// The connections below are editorial, except for explicitly labelled historical links.
const works = {};
function work(id, title, artist, medium, body, detail, alt, tags = '') {
  works[id] = { id, title, artist, medium, body, detail, alt, tags };
}
work(
  'wave',
  'The Great Wave',
  'Katsushika Hokusai',
  'Woodblock print',
  'Look through the hollow of the wave. That little white peak is Mount Fuji. Hokusai has made a mountain look small enough to be swallowed by the sea.',
  'Three long boats almost disappear in the troughs. Follow the smaller wave on the left. Its outline echoes the distant mountain. Hokusai used indigo and imported Prussian blue in his landscapes. This print belongs to his series Thirty-six Views of Mount Fuji.',
  'A towering blue wave curls above three boats, framing the distant white summit of Mount Fuji.',
  'Japan Edo ukiyo-e Kanagawa perspective blue',
);
work(
  'fuji',
  'Red Fuji',
  'Katsushika Hokusai',
  'Woodblock print',
  'The mountain has taken over the picture. A few little white streaks near the summit are almost the only clues to its immense scale.',
  'The title, South Wind, Clear Sky, gives us the weather. The reddish colour is associated with dawn in early autumn. Try counting the trees at the foot of the mountain before your eye gives up and sees a forest.',
  'Red slopes of Mount Fuji climb into horizontal rows of white clouds over a green forest.',
  'Japan Edo ukiyo-e print mountain',
);
work(
  'falls',
  'Amida Falls',
  'Katsushika Hokusai',
  'Woodblock print',
  'At the top of the waterfall you look down into a circle of water. A little lower, you seem to be standing right in front of the falling stream.',
  'Find the tiny figures on the ledge at the left. Cover them with a finger. How much smaller can you make the falls feel? This print belongs to a series devoted to Japanese waterfalls.',
  'A blue whirlpool empties into white ribbons of water beside a ledge with tiny travellers.',
  'Japan Edo ukiyo-e landscape perspective',
);
work(
  'rain',
  'Sudden Shower',
  'Utagawa Hiroshige',
  'Woodblock print',
  'The people bend into the downpour. Look closely and you’ll see the rain falls at more than one angle. Every fine line had to survive the cutting and printing of a woodblock.',
  'This view of Shin-Ōhashi Bridge comes from One Hundred Famous Views of Edo. The bridge climbs across the page in one direction. The far bank tips in the other. Find the person on the raft between them.',
  'Rain streaks diagonally over people hurrying across a wooden bridge in Edo.',
  'Japan Edo ukiyo-e bridge landscape',
);
work(
  'field',
  'Wheat Field with Cypresses',
  'Vincent van Gogh',
  'Oil painting',
  'Start with the gold of the wheat and move up into the clouds. The brush changes colour, yet the same restless movement carries on across the horizon.',
  'Van Gogh worked on this view at Saint-Rémy in 1889. He sent reed-pen drawings of his new cypress compositions to his brother Theo. Imagine copying the whole scene in black ink. Which marks would you keep?',
  'A golden field runs below curling clouds and dark green cypresses.',
  'France wheat wind post-impressionism paint',
);
work(
  'tree',
  'Cypresses',
  'Vincent van Gogh',
  'Oil painting',
  'There’s barely enough sky to contain these trees. Trace the outer edges of the branches and watch the same curves reappear in the clouds.',
  'Van Gogh painted this close view in Saint-Rémy in June 1889. He chose a vertical canvas and pushed the tops of the trees right to its edge. Look for the small crescent moon on the right.',
  'Two towering green cypresses curl against a pale sky and a crescent moon.',
  'France post-impressionism paint',
);
work(
  'irises',
  'Irises',
  'Vincent van Gogh',
  'Oil painting',
  'Imagine these flowers violet and the wall behind them pink. Some of the red pigment has faded. Time has quietly changed the colour scheme.',
  'This was one of four bouquets Van Gogh painted in May 1890 before leaving Saint-Rémy. He described the colours in writing. That gives us a way to picture something the canvas can no longer show.',
  'Blue irises spill from a white vase against a pale background.',
  'France pigment post-impressionism garden flowers paint',
);
work(
  'sea',
  'The Great Wave, Sète',
  'Gustave Le Gray',
  'Photography',
  'Sea and sky appear to share a single instant. Le Gray made seascapes by printing two negatives on one sheet of paper, one exposed for the water and one for the clouds.',
  'Early photographic materials were unevenly sensitive to different colours. A well-exposed sea could leave a blank sky. Le Gray sometimes paired skies and seas photographed at entirely different times or places. Look for a seam along the horizon.',
  'A breaking wave in a sepia photograph under a dramatic sky with sunlight breaking through.',
  'France photograph albumen composite ocean',
);
work(
  'stage',
  'The Ballet Rehearsal',
  'Edgar Degas',
  'Mixed media',
  'Look away from the dancers in formation. One woman is reaching round to scratch her back. Another yawns. These apparently accidental moments took careful planning.',
  'Degas made preparatory drawings for almost every figure. Follow the diagonal of the stage from the cluster of dancers on the left into the emptier space on the right. Where would you be sitting to have this view?',
  'Dancers gather in the wings and rehearse on a stage seen at a sharp diagonal.',
  'France theatre impressionism dance',
);
work(
  'andes',
  'Heart of the Andes',
  'Frederic Edwin Church',
  'Oil painting',
  'Church invited visitors to inspect this vast painting through opera glasses. Try the same trick here. Enlarge the picture and look for a tiny cross among the trees.',
  'Church combined studies made in Ecuador into a single landscape. The painting once hung in a massive frame resembling a window. Travel from the foliage at the bottom to the snow in the distance and back again.',
  'A bright river flows between densely forested slopes beneath a distant snowy mountain.',
  'America Ecuador mountain landscape paint',
);
work(
  'room',
  'Young Woman with a Water Pitcher',
  'Johannes Vermeer',
  'Oil painting',
  'One hand touches the window, the other rests on a pitcher. Follow the light across the white linen and down to the glint of metal. Can you tell what she will do next?',
  'A map hangs behind the woman. For a moment, the little room contains an enormous stretch of the world. Cover the map and look again at the distance between the two hands.',
  'Window light falls on a woman in a blue dress and white head covering beside a silver pitcher.',
  'Netherlands Dutch Delft domestic interior light map paint',
);
work(
  'beach',
  'By the Seashore',
  'Auguste Renoir',
  'Oil painting',
  'Look at the wicker chair, then the water behind it. The woman probably sat for Renoir in his studio. His studies of the Normandy coast supplied the sea.',
  'Compare the precision of the face with the loose strokes along the shore. Renoir had returned from Italy with a renewed interest in Renaissance painting. Where does the carefully drawn figure give way to the beach?',
  'A woman in a blue dress sits in a wicker chair with a softly painted coastline behind her.',
  'France impressionism portrait sea studio paint',
);
work(
  'whalers',
  'Whalers',
  'J. M. W. Turner',
  'Oil painting',
  'Give your eyes a moment to find the ship. When Turner exhibited this painting in 1845, some viewers struggled to make out what they were looking at.',
  'Try following the pale sails down towards the small boats. Turner lets the edges of things dissolve into spray. How much detail did you need before the marks began to look like a ship?',
  'A pale sailing ship is almost lost in mist and spray on a rough sea.',
  'England Britain maritime romanticism storm paint',
);
work(
  'dish',
  'Two Intertwined Dragons',
  'Safavid Iran',
  'Ceramics',
  'Find the head of one dragon and try to follow its body all the way round. The painter borrowed from Chinese blue-and-white porcelain to make this Iranian dish.',
  'The Met identifies a taste for Chinese export porcelain known as Kraak ware in seventeenth-century Iran. The decoration on this dish draws together designs from more than one period. Compare the busy centre with the divided rim.',
  'Two blue dragons coil around each other at the centre of a round blue and white dish.',
  'Persia ceramic stonepaste pottery Chinese blue',
);
work(
  'carpet',
  'A Garden Carpet',
  'Northwestern Iran or Kurdistan',
  'Textiles',
  'Imagine walking across this garden in bare feet. Seen from above, the canals divide the ground. Along their banks, cypresses stand up sideways so you can see their full height.',
  'This surviving fragment uses a Persian garden plan. Look among the flowering trees for birds. A single textile lets you hover above the garden and stand inside it at the same time.',
  'A wool carpet divided into planted beds by a grid of pale channels.',
  'Persia garden pattern map weaving textile',
);
work(
  'garden',
  'A Porch and Garden',
  'Middle Kingdom Egypt',
  'Model making',
  'An entire garden small enough to take with you. This model was found in a hidden chamber in the tomb of Meketre. Look for the tiny red fruit among the sycamore figs.',
  'There is a pond in the middle of this garden. Even the roof has three spouts to drain away rain, a rare event in Upper Egypt. What detail would you insist on keeping in a miniature of your own home?',
  'A painted wooden model of a courtyard with small trees, a pool and a columned porch.',
  'ancient Egyptian sculpture architecture miniature',
);
work(
  'rhino',
  'The Rhinoceros',
  'Albrecht Dürer',
  'Woodcut',
  'Dürer never saw this animal. He worked from a description and a sketch. Find the little extra horn growing from its shoulders, just above the elaborate armour.',
  'Look at the folds of the skin, the rivet-like dots and the overlapping plates. Which details make the animal most convincing? The Cleveland Museum of Art tells the story of the sketch that reached Nuremberg.',
  'A woodcut of a rhinoceros with elaborate armour-like skin and a little horn on its shoulder.',
  'Germany print imagination animal Renaissance',
);
work(
  'unicorn',
  'The Captive Unicorn',
  'Southern Netherlands',
  'Tapestry',
  'A chain ties the unicorn to a pomegranate tree. Look for the little red drops on its white coat. One way to read them is as juice from the fruit above.',
  'The loose chain and low fence make the animal’s captivity rather puzzling. The Met discusses readings ranging from marriage to resurrection. Find a flower you recognise in this garden of an imaginary animal.',
  'A white unicorn rests inside a round fence against a dark field of flowers.',
  'medieval Flemish textile weaving flowers garden',
);
const threads = [];
function link(a, b, clue, bridge, kind = 'Visual echo') {
  threads.push({ a, b, clue, bridge, kind });
}
link(
  'wave',
  'field',
  'Can a field move like water?',
  'Trace the breaking crest, then the pale cloud above the cypresses. One curve comes from a carved block, the other from a ridge of paint. Both make the eye travel in a curl.',
);
link(
  'wave',
  'sea',
  'Two waves, two ways to stop time',
  'Hokusai draws a crest that seems a second away from breaking. Le Gray joins two exposures into a believable instant. Which looks more like a single moment to you?',
  'Technique',
);
link(
  'wave',
  'dish',
  'Look for the claws in the foam',
  'Follow the tips of the spray and then the dragon’s claws. Try drawing both with one brush. The blue curves turn a patch of empty space into something that seems alive.',
);
link(
  'wave',
  'fuji',
  'A mountain changes its mind about scale',
  'These two prints belong to Hokusai’s Thirty-six Views of Mount Fuji. Find the summit in each, then cover it. Which image can still tell its story?',
  'Same series',
);
link(
  'wave',
  'whalers',
  'How long before you find the boats?',
  'Hokusai hides the boats among precise lines. Turner lets their outlines dissolve into spray. Both make you search for the people at sea.',
);
link(
  'rain',
  'stage',
  'The diagonal that puts you in the crowd',
  'The bridge and the edge of the stage both slice into the scene at an angle. Follow those lines to imagine where your own feet would land.',
);
link(
  'rain',
  'sea',
  'One year, two inventions for water',
  'In 1857 Hiroshige pictured a downpour as a pattern of lines. In France, Le Gray combined negatives to hold sea and sky together. Which kind of water feels faster?',
  'Same year',
);
link(
  'rain',
  'garden',
  'Designing for a downpour',
  'Rain is the whole subject of one work and almost invisible in the other. The model’s roof spouts are evidence of a storm that hasn’t happened.',
);
link(
  'rain',
  'falls',
  'How many lines make water?',
  'Follow the fine diagonals across the bridge and the long white ribbons of the falls. The same printing process can suggest a thousand drops or a single torrent.',
  'Technique',
);
link(
  'fuji',
  'tree',
  'How to make a giant fit on paper',
  'One summit sits comfortably below the edge. The cypresses seem to push against it. Notice how the width of the sky changes your sense of height.',
);
link(
  'fuji',
  'andes',
  'What does a mountain need around it?',
  'Hokusai leaves almost everything out. Church gives you enough detail to spend an hour in the foreground. In each, how long does it take to reach the peak?',
);
link(
  'fuji',
  'irises',
  'Try taking the red away',
  'The red in one title still leaps out. In the bouquet, traces of the original red are missing. Picture the mountain without its red, then restore a little to the flowers.',
  'Colour',
);
link(
  'falls',
  'carpet',
  'Two viewpoints in a single picture',
  'The pool opens towards us while the waterfall drops in front of us. The carpet turns the canals into a plan but shows trees from the side. Try standing where either view makes literal sense.',
);
link(
  'falls',
  'andes',
  'Tiny witnesses in a vast landscape',
  'Find the visitors on the ledge and the tiny figures near the cross. A human body can act like a measuring stick, even when it’s barely visible.',
);
link(
  'falls',
  'dish',
  'Where does a circle begin to spill?',
  'The upper pool curls back into itself before spilling over its rim. The dragons turn endlessly inside theirs. Which circle seems to spin faster?',
);
link(
  'field',
  'tree',
  'The same trees get a close-up',
  'Van Gogh painted both works in Saint-Rémy in 1889. The trees that anchor one end of the field become the entire subject when he turns the canvas upright.',
  'Same artist',
);
link(
  'field',
  'stage',
  'Follow the marks that set a scene moving',
  'The edge of a skirt flares like the bent heads of wheat. Trace the direction of the marks with your finger. When does a group of bodies become a pattern?',
);
link(
  'field',
  'carpet',
  'Who put the trees in order?',
  'The field has a restless, uneven skyline. Along the carpet’s waterways the trees become a repeating measure. Try borrowing the rhythm of one for the other.',
);
link(
  'irises',
  'unicorn',
  'Flowers that tell you what happened',
  'A few red drops invite you to look up at the tree. The missing red in the irises sends you back to the artist’s description. Tiny changes of colour tell two quite different stories.',
  'Colour',
);
link(
  'irises',
  'room',
  'Watch the white objects take on colour',
  'Look at the vase, then the linen around the woman’s head. Count the colours you can find in two things you might casually call white.',
);
link(
  'irises',
  'tree',
  'One painter, two kinds of growth',
  'Van Gogh worked on these paintings during his stay in Saint-Rémy. Trace the flame-like outlines of the trees and then the curling leaves. Which would be easier to draw with a single stroke?',
  'Same artist',
);
link(
  'tree',
  'carpet',
  'One tree becomes a pattern',
  'A cypress can dominate a canvas or become a small repeated unit along a woven canal. Picture the painting tiled across a floor.',
);
link(
  'sea',
  'beach',
  'A seaside scene assembled elsewhere',
  'The photographer combined separate exposures. The painter probably put a studio sitter against a shore remembered through studies. Both give us a convincing afternoon by the sea.',
  'Technique',
);
link(
  'sea',
  'whalers',
  'What survives a wall of spray?',
  'The photograph gives the foam a sharp silhouette. In the painting, the spray eats away at the edges of almost everything. Which sea can you feel?',
);
link(
  'stage',
  'room',
  'A private gesture caught in public',
  'A hand scratching a back and a hand on a window both suggest an unguarded moment. What changes when you know that the scene was composed?',
);
link(
  'stage',
  'beach',
  'How much work goes into looking casual?',
  'A carefully rehearsed scratch, a sitter seemingly caught at the beach. Look at the hands first. What makes either pose feel unplanned?',
);
link(
  'andes',
  'room',
  'A view through a window, real or imagined',
  'Church displayed his landscape in a frame like a window. Vermeer gives you a window and withholds the view. Where does each picture ask you to stand?',
);
link(
  'andes',
  'garden',
  'An entire world you can take home',
  'A vast landscape made from many studies and a miniature garden made for a tomb compress places into portable form. Which detail makes each place feel inhabited?',
);
link(
  'room',
  'beach',
  'Whose gaze meets yours?',
  'The beach sitter turns towards us. The woman by the window remains absorbed in her own morning. In which scene do you feel more like an intruder?',
);
link(
  'beach',
  'whalers',
  'Whose sea are you looking at?',
  'One painting keeps the water behind a seated figure. The other sends it across the entire scene. Look for the point where a pleasant backdrop becomes a threat.',
);
link(
  'whalers',
  'rhino',
  'How much of an animal do you need to see?',
  'Turner gives us too little information, Dürer gives us almost too much. Decide which marks make you believe in an animal you can hardly see or the artist never saw.',
);
link(
  'dish',
  'rhino',
  'The line between scales and armour',
  'Find a row of scales on the dragons and the plates on the rhinoceros. The imaginary animals and the real one start sharing a wardrobe.',
);
link(
  'dish',
  'unicorn',
  'How do you contain a mythical creature?',
  'A circular fence around a unicorn echoes the rim surrounding two dragons. Look at the space the creatures have left before they reach an edge.',
);
link(
  'carpet',
  'garden',
  'A garden seen from above',
  'Look straight down at the model in your imagination. The trees and water begin to look like a floor plan. Now imagine making the trees on the carpet stand up.',
);
link(
  'garden',
  'unicorn',
  'A wall around a little paradise',
  'A low fence and a courtyard wall each enclose a garden. Decide whether the boundary feels like shelter or confinement.',
);
link(
  'rhino',
  'unicorn',
  'Which animal is the invention?',
  'One fabulous animal stands among carefully observed plants. The other is a real animal dressed in invented armour. Look at their horns before you decide which to trust.',
);
link(
  'rhino',
  'stage',
  'What a drawing can stand in for',
  'Dürer used a second-hand sketch to imagine a creature. Degas made studies of individual bodies to construct a whole scene. What does a drawing let you carry away?',
  'Technique',
);
link(
  'unicorn',
  'carpet',
  'When the ground starts flowering',
  'Let the creature recede until all you see is a field of plants. Both textiles fill the space between larger shapes with a garden of small discoveries.',
);

// Second edition. Preserve the first edition's work IDs and thread indices for saved journals.
work(
  'ciur',
  'Jūros sonata. Finale',
  'M. K. Čiurlionis',
  'Tempera',
  'Find the tiny dark sails. Now look up into the foam for three letters. Čiurlionis tucked his initials into the very wave that threatens to swallow the boats.',
  'This is the final painting of the Lithuanian artist’s Sonata of the Sea. Try drawing the horizon with your finger. At what point does the water become indistinguishable from the sky?',
  'A towering golden wave looms over tiny triangular sails beneath a dark sky.',
  'Lithuania Baltic symbolist sea MKC Kaunas Lietuva',
);
work(
  'mondrian',
  'Red, Yellow and Blue',
  'Piet Mondrian',
  'Oil painting',
  'Find the yellow. Mondrian gives red a whole corner and makes you hunt for a sliver of yellow. How little colour does it take to balance the red?',
  'Look at the thickness of the black lines. Some divide fields of white, others close off small blocks of colour. Hide the blue at the bottom and see where your attention goes.',
  'A black grid encloses white planes with red above, blue below and a narrow strip of yellow on the right.',
  'Dutch De Stijl modern abstraction colour grid',
);
work(
  'klint',
  'Adulthood',
  'Hilma af Klint',
  'Tempera',
  'Take the two yellow forms in the middle. A flower, an hourglass, a pair of lungs? The original is over three metres tall. Imagine standing inside that shape.',
  'The Ten Largest follows a human life from childhood to old age. Af Klint used spirals, letters and botanical forms throughout the series. What would you draw to stand for your age today?',
  'A pair of large yellow forms floats among letters, circles and flowers on a lilac ground.',
  'Swedish abstraction Ten Largest spiritual modern',
);
work(
  'symbol',
  'A face in symbols',
  'DwAseye',
  'Painting',
  'Start at the eye on the left. It floats free of the face. Follow the stripes on the right until the image shifts from a portrait to a pattern.',
  'The artist describes the painting as incorporating local Voltarian symbols. Look for a palm tree above the ear. Which marks would you be tempted to read as writing?',
  'A monochrome face framed by a floating eye, a palm tree and curved striped forms.',
  'Volta contemporary black white symbols portrait',
);
work(
  'shelter',
  'A mountain for a roof',
  'Malwa, central India',
  'Manuscript painting',
  'In the panel on the right, Krishna lifts a mountain to shelter a village from a storm. Spot the people and cattle gathered beneath its red and gold edge.',
  'This page from a Bhagavata Purana tells several parts of a story at once. Indra appears at the upper left beside his white elephant. Follow the rain on the right until the lines reach the shelter.',
  'A painted page with figures, cattle, a white elephant and a red mountain raised above a crowd.',
  'India Madhya Pradesh Krishna Indra Govardhan storm rain',
);
work(
  'parks',
  'Ella Watson',
  'Gordon Parks',
  'Photography',
  'The flag is the first thing you might recognise. Now look down at the mop head and the edges of the desks. What do they tell you about the work done in this room?',
  'Parks photographed Watson in Washington, D.C., in August 1942. In this wide view, office furniture competes for space with the sitter. Try framing the picture more tightly and decide what the room adds.',
  'Ella Watson stands among desks and cleaning equipment beneath a large American flag.',
  'United States Washington DC documentary worker black and white portrait',
);
work(
  'one',
  'The One Walking',
  'Fons Heijnsbroek',
  'Watercolour',
  'The artist had a woman walking through Amsterdam in mind. Before trying to find her, pick out the mark that seems to be carrying her weight.',
  'Heijnsbroek made this work in spring 2012. Follow the quick red loops down the page. Where would the next footfall land if the paper continued?',
  'Pink and red loops rise above touches of yellow and green on white paper.',
  'Netherlands Dutch gouache Amsterdam abstraction contemporary gesture',
);
work(
  'offering',
  'La ofrenda',
  'Saturnino Herrán',
  'Oil painting',
  'A boat is so full of orange flowers that there’s scarcely room for its passengers. Notice the baby on the right and the long arm reaching across the top.',
  'The title translates as The Offering. Read the painting from the figure at the left, through the standing figure, to the child on the right. How many stages of life share this boat?',
  'A boat crowded with people and bright orange flowers crosses dark water.',
  'Mexico Mexican Latin America offering flowers boat',
);
work(
  'tower',
  'Red Eiffel Tower',
  'Robert Delaunay',
  'Oil painting',
  'Cover the top of the tower. Are you looking up from the street or down from a window? Uncover it and see if you can keep the same viewpoint.',
  'Look at the feet of the iron tower and the buildings pressed against the edges. Trace one red beam through the blue and white patches. It can take a little while to find where it continues.',
  'A bright red tower tilts and breaks into fragments between grey buildings and patches of blue.',
  'Paris France Orphism cubism modernism architecture',
);
work(
  'cloud',
  'Cloudy Mountains',
  'Mi Youren',
  'Ink on silk',
  'Open the scroll and zoom in. Move from right to left, a little at a time. Whole mountains emerge from clusters of wet ink dots, then slip back into the mist.',
  'In 1130, Mi Youren gave this painting to a host who had sheltered him after he fled south. The image section alone is nearly two metres wide. Try seeing just a handspan of it at once.',
  'A long horizontal silk scroll with rounded, mist-covered mountains and calligraphy.',
  'China Southern Song Chinese handscroll landscape fog',
);
work(
  'tunic',
  'The Inca key',
  'Inca weavers, Peru',
  'Textiles',
  'Pick one stepped shape and follow its diagonal across the cloth. The pattern can look like a row of keys or a line of interlocking stairs.',
  'The weavers used cotton and camelid fibre. Within the Inca Empire, finely woven garments could serve as prized gifts. Imagine the pattern folding around a body rather than lying flat.',
  'A tightly patterned tapestry tunic with rows of stepped motifs above broad horizontal bands.',
  'South America Andes Peru woven Inca textile',
);
work(
  'carnival',
  'Carnival in the Snow',
  'Paul Klee',
  'Watercolour',
  'There are two jugglers here who share a face and a torso. Try counting the bodies by their feet, then by their heads.',
  'Look for the acrobats in the overlapping shapes. Once a figure becomes clear, try turning it back into an arrangement of circles and triangles. Which way of seeing it lasts longer?',
  'Pale figures and bright circles overlap in a patchwork of blue, mauve, yellow and red.',
  'Germany geometric abstraction performance circus',
);
work(
  'light',
  'Drawing with light',
  'Santhosh annakili',
  'Photography',
  'Read the orange trails as brushstrokes. Now imagine the camera collecting light over time. Which marks could have come from a single moving point?',
  'Follow the paired red lines on the left. The photograph holds the path of a light source in one frame. How would you move a torch to make a line like that?',
  'Bright red and orange streaks stretch across a dark night scene.',
  'contemporary light painting long exposure night',
);
work(
  'prow',
  'Fishing Canoe Prow',
  'Māori carver',
  'Wood carving',
  'Imagine the face just above the water. Narrow pieces of shell in the eyes catch the light. Watch how the lines turn around the nose and open out across the cheeks.',
  'The Cleveland Museum of Art relates these carved patterns to Māori facial tattooing. The pointed opening below the face once fitted over the bow of a fishing canoe.',
  'A dark carved face with inlaid eyes sits above a V-shaped opening.',
  'Aotearoa New Zealand Polynesia Oceania Maori sculpture sea',
);
work(
  'earth',
  'Earthrise',
  'William Anders',
  'Photography',
  'Where would you draw the horizon if you could turn this photograph sideways? Look how little room the Earth takes up above the grey lunar surface.',
  'Anders took this photograph from Apollo 8 on 24 December 1968. Cover the strip of Moon at the bottom. How does your sense of the photographer’s position change?',
  'A small blue and white Earth rises over a grey lunar landscape against black space.',
  'NASA space lunar orbit Apollo 8 moon United States',
);
work(
  'apples',
  'The Basket of Apples',
  'Paul Cézanne',
  'Oil painting',
  'Find the table edge to the left of the cloth. Now follow it across to the right. The two sections don’t quite meet. Where do you think the apples will roll?',
  'Try holding a straight edge against the bottle and then the plate of biscuits. Each part of the scene seems to have its own idea of which way is up.',
  'Apples tumble from a tilted basket beside a dark bottle, a white cloth and a stack of biscuits.',
  'France still life fruit perspective post-impressionism',
);
work(
  'mask',
  'A Mano mask',
  'Mano-style carver',
  'Mixed media',
  'The eyes are almost perfectly round. At the chin there’s a tiny hanging bell. Which parts of this object would change most if the wearer turned their head?',
  'The museum identifies this as a Mano-style mask from Liberia. Wood, cloth, metal, seeds and glass beads meet in one object. The maker’s name and the particular occasion of its use remain open questions here.',
  'A dark wooden mask with round pale eyes and a bell hanging below the mouth.',
  'Liberia West Africa wood sculpture performance',
);
work(
  'white',
  'White on White',
  'Kazimir Malevich',
  'Oil painting',
  'Let your eyes adjust. A tilted square begins to separate from the canvas. Follow one corner until you can see the temperature change between the two whites.',
  'The edges are irregular enough to reward a close look. Which area comes forward when you look at the centre? Now concentrate on the strip along the top.',
  'A slightly tilted pale square sits within a warmer off-white field.',
  'Suprematism abstract minimalism avant-garde Russia',
);
work(
  'demuth',
  'The Figure 5 in Gold',
  'Charles Demuth',
  'Mixed media',
  'How quickly is this number moving? Demuth painted a portrait of his friend William Carlos Williams using a passing fire engine and a repeated golden five.',
  'The poet’s account of seeing a fire engine inspired the picture. Look among the lights and angular planes for the letters BILL. How much of a person can you suggest with a word and a number?',
  'Three gold fives recede across red planes, dark diagonals and bright circles.',
  'America USA precisionism city typography modernism',
);
work(
  'torus',
  'Building a World',
  'Donald Davis',
  'Concept art',
  'Start with the tiny orange craft above the construction site. Now follow the floor as it bends away and up. Where would the horizon be if you stood inside the ring?',
  'Davis imagined a ring-shaped space settlement under construction for NASA. Cover the black sky with your hand. How long does the image still read as a landscape?',
  'A space construction site sweeps into the distance along the curved rim of a huge ring.',
  'NASA Stanford torus space architecture illustration',
);
work(
  'posada',
  'The Skeleton of the Buses',
  'José Guadalupe Posada',
  'Relief print',
  'At the end of the tram line, a skeleton gestures towards a crowd of skulls. Posada turned the dangers of Mexico City’s electric transport into a very dark joke.',
  'Follow the gesture from the left edge towards the packed streetcar. This sheet paired a bold print with columns of type. What could someone passing it in the street take in at a glance?',
  'A skeleton beckons a crowded tram towards a cemetery above columns of printed verse.',
  'Mexico Latin America print satire calavera',
);
work(
  'tanner',
  'Sunlight, Tangier',
  'Henry Ossawa Tanner',
  'Painting',
  'Hold your gaze on the blue side of the street until you find its doors. Then shift to the bright wall on the left. How much of the building is described by shadow?',
  'Try looking only for the edges of the light. Tanner lets a sharp diagonal cut across the pale façades. If you removed the figures, could you still judge the buildings’ height?',
  'Small figures move past white buildings cut by blue shadows in a sunlit street.',
  'Morocco Tangier North Africa architecture blue sunlight',
);
work(
  'seurat',
  'La Grande Jatte',
  'Georges Seurat',
  'Oil painting',
  'Find the little monkey on a lead. Now enlarge a patch of grass until the lawn breaks into dots and dashes. Where does the green actually happen?',
  'The Art Institute describes how Seurat added the monkey as the composition evolved. Look at how the painted border changes colour as it passes from the trees to the water.',
  'A crowd in long dresses and hats gathers in the shade along the Seine.',
  'Paris France pointillism neo-impressionism Sunday',
);
work(
  'dhiraj',
  'Geometric Abstraction',
  'Dhiraj Hadole',
  'Digital image',
  'Follow the tiny dots in one of the triangles. From a distance the surface looks folded. Up close, rows of light points do much of the work.',
  'The artist calls this work Untitled-10. Cover one side of the design. Are you still looking at a sequence of folds, or has it flattened into a pattern?',
  'Fine dotted lines and diagonal blocks of indigo intersect on a wide blue field.',
  'contemporary blue digital geometry',
);
work(
  'teapots',
  'Three Teapots',
  'Morn',
  '3D rendering',
  'Which teapot would you pick up first? Their shapes are almost identical, yet a few changes in the way they reflect the room make them look quite different in weight.',
  'The artist rendered versions of the Utah teapot using a 1997 release of Blue Moon Rendering Tools. Compare the patches of light on the lids. Which one tells you most about the room outside the picture?',
  'Green, white and grey computer-rendered teapots sit on a wooden surface.',
  'CGI computer graphics still life Utah digital contemporary',
);
work(
  'fract',
  'Fractal City',
  'Randomness',
  'Digital art',
  'Look for a dark shape with a round body and a little bulb at one end. Can you find a smaller relative of it tucked into the blue?',
  'The artist made this image in Fractal Explorer. Try following the boundary of a single dark island. At what scale do the shapes begin to look like a coastline?',
  'Dark islands repeat at different scales in a branching field of blue, violet and orange.',
  'digital generative algorithm fractal contemporary',
);

// Links are undirected. New entries are appended so old notes stay attached to the original pair.
link(
  'wave',
  'ciur',
  'Another sea, another impossible wave',
  'Hokusai lets you see through the curl of his wave. Čiurlionis fills almost the whole sky with water. Find the boats first and compare how much room each artist gives them to escape.',
);
link(
  'room',
  'parks',
  'What does the room say about her work?',
  'Follow Vermeer’s pitcher down to the basin, then the handle of Watson’s mop to the floor. Each picture gives us the implements of a daily task. Only one woman looks back at us.',
  'Portraiture',
);
link(
  'room',
  'mondrian',
  'Turn the window into a painting',
  'Follow the lead lines of the window and the edges of the hanging map. Which of those lines would you keep if you had just three colours and a black grid?',
);
link(
  'field',
  'offering',
  'What can a mass of orange carry?',
  'Compare the wheat against the blue hills with the flowers against the water. The warm colour spills towards the bottom edge, right into the viewer’s space.',
  'Colour',
);
link(
  'rain',
  'shelter',
  'A storm with a most unusual umbrella',
  'On the bridge, every traveller has to improvise. In the painted story, one shelter covers a whole community. Watch where the rain stops in each image.',
  'Storytelling',
);
link(
  'fuji',
  'shelter',
  'What if you could lift a mountain?',
  'Hokusai’s peak fills the frame with a nearly unbroken slope. In the Indian painting the mountain rises clear off the ground. Compare the spaces underneath those two silhouettes.',
);
link(
  'falls',
  'cloud',
  'Where does the water end?',
  'In the print, white channels separate water from rock. In the scroll, the damp ink lets the two bleed together. Try tracing the boundary between river and air.',
  'Technique',
);
link(
  'irises',
  'klint',
  'When does a flower become a sign?',
  'Imagine flattening the bouquet and separating its petals. Af Klint’s floating shapes might be parts of a flower or letters in a language you haven’t learned yet.',
);
link(
  'tree',
  'one',
  'A body drawn in a single sweep',
  'Begin at the base of the trees, then at the foot of the figure. Try following each outline with your whole arm. Which movement needs your wrist to turn first?',
  'Gesture',
);
link(
  'sea',
  'earth',
  'What happens if you tilt the horizon?',
  'A level seam holds the sky and sea together at Sète. In lunar orbit there is no obvious up. Imagine turning each image a quarter turn. Which feels stranger?',
);
link(
  'stage',
  'carnival',
  'Count the performers twice',
  'Degas lets us spot individual gestures in a tangle of white skirts. Klee gives two performers a shared body. Start at the feet and work upwards.',
);
link(
  'andes',
  'cloud',
  'Build a mountain out of mist',
  'Church invites you to hunt for individual leaves. Mi Youren lets a few wet dots suggest a mountain. Step back until they are both the size of a postcard.',
  'Technique',
);
link(
  'beach',
  'seurat',
  'Who gets the whole afternoon?',
  'Renoir gives one sitter almost all the space. Seurat distributes attention among a crowd. Find someone by the river who could walk into the beach portrait.',
  'Composition',
);
link(
  'whalers',
  'ciur',
  'How small can a boat become?',
  'Turner almost loses a ship in spray. Čiurlionis reduces boats to a few dark triangles. Try covering every sail and notice what happens to the size of the sea.',
);
link(
  'dish',
  'teapots',
  'How do you paint a reflection?',
  'Compare the sheen of the glaze with the small highlights on the virtual lids. Which reflections tell you about the shape of the vessel, and which describe the light around it?',
  'Materials',
);
link(
  'carpet',
  'tunic',
  'Read the pattern with your feet',
  'A carpet lays a garden across a floor. A tunic wraps a repeat around a body. Pick a single motif and imagine how it would move in use.',
  'Textiles',
);
link(
  'garden',
  'torus',
  'A model for a life elsewhere',
  'One designer put trees and a pool into a tomb. Another imagined a place to live beyond Earth. Look for the ordinary details each designer felt a home would need.',
  'Imagined worlds',
);
link(
  'rhino',
  'prow',
  'Which lines describe skin?',
  'Dürer invented plates and studs. The Māori carver cut patterns associated with facial tattooing. Compare the marks while keeping their very different purposes in view.',
  'Surface',
);
link(
  'unicorn',
  'symbol',
  'An image with a second reading',
  'A pomegranate and a palm tree each sit above a face. Which details can you describe from sight alone, and where would you want the maker’s help?',
  'Symbols',
);
link(
  'wave',
  'prow',
  'Put yourself on the bow',
  'The wave gives you the whole boat from a distance. The carving puts you at its very front. Imagine the view from the eyes inlaid with shell.',
);
link(
  'room',
  'white',
  'How many whites are in the light?',
  'Choose the brightest patch of linen next to the window. Does it still look white next to the two pale planes of the square?',
  'Colour',
);
link(
  'sea',
  'light',
  'How long does one instant last?',
  'Le Gray joined separate exposures. The streaks in the night scene let the camera gather movement in a single exposure. Neither image gives us the blink of an eye.',
  'Photography',
);
link(
  'tree',
  'tower',
  'Try fitting the sky around a giant',
  'Trace the narrowing tips of the cypresses and the red iron tower. Then look at how the shapes of sky between them seem to push back.',
);
link(
  'rain',
  'posada',
  'What could you read in passing?',
  'Look for the text in the Japanese print and in the Mexican broadside. Each has to compete with a crowd in motion. Where do you look first?',
  'Print culture',
);
link(
  'apples',
  'irises',
  'A table about to tip',
  'Find the seam between tabletop and wall. Follow it behind the vase, then behind the basket. Which objects are helping you believe the table is flat?',
);
link(
  'ciur',
  'demuth',
  'A signature hiding in plain sight',
  'Look for the initials in the foam, then for BILL among the lights. Both artists let lettering slip into the picture without putting it on a label.',
  'Hidden words',
);
link(
  'ciur',
  'earth',
  'A horizon you can lose',
  'Cover the dark strip at the bottom of each image. Does the pale world above it suddenly feel larger or closer?',
);
link(
  'mondrian',
  'tunic',
  'Is the pattern allowed to repeat?',
  'The woven key returns at regular intervals. In the grid, a short black line can abruptly change the rhythm. Try predicting the next rectangle in each.',
);
link(
  'mondrian',
  'white',
  'Can white hold the whole picture?',
  'Take away the coloured rectangles, then the black lines. Malevich keeps the edges of a square visible with two whites alone.',
  'Abstraction',
);
link(
  'mondrian',
  'dhiraj',
  'What if a diagonal got in?',
  'Imagine tugging one corner of the black grid until a rectangle became a diamond. The blue image offers a whole surface of such tilts.',
  'Geometry',
);
link(
  'mondrian',
  'tanner',
  'Find a street inside a grid',
  'Trace the rectangles of doors and roofs in Tangier. Reduce the sunlit street to three planes of white and one of blue. How much of the town is left?',
);
link(
  'klint',
  'carnival',
  'Is that circle a head?',
  'Cover the bodies below the round shapes. Then uncover them. At what point does your eye insist that a circle belongs to a person?',
);
link(
  'klint',
  'fract',
  'A shape with smaller lives inside it',
  'Start at the largest rounded form and move towards its edges. One work fills its shapes with signs. The other repeats variations of the shape itself.',
);
link(
  'klint',
  'offering',
  'How do you picture a lifetime?',
  'Herrán seats several generations in one boat. Af Klint divided the stages of life across a series. Which part of a life would you give the most space?',
  'Storytelling',
);
link(
  'symbol',
  'mask',
  'When does an eye look back?',
  'A pale ring against dark wood and a white eye floating beside a face each catch your gaze. Cover one eye at a time and watch the expression shift.',
);
link(
  'symbol',
  'demuth',
  'Can you make a portrait out of signs?',
  'One artist fits symbols around a face. The other lets letters and numbers stand in for a person. Pick the one mark that feels indispensable.',
  'Portraiture',
);
link(
  'symbol',
  'dhiraj',
  'A line turns into a fold',
  'Compare the stripes at the edge of the portrait with the dotted lines in the blue triangles. Follow the point where a flat field seems to bend.',
);
link(
  'shelter',
  'cloud',
  'A mountain that offers shelter',
  'One landscape was a gift to someone who offered shelter. In the other, shelter is the event being painted. Think of how you would draw the feeling of being safe.',
  'Context',
);
link(
  'shelter',
  'posada',
  'Several moments on a single page',
  'In one image a sequence unfolds in painted compartments. In the other the tram carries you from one side of the page to the other. Where does the story begin?',
  'Storytelling',
);
link(
  'parks',
  'demuth',
  'Two American portraits, one missing face',
  'An American flag hangs over a workplace. A gold number races through a city. In one portrait an object frames the sitter. In the other it takes the sitter’s place.',
  'Portraiture',
);
link(
  'parks',
  'seurat',
  'Who is working while others rest?',
  'Compare the pause in the office with the leisure of the riverbank. What clues tell you who can carry on sitting still and who will soon have to move?',
  'Social history',
);
link(
  'parks',
  'mask',
  'Eyes against a dark ground',
  'Rather than guessing at the person behind a face, look at the frame around it. Compare the white stripes in the office and the bright circles set into the wood.',
);
link(
  'one',
  'light',
  'Draw someone without lifting your hand',
  'Imagine a moving light tracing the watercolour in the air. Which parts would require a sudden pause, and which would need a quick flick?',
  'Gesture',
);
link(
  'one',
  'carnival',
  'How few marks make a dancer?',
  'Look for a shoulder in the tangle of pink, then a knee among the triangles. Compare the tiny clues you used to invent a moving body.',
);
link(
  'one',
  'seurat',
  'One walker, a whole promenade',
  'Choose a figure strolling by the Seine. Imagine recording only the trace of that person’s movement across the afternoon. What colour would you give it?',
);
link(
  'offering',
  'posada',
  'All aboard for the last stop',
  'Flowers fill a boat and skulls fill a tram. Two Mexican artists pack a journey into a crowded frame. What does each leave outside the picture?',
  'Mexico',
);
link(
  'offering',
  'apples',
  'The cargo might spill',
  'The fruit and flowers both press against a lower edge. Find the hand, basket or fold that seems to keep everything from falling out.',
);
link(
  'tower',
  'apples',
  'One scene, several viewpoints',
  'The table edge jumps behind the cloth. Iron beams shift behind fragments of sky. Try drawing the missing section of each line.',
  'Perspective',
);
link(
  'tower',
  'torus',
  'Looking up, then losing your footing',
  'The red iron structure pulls the eye towards the sky. The ring turns the ground itself skywards. Try to place your feet in each scene.',
  'Architecture',
);
link(
  'tower',
  'demuth',
  'A city drawn at full speed',
  'Watch the red beams break into diagonals, then follow the fire engine’s path. A fixed monument can seem to move as quickly as a vehicle.',
  'Modernism',
);
link(
  'cloud',
  'seurat',
  'Two landscapes made of dots',
  'Mi Youren allowed wet marks to spread through silk. Seurat kept coloured touches distinct on canvas. How far back must you move before either surface becomes a place?',
  'Technique',
);
link(
  'tunic',
  'dhiraj',
  'A staircase made of triangles',
  'Follow the steps of a woven key, then the parallel dots of a digital triangle. Where does the pattern change direction?',
  'Geometry',
);
link(
  'tunic',
  'mask',
  'Where would the body go?',
  'Both objects sit still in a museum photograph. Imagine the shoulders supporting one, the head moving beneath the other. Which features would begin to move?',
  'Materials',
);
link(
  'carnival',
  'posada',
  'A crowd assembled from repetitions',
  'Count the pale faces. Klee lets circular forms overlap. Posada packs skulls together until the crowd seems to pour out of the tram.',
);
link(
  'light',
  'demuth',
  'Headlights without the car',
  'A gold numeral and a red trail carry the idea of speed. Compare what the camera holds onto with what the painter chooses to repeat.',
  'Movement',
);
link(
  'light',
  'white',
  'How little contrast can you see?',
  'Look first at the bright streaks on black. Then give your eyes a moment with the tilted white square. Which edge takes longer to emerge?',
  'Light',
);
link(
  'prow',
  'mask',
  'How would these faces move?',
  'A carved face travels at the front of a canoe. A mask changes with a wearer’s movements. Compare the glints of shell and the small objects suspended below the chin.',
  'Materials',
);
link(
  'prow',
  'symbol',
  'A curve around a cheek',
  'The carving carries a line over the curve of a cheek. The painting builds a cheek out of flat shapes. Find where the line turns into a face.',
);
link(
  'earth',
  'torus',
  'One world seen, another imagined',
  'NASA’s photograph looks back at an inhabited planet. Its concept painting looks towards a habitat still to be built. Where does each artist put the ground?',
  'Space',
);
link(
  'earth',
  'white',
  'Suspended in an empty field',
  'Try moving the small blue planet to the centre. Then straighten the tilted square. What is lost when either shape sits exactly where you expect it?',
  'Composition',
);
link(
  'apples',
  'teapots',
  'Would this still life stand up?',
  'Check where each object touches the tabletop. Cézanne tips the surface towards you. The renderer uses shadows to hold the vessels in place.',
  'Still life',
);
link(
  'tanner',
  'white',
  'Can you make white out of blue?',
  'Compare the pale square with the walls in the shade. If you cut out a piece of each picture, would you give the two colours the same name?',
  'Colour',
);
link(
  'tanner',
  'light',
  'A street described by its light',
  'One artist gives you a place through blocks of shadow. The other leaves little besides the light in motion. What architecture can you reconstruct?',
  'Light',
);
link(
  'tanner',
  'teapots',
  'What’s just outside the frame?',
  'The diagonal shadow on the wall suggests a building out of view. Highlights on the teapots suggest a room we cannot see. Try drawing either space.',
  'Light',
);
link(
  'fract',
  'dhiraj',
  'How does a computer grow a pattern?',
  'Look for a repeating rule. The blue planes suggest straight rows, while the swirling image returns to the same shapes at different scales.',
  'Digital art',
);
link(
  'fract',
  'teapots',
  'A believable surface for an impossible world',
  'Imagine dipping the green teapot into the fractal as if it were glaze. Which lines would bend around the belly, and which would stay fixed as reflections?',
  'Digital art',
);
link(
  'fract',
  'torus',
  'What scale is this city?',
  'At first both images might be maps. Look for a familiar object to measure the distance. What happens when you cannot find one?',
  'Scale',
);

// London portraits and a guest work from Philadelphia.
work(
  'eth',
  'Ethel Walker',
  'Dame Ethel Walker',
  'Oil painting',
  'Start at the knot of the tie. Follow the black stroke down, then back up the other side of that lemon jacket. Which marks make you feel she’s about to speak?',
  'Walker painted herself in a chair. Look at how little paint it takes to suggest the carved wood behind her shoulder. Try finding a patch on the jacket where the brush has changed direction mid-stroke.',
  'A painter in a yellow jacket, white shirt and dark tie turns towards us from a carved chair.',
  'Self-portrait Scotland Scottish painter yellow brushwork portrait NPG London National Portrait Gallery',
);
work(
  'sara',
  'Aina (Sarah Forbes Bonetta)',
  'Camille Silvy',
  'Photography',
  'Let your eye travel past the top of the photograph. Who put that number there? The page gives you two ways to meet Aina, through her gaze and through the studio’s handwriting.',
  'Silvy photographed Aina on 15 September 1862, soon after her marriage to James Davies. The studio kept a daybook of sittings. Compare the careful arrangement of her hands with the quick strokes of the pen above her head.',
  'Aina rests one arm on a ledge and looks into the camera. The photograph sits below the number 11701 and a handwritten entry.',
  'Yoruba Nigeria London studio album daybook photograph Davies portrait NPG London National Portrait Gallery',
);
work(
  'queen',
  'Elizabeth I',
  'Marcus Gheeraerts the Younger',
  'Oil painting',
  'Look down at her shoes. The Queen is standing on Oxfordshire. Now look from the sunshine on one side of her head to the storm on the other. Who seems to be in charge of the weather?',
  'The Ditchley portrait is over two metres tall. Sir Henry Lee probably commissioned it for a royal visit to his Oxfordshire home in 1592. The little fan is easy to miss among the pearls. It gives her something to do with one hand while the country lies at her feet.',
  'Elizabeth I in a vast jewelled white gown stands on a map beneath a sky divided between sunlight and lightning.',
  'The Ditchley portrait Tudor Elizabethan map England dress portrait NPG London National Portrait Gallery',
);
work(
  'virginia',
  'Virginia Woolf',
  'George Charles Beresford',
  'Photography',
  'Trace the triangle of light between her chin and her neck. Now follow the shadow that runs from her hair to her ear. At what point does the white blouse vanish into the background?',
  'Virginia Stephen was twenty when she sat for Beresford in his Knightsbridge studio. Try looking at this photograph without supplying the novels she would write as Virginia Woolf. What can the profile alone tell you?',
  'A young Virginia Woolf in left profile, with her dark hair gathered at the back of her head and her light blouse fading into grey.',
  'Bloomsbury writer author novelist literature Stephen London portrait portrait NPG London National Portrait Gallery',
);
work(
  'jane',
  'Jane Austen',
  'Cassandra Austen',
  'Pencil and watercolour',
  'Jane’s eyes are already looking elsewhere. The arms folded below them are barely there. Follow a line until it disappears and notice how easily you finish the drawing yourself.',
  'Cassandra sketched her younger sister on a sheet just over eleven centimetres tall. Cover the eyes for a moment. Do the few marks around the mouth give you the same impression of Jane?',
  'Pale pencil lines suggest a seated Jane Austen with folded arms. Touches of colour pick out her cheeks, curls and eyes.',
  'writer Regency author novelist literature sisters watercolour drawing portrait NPG London National Portrait Gallery',
);
work(
  'mary',
  'Mary Seacole',
  'Albert Charles Challen',
  'Oil painting',
  'Start with the red scarf. Follow it round the neck until it meets the dark coat. How far do your eyes travel before the little flashes of colour in the medals pull them back?',
  'Seacole, a Jamaican entrepreneur and nurse, travelled to Crimea during the war. The small panel resurfaced in 2002 when a dealer took a print out of its frame and found this painted face behind it.',
  'Mary Seacole turns to the left in a dark blue coat with a brilliant red scarf and a cluster of medals.',
  'Jamaica nurse Crimea red scarf profile medals portrait NPG London National Portrait Gallery',
);
work(
  'will',
  'William Shakespeare',
  'Associated with John Taylor',
  'Oil painting',
  'An earring catches the light. A white collar marks the shoulders. Let the rest of the coat disappear into the background. How few marks would it take to recognise him again?',
  'This is the very first portrait the Gallery acquired. Its nickname, the Chandos portrait, came from a former owner. Both the identity of the painter and the possibility that Shakespeare sat for it remain open questions.',
  'A bearded man with a small hoop earring and a pale collar looks out from a dark oval.',
  'Chandos playwright theatre poet literature writer earring portrait NPG London National Portrait Gallery',
);
work(
  'loge',
  'Woman in a Loge',
  'Mary Cassatt',
  'Oil painting',
  'The best seat in the house might be behind her. Those curved balconies full of spectators are reflected in a mirror. Can you work out where the stage ought to be?',
  'Cassatt puts us close enough to examine the fan, the gloves and the pearls. The theatre behind the sitter is the Paris Opéra. London’s National Portrait Gallery features this Philadelphia painting in its material for Mary Cassatt’s 2027 exhibition.',
  'A woman in a pink evening dress and white gloves holds a fan as a mirror reflects a crowded theatre behind her.',
  'Paris theatre opera ballet Degas impressionism pearl necklace 2027 guest London portrait',
);

// Keep earlier entries in place so that existing journals can still look up each pairing.
link(
  'stage',
  'loge',
  'Turn around and look at the audience',
  'Degas lets us see the dancers between steps. Cassatt turns towards the boxes and catches a spectator looking away. Where would you have to sit to see both scenes in one evening?',
  'In the theatre',
);
link(
  'eth',
  'jane',
  'How much of a jacket do you need?',
  'Ethel’s lapel takes a sweep of ochre. Jane’s folded arms take a few thin lines. Try tracing each shoulder without lifting your finger. Where do you have to guess?',
);
link(
  'sara',
  'demuth',
  'Can a number stand in for a name?',
  'The studio gave Aina a place in a numbered book. Demuth gave a friend a portrait built around a number. Which number feels more personal once you know how it got there?',
  'Identity',
);
link(
  'queen',
  'earth',
  'Who gets to stand above the world?',
  'Look for Oxfordshire beneath the Queen’s feet, then try to locate a single country on that distant blue globe. What does each view do to the importance of borders?',
  'Scale',
);
link(
  'virginia',
  'mary',
  'Two profiles, two ways with light',
  'Look at the fine dark line of Woolf’s nose against the pale studio backdrop. Challen reverses the contrast, catching light along the edge of Seacole’s face.',
  'Light',
);
link(
  'will',
  'jane',
  'Who gets to decide a writer’s face?',
  'A sister’s small study and a painted likeness with an uncertain history have become familiar faces for two writers. Where does each artist put the detail you remember?',
  'Literary portraits',
);
link(
  'loge',
  'queen',
  'The fan is doing more than you think',
  'Follow each fan back to the hand holding it. Elizabeth extends hers beyond the edge of her skirt. Cassatt’s spectator lays hers diagonally across her lap. Try swapping the two gestures.',
  'Gesture',
);
link(
  'sara',
  'virginia',
  'What happens outside the frame?',
  'The page around Aina’s photograph keeps the studio’s notes in view. Virginia’s clothes fade almost to nothing. Which picture makes you more aware of the photographer?',
  'Studio practice',
);
link(
  'eth',
  'mary',
  'Follow a strip of colour round the neck',
  'A dark tie cuts through Walker’s pale jacket. Seacole’s red scarf burns against navy blue. Cover each strip of colour and look back at the faces.',
  'Colour',
);
link(
  'jane',
  'virginia',
  'Catch a novelist looking elsewhere',
  'Jane turns her eyes past us. Virginia turns her whole head. Imagine the person or object just outside each frame that might hold her attention.',
  'Gaze',
);
link(
  'will',
  'sara',
  'A tiny mark in the archive',
  'Shakespeare carries the Gallery’s very first catalogue number. Aina’s print still sits beneath the number from Silvy’s studio. What would your own portrait number tell a stranger?',
  'Archives',
);
link(
  'queen',
  'rain',
  'Can a storm be part of a portrait?',
  'The storm behind Elizabeth stops at the edge of her dress. Hiroshige sends his rain across every figure on the bridge. Whose clothes do you expect to get wet?',
);
link(
  'loge',
  'beach',
  'A view arranged behind a sitter',
  'A coast painted from studies and an opera house caught in a mirror. Look at the transition from each woman’s shoulder into the scene behind her. Where are you really standing?',
  'Composition',
);
link(
  'eth',
  'room',
  'A white collar catches the light',
  'Vermeer folds white linen around a bowed head. Walker paints a spray of white beside her raised chin. Follow the edges to see how each turn of the head is made.',
  'Gesture',
);
link(
  'mary',
  'parks',
  'How would you picture a life of work?',
  'Seacole wears medals. Watson stands among the things she uses at work. Take away the objects and consider what the two women’s posture still tells you.',
  'Working lives',
);
link(
  'will',
  'symbol',
  'An earring or a floating eye?',
  'Shakespeare’s tiny gold hoop and the eye beside the painted face both hover in a patch of darkness. Which small circle did you notice first?',
);
link(
  'sara',
  'room',
  'Look at the resting arm',
  'Aina props one elbow on a ledge. Vermeer’s sitter rests her hand on a pitcher. Try each pose. How long could you hold it comfortably?',
  'Gesture',
);
link(
  'virginia',
  'white',
  'Watch an edge disappear',
  'Find the faintest border of the tilted square. Now try to find the outline of Woolf’s blouse against the background. How does your eye carry on when contrast runs out?',
);
link(
  'eth',
  'field',
  'The same stroke, jacket or wheat?',
  'Look for short strokes of yellow changing direction in the field. They fold and bunch in Walker’s jacket too. Where would you put the wind in the portrait?',
  'Brushwork',
);
link(
  'jane',
  'light',
  'Draw someone without lifting your hand',
  'Pick a single pencil line around Jane’s arm, then a trail of light. Try copying both in the air. How quickly did your hand want to move?',
  'Drawing',
);
link(
  'queen',
  'tunic',
  'Fit a country into an outfit',
  'A map lies beneath Elizabeth’s dress. A repeated design runs across the Inca tunic. How does scale turn clothing into a public statement?',
  'Dress',
);
link(
  'loge',
  'seurat',
  'How close can you get to a stranger?',
  'Cassatt puts us almost elbow to elbow with a spectator. Seurat keeps us across the lawn. Compare the small figures in the mirror with the tiny faces by the river.',
  'Distance',
);
link(
  'will',
  'parks',
  'What emerges from the dark clothes?',
  'Shakespeare’s pale collar divides his face from his coat. Behind Watson, the stripes of the flag meet her shoulders. Cover each background. Which face becomes harder to read?',
  'Portraiture',
);
link(
  'mary',
  'queen',
  'How much space does a public figure need?',
  'Challen fits Seacole and her medals onto a panel just 24 centimetres tall. Elizabeth’s portrait is ten times that height. Which of the two feels larger when you bring their faces level?',
  'Scale',
);
