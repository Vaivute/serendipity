# Serendipity

An art discovery experiment by **salt___line** · Vaiva Kalnikaite

**[Open Serendipity in your browser](https://vaivute.github.io/serendipity/)** · [Explore The Great Wave](https://vaivute.github.io/serendipity/#wave)

*Follow what moves you. Find what else might.*

What does a portrait sound like? Press play and move the small iron figure into Virginia Woolf’s gaze. Change the music and see what you notice about her expression.

## Try it

[An inner shore](https://vaivute.github.io/serendipity/#mix) opens in the Mixing Room. Tap **Explore Virginia Woolf** to follow a thread to the first line of *Mrs Dalloway* or to another portrait. Save what draws you in. Come back to **Saved** and see what your choices have in common.

No account or download is needed. If you saved a trail on the [original site](https://salt-line-experiments.merry-bear-4121.chatgpt.site/), open it there. Each site keeps its own bookmarks and notes.

To run a local copy, download the project, run the following command from the repository root and open [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --directory dist
```

## Follow a thread

![Katsushika Hokusai, The Great Wave, The Metropolitan Museum of Art](dist/art/thumb/wave.webp)
![M. K. Čiurlionis, Jūros sonata. Finale](dist/art/thumb/ciur.webp)

1. Start with [*The Great Wave*](https://vaivute.github.io/serendipity/#wave) and choose **Another sea, another impossible wave**. Swipe through the choices on a phone or tap **Show all** to open the grid.
2. Open **Compare**. Find the smallest sail in each picture. Record your own observation.
3. Open **Menu** and find the wave in **Your trail**. Tap the setting beside **Follow a thread**, turn on **Clues only** and pick another path.
4. Open **My map & journal** in **Menu** to revisit both comparisons or download a Markdown journal.

Open **Collection** and tap **Filters** to combine filters for period, art form and place. Try **1900–99** with **Mexico**, or choose **2000 onwards** to jump to contemporary work. The place can refer to the artist, object or scene. Where no place is documented, the work appears under **All places**. You can also search by artist, title, medium or a detail such as “blue”. **Surprise me** gives priority to unseen works.

## The Mixing Room

The opening mix pairs George Charles Beresford’s portrait of Virginia Woolf with Antony Gormley’s *Another Place* and the duet *A Hand Answers*. Use the next arrow to try [Weather organ](https://vaivute.github.io/serendipity/#mix/field/pipes/drizzle/32/47/64), or choose **Mix** while looking at an individual work to start with that work.

- Tap the sentence beneath the image for the rest of the gallery note and a question about your mix. **View full artwork** opens the uncropped image without changing your composition.
- Use the arrows for eight starting points or choose the three layers independently. There are 50 backgrounds, five sculptures and three scores. **Remix** changes all three. Starting from a reading brings up a related scene.
- Movement uses drag or the arrow keys. Hold Shift for a larger step. Adjust **Size** to change scale. A mix records the work IDs, position and scale in its URL. **Save mix** also keeps a copy in the current browser. Opening a mix never changes access to the site.
- Play starts the looping score. **Traces** draws marks at the actual note onsets. The rain makes ellipses, the Bach prelude draws vertical strokes and the duet draws two families of circles. Traces start off if the viewer prefers reduced motion. Playback requires a user action.
- Each combination is an imagined collage. [mix.js](dist/mix.js) displays the original photographs through hand-traced SVG paths over a cropped background. Open **Original works and credits** for the full images, artist and photographer credits and licences. No original file is changed. Existing journal entries keep their thread numbers.
- Run `python3 -B scores/cues.py` after changes to the scores to regenerate [cues.js](dist/cues.js) using the same note events as the recordings.

## Beyond the Visible

Tap **Trails** to open **Beyond the Visible** (`#beyond`) and choose **Time**. Follow the mouth in a portrait of Shakespeare to the opening lines of *Sonnet 60*, then to the tide around Antony Gormley’s *Another Place*. Open **Compare** at the last stop and play *Rain Study, Seattle* while you look at Crosby Beach.

The six four-stop trails each end with a link to explore outside the collection. There are also direct entrances for sculpture, literature and music. Tap the setting beside **Follow a thread** to reorder the clues. **Familiar** favours nearby forms, periods and places, **Radical** favours the biggest jumps and **Unexpected** mixes the two while favouring unvisited work. **Show all** displays the full set of choices in a grid.

The three audio files play on demand, including in comparisons. The readings include two brief extracts, a complete poem and a short fiction. Music, text, credits, paths and the ordering rules are in [beyond.js](dist/beyond.js). Unchanged thread positions preserve existing journal notes.

## London

Choose **London** in **Trails** or **London portraits & exhibitions** in **Menu**.

Start at **The Ballet Rehearsal** and choose **Turn around and look at the audience**. The view switches from Degas’s stage to the balcony in Cassatt’s *Woman in a Loge*. Look for the mirror before opening the notes.

- **Portraits** (`#london`) groups seven National Portrait Gallery collection records with a guest image from Philadelphia. Each portrait links to its catalogue record and image credit.
- **New work** (`#new-portraits`) pairs eight selections from the Gallery’s 2026 programme with works in Serendipity. The Gallery hosts the contemporary images. Follow the external link, then come back to the suggested comparison.
- **What’s on** (`#exhibitions`) covers eight exhibitions and four displays. Check [exhibitions](https://www.npg.org.uk/whatson/events-calendar/?what=exhibition) and [displays](https://www.npg.org.uk/whatson/events-calendar/?what=display) for programme changes. These listings were checked on 14 December 2026. Opening and closing dates are inclusive and use London time. New listings need an editorial update in [london.js](dist/london.js).

## The design question

A familiar name is a powerful cue when choosing what to look at. How often does it win out over curiosity about a detail? This version lets the viewer hide thumbnails, names and dates while keeping the clue. An explicit action puts them back.

The viewer can question the suggested relationship, enlarge either object and write a different interpretation. A thread labelled *Visual echo* is a proposed comparison. It makes no claim that one artist studied the other.

## What to test next

Ask a visitor to choose three threads with the previews visible and three with clues alone. Switch the starting condition for the next visitor. Ask what led them to each choice, which relationship felt forced, and which work they want to see again tomorrow. This is a proposed study. No user results have been collected.

For a museum team, the decision is where to place context. Should the artist’s name appear before the visitor chooses, after the reveal, or on demand?

## Implementation

The static site includes 62 works and 169 curated links that you can follow in either direction. Twenty works date from 1900–99 and ten from 2000 onwards. It runs with no build step, API tokens, remote images or live model. It stores bookmarks, discovery order, followed links and personal notes in browser storage. No analytics are sent. Download a journal before clearing the browser or changing devices.

- [collection.js](dist/collection.js) holds short looking prompts, longer notes, and original comparisons.
- [credits.js](dist/credits.js) carries titles, dates, places, sources, credit lines, rights statements and original image URLs.
- [app.js](dist/app.js) renders the thread settings and player, tracks branches, and exports the journal.
- [style.css](dist/style.css) defines the mobile layout and the two-column view for larger screens.
- [Stack Sans Notch](dist/fonts/Stack-Sans-Notch-LICENSE.txt) for the wordmark, [Bricolage Grotesque](dist/fonts/Bricolage-Grotesque-LICENSE.txt) and [Chivo Mono](dist/fonts/Chivo-Mono-LICENSE.txt) are served locally under the SIL Open Font License.
- [check.mjs](check.mjs) checks catalogue completeness, asset pairs, connectivity and basic script integrity. Run `node check.mjs` with Node 18 or later.

The [publishing workflow](.github/workflows/pages.yml) checks the collection and publishes `dist/` to GitHub Pages when the app changes on `main`. To host a copy, serve the contents of `dist/` at the same relative paths. Keep the full artwork files alongside their thumbnails. The app links directly to single works using fragments such as `#irises`.

An experiment for a later edition would be to let a model propose one extra connection from museum records. A curator could review the evidence and separate a documented link from a new interpretation before showing it to visitors.

## Music and reading credits

- [Rain Study, Seattle](dist/audio/drizzle.mp3) and [A Hand Answers](dist/audio/reply.mp3) are original synthesised pieces for Serendipity. The first models a shower on metal bowls. The second mirrors a melody around A and shortens the delay between voices.
- [Prelude in C major](dist/audio/prelude.mp3) is a new synthetic arrangement of the first four bars of Bach’s BWV 846. The [Netherlands Bach Society](https://www.bachvereniging.nl/en/bwv/bwv-846) has the full work.
- Read [Shakespeare](https://www.poetryfoundation.org/poems/45095/sonnet-60-like-as-the-waves-make-towards-the-pebbld-shore), [Woolf](https://www.gutenberg.org/files/71865/71865-h/71865-h.htm) and [Sandburg](https://poets.org/poem/fog) at their respective sources. *The Hook* is original AI-written microfiction. The three sound files and seven covers were created with AI-assisted code for this edition.
- Optional reconstruction uses `python3 scores/listen.py` with NumPy and FFmpeg for the recordings. For the geometric covers use `node scores/covers.cjs` with @resvg/resvg-js and ImageMagick installed. The app already includes all rendered files.

## Sculpture credits

Photographs have been resized and converted to WebP. Licences refer to the photographs. The sculptures are credited separately.

- [Another Place](https://www.antonygormley.com/works/exhibitions/another-place) by Antony Gormley. [Chris Howells, Wikimedia Commons edit](https://commons.wikimedia.org/wiki/File:Another_Place3_edit2.jpg), [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/).
- [Singing Ringing Tree](https://tonkinliu.co.uk/singing-ringing-tree) by Tonkin Liu. [Childzy](https://commons.wikimedia.org/wiki/File:Singing_Ringing_Tree_Stitch.jpg), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- [The Walking Man](https://www.artic.edu/artworks/69852/the-walking-man) by Auguste Rodin. [Mx. Granger](https://commons.wikimedia.org/wiki/File:The_Walking_Man_front.jpg), CC0.

## Artwork credits

The images come from museum collections, public archives and artists’ own contributions. The app includes resized WebP copies and smaller thumbnails. Open **Artwork notes** for the full catalogue title, credit line and source. Each record in [credits.js](dist/credits.js) includes an image URL. The [Cleveland Museum of Art](https://www.clevelandart.org/art/1993.9) provides additional context on Dürer’s rhinoceros. The prompts and comparisons are independent of the collections.

| Work | Artist or maker | Date | Source | Image rights |
| --- | --- | --- | --- | --- |
| [The Great Wave](dist/art/wave.webp) | Katsushika Hokusai | ca. 1830–32 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/45434>) | [CC0](<https://www.metmuseum.org/art/collection/search/45434>) |
| [Red Fuji](dist/art/fuji.webp) | Katsushika Hokusai | ca. 1830–32 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/55736>) | [CC0](<https://www.metmuseum.org/art/collection/search/55736>) |
| [Amida Falls](dist/art/falls.webp) | Katsushika Hokusai | ca. 1827 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/55022>) | [CC0](<https://www.metmuseum.org/art/collection/search/55022>) |
| [Sudden Shower](dist/art/rain.webp) | Utagawa Hiroshige | 1857 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/55433>) | [CC0](<https://www.metmuseum.org/art/collection/search/55433>) |
| [Wheat Field with Cypresses](dist/art/field.webp) | Vincent van Gogh | 1889 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/436535>) | [CC0](<https://www.metmuseum.org/art/collection/search/436535>) |
| [Cypresses](dist/art/tree.webp) | Vincent van Gogh | 1889 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/437980>) | [CC0](<https://www.metmuseum.org/art/collection/search/437980>) |
| [Irises](dist/art/irises.webp) | Vincent van Gogh | 1890 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/436528>) | [CC0](<https://www.metmuseum.org/art/collection/search/436528>) |
| [The Great Wave, Sète](dist/art/sea.webp) | Gustave Le Gray | 1857 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/261941>) | [CC0](<https://www.metmuseum.org/art/collection/search/261941>) |
| [The Ballet Rehearsal](dist/art/stage.webp) | Edgar Degas | ca. 1874 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/436155>) | [CC0](<https://www.metmuseum.org/art/collection/search/436155>) |
| [Heart of the Andes](dist/art/andes.webp) | Frederic Edwin Church | 1859 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/10481>) | [CC0](<https://www.metmuseum.org/art/collection/search/10481>) |
| [Young Woman with a Water Pitcher](dist/art/room.webp) | Johannes Vermeer | ca. 1662 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/437881>) | [CC0](<https://www.metmuseum.org/art/collection/search/437881>) |
| [By the Seashore](dist/art/beach.webp) | Auguste Renoir | 1883 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/437430>) | [CC0](<https://www.metmuseum.org/art/collection/search/437430>) |
| [Whalers](dist/art/whalers.webp) | J. M. W. Turner | ca. 1845 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/437854>) | [CC0](<https://www.metmuseum.org/art/collection/search/437854>) |
| [Two Intertwined Dragons](dist/art/dish.webp) | Safavid Iran | ca. 1640 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/451804>) | [CC0](<https://www.metmuseum.org/art/collection/search/451804>) |
| [A Garden Carpet](dist/art/carpet.webp) | Northwestern Iran or Kurdistan | 18th century | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/448423>) | [CC0](<https://www.metmuseum.org/art/collection/search/448423>) |
| [A Porch and Garden](dist/art/garden.webp) | Middle Kingdom Egypt | ca. 1981–1975 B.C. | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/544256>) | [CC0](<https://www.metmuseum.org/art/collection/search/544256>) |
| [The Rhinoceros](dist/art/rhino.webp) | Albrecht Dürer | 1515 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/356497>) | [CC0](<https://www.metmuseum.org/art/collection/search/356497>) |
| [The Captive Unicorn](dist/art/unicorn.webp) | Southern Netherlands | 1495–1505 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/467642>) | [CC0](<https://www.metmuseum.org/art/collection/search/467642>) |
| [Jūros sonata. Finale](dist/art/ciur.webp) | M. K. Čiurlionis | 1908 | [Čiurlionis collection](<https://ciurlionis.eu/content/sonata-5-finale>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Juros_sonata.Finale.jpg>) |
| [Red, Yellow and Blue](dist/art/mondrian.webp) | Piet Mondrian | 1927 | [Cleveland Museum of Art](<https://www.clevelandart.org/art/1967.215>) | [CC0](<https://www.clevelandart.org/art/1967.215>) |
| [Adulthood](dist/art/klint.webp) | Hilma af Klint | 1907 | [Guggenheim guide (PDF)](<https://www.guggenheim.org/wp-content/uploads/2018/10/guggenheim-education-hilma-af-klint-teacher-resource-unit-10-5.pdf#page=11>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Hilma_af_Klint_-_The_Ten_Largest_No._7_-_Adulthood_-_1907.jpg>) |
| [A face in symbols](dist/art/symbol.webp) | DwAseye | 2025 | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:A_B%26W_symbolic_artwork.jpg>) | [CC0](<https://commons.wikimedia.org/wiki/File:A_B%26W_symbolic_artwork.jpg>) |
| [A mountain for a roof](dist/art/shelter.webp) | Malwa, central India | 1686 | [Cleveland Museum of Art](<https://www.clevelandart.org/art/2018.134>) | [CC0](<https://www.clevelandart.org/art/2018.134>) |
| [Ella Watson](dist/art/parks.webp) | Gordon Parks | 1942 | [Library of Congress](<https://www.loc.gov/pictures/item/2017765075/>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Ella_Watson_-_Gordon_Parks_LOC_2017765075.jpg>) |
| [The One Walking](dist/art/one.webp) | Fons Heijnsbroek | 2012 | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:The_One_-_abstract_watercolor_on_paper_-_artist_Fons_Heijnsbroek.jpg>) | [CC0](<https://commons.wikimedia.org/wiki/File:The_One_-_abstract_watercolor_on_paper_-_artist_Fons_Heijnsbroek.jpg>) |
| [La ofrenda](dist/art/offering.webp) | Saturnino Herrán | 1913 | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Saturnino_Herr%C3%A1n_-_The_offering_-_Google_Art_Project.jpg>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Saturnino_Herr%C3%A1n_-_The_offering_-_Google_Art_Project.jpg>) |
| [Red Eiffel Tower](dist/art/tower.webp) | Robert Delaunay | 1911–12 | [Guggenheim Museum](<https://www.guggenheim.org/artwork/1020>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Robert_Delaunay_-_Red_Eiffel_Tower_-_1911-12_-_Solomon_R._Guggenheim_Museum.jpg>) |
| [Cloudy Mountains](dist/art/cloud.webp) | Mi Youren | 1130 | [Cleveland Museum of Art](<https://www.clevelandart.org/art/1933.220>) | [CC0](<https://www.clevelandart.org/art/1933.220>) |
| [The Inca key](dist/art/tunic.webp) | Inca weavers, Peru | c. 1400–1540 | [Cleveland Museum of Art](<https://www.clevelandart.org/art/1957.136>) | [CC0](<https://www.clevelandart.org/art/1957.136>) |
| [Carnival in the Snow](dist/art/carnival.webp) | Paul Klee | 1923 | [Cleveland Museum of Art](<https://www.clevelandart.org/art/1969.46>) | [CC0](<https://www.clevelandart.org/art/1969.46>) |
| [Drawing with light](dist/art/light.webp) | Santhosh annakili | 2020 | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Light_painting_photo.jpg>) | [CC0](<https://commons.wikimedia.org/wiki/File:Light_painting_photo.jpg>) |
| [Fishing Canoe Prow](dist/art/prow.webp) | Māori carver | 1800s | [Cleveland Museum of Art](<https://www.clevelandart.org/art/1967.231>) | [CC0](<https://www.clevelandart.org/art/1967.231>) |
| [Earthrise](dist/art/earth.webp) | William Anders | 1968 | [NASA](<https://www.nasa.gov/former-astronaut-william-a-anders/>) | [Public domain](<https://commons.wikimedia.org/wiki/File:NASA-Apollo8-Dec24-Earthrise.jpg>) |
| [The Basket of Apples](dist/art/apples.webp) | Paul Cézanne | c. 1893 | [Art Institute of Chicago](<https://www.artic.edu/artworks/111436>) | [Public domain](<https://www.artic.edu/artworks/111436>) |
| [A Mano mask](dist/art/mask.webp) | Mano-style carver | Early 1900s | [Cleveland Museum of Art](<https://www.clevelandart.org/art/1953.457>) | [CC0](<https://www.clevelandart.org/art/1953.457>) |
| [White on White](dist/art/white.webp) | Kazimir Malevich | 1918 | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Kazimir_Malevich_-_'Suprematist_Composition-_White_on_White',_oil_on_canvas,_1918,_Museum_of_Modern_Art.jpg>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Kazimir_Malevich_-_'Suprematist_Composition-_White_on_White',_oil_on_canvas,_1918,_Museum_of_Modern_Art.jpg>) |
| [The Figure 5 in Gold](dist/art/demuth.webp) | Charles Demuth | 1928 | [The Metropolitan Museum of Art](<https://www.metmuseum.org/art/collection/search/488315>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Charles_Demuth_-_The_Figure_5_in_Gold_(1928).jpg>) |
| [Building a World](dist/art/torus.webp) | Donald Davis | 1970s | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Stanford_Torus_construction.jpg>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Stanford_Torus_construction.jpg>) |
| [The Skeleton of the Buses](dist/art/posada.webp) | José Guadalupe Posada | c. 1900–10 | [Cleveland Museum of Art](<https://www.clevelandart.org/art/2000.97>) | [CC0](<https://www.clevelandart.org/art/2000.97>) |
| [Sunlight, Tangier](dist/art/tanner.webp) | Henry Ossawa Tanner | c. 1914 | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Sunlight,_Tangier,_by_Henry_Ossawa_Tanner.jpg>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Sunlight,_Tangier,_by_Henry_Ossawa_Tanner.jpg>) |
| [La Grande Jatte](dist/art/seurat.webp) | Georges Seurat | 1884–86, border 1888–89 | [Art Institute of Chicago](<https://www.artic.edu/artworks/27992>) | [Public domain](<https://www.artic.edu/artworks/27992>) |
| [Geometric Abstraction](dist/art/dhiraj.webp) | Dhiraj Hadole | 2020 | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Untitled_Geometric_abstraction_by_Dhiraj_Hadole.png>) | [CC0](<https://commons.wikimedia.org/wiki/File:Untitled_Geometric_abstraction_by_Dhiraj_Hadole.png>) |
| [Three Teapots](dist/art/teapots.webp) | Morn | 2020 | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:BMRT_-_Teapots.png>) | [CC0](<https://commons.wikimedia.org/wiki/File:BMRT_-_Teapots.png>) |
| [Fractal City](dist/art/fract.webp) | Randomness | 2009 | [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Fractal_KRkr_City1_5600.jpg>) | [CC0](<https://commons.wikimedia.org/wiki/File:Fractal_KRkr_City1_5600.jpg>) |
| [Ethel Walker](dist/art/eth.webp) | Dame Ethel Walker | c. 1925 | [National Portrait Gallery, London](<https://www.npg.org.uk/collections/search/portrait/mw08003/Dame-Ethel-Walker>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Ethel_Walker_%281861%E2%80%931951%29_-_Dame_Ethel_Walker_%28Self-portrait%29_-_NPG_5301_-_National_Portrait_Gallery.jpg>) |
| [Aina (Sarah Forbes Bonetta)](dist/art/sara.webp) | Camille Silvy | 15 September 1862 | [National Portrait Gallery, London](<https://www.npg.org.uk/collections/search/portrait/mw86361/Aina-Sarah-Forbes-Bonetta-later-Davies>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Sara_Forbes_Bonetta_%2815_September_1862%29.jpg>) |
| [Elizabeth I](dist/art/queen.webp) | Marcus Gheeraerts the Younger | c. 1592 | [National Portrait Gallery, London](<https://www.npg.org.uk/collections/search/portrait/mw02079/Queen-Elizabeth-I-The-Ditchley-portrait>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Queen_Elizabeth_I_%28%27The_Ditchley_portrait%27%29_by_Marcus_Gheeraerts_the_Younger.jpg>) |
| [Virginia Woolf](dist/art/virginia.webp) | George Charles Beresford | July 1902 | [National Portrait Gallery, London](<https://www.npg.org.uk/collections/search/portrait/mw08080/Virginia-Woolf>) | [Public domain](<https://commons.wikimedia.org/wiki/File:George_Charles_Beresford_-_Virginia_Woolf_in_1902_-_Restoration.jpg>) |
| [Mary Seacole](dist/art/mary.webp) | Albert Charles Challen | 1869 | [National Portrait Gallery, London](<https://www.npg.org.uk/collections/search/portrait/mw84190/Mary-Seacole>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Seacole_-_Challen.jpg>) |
| [Jane Austen](dist/art/jane.webp) | Cassandra Austen | c. 1810 | [National Portrait Gallery, London](<https://www.npg.org.uk/collections/search/portrait/mw00230/Jane-Austen>) | [Public domain](<https://commons.wikimedia.org/wiki/File:CassandraAusten-JaneAusten%28c.1810%29_hires.jpg>) |
| [William Shakespeare](dist/art/will.webp) | Associated with John Taylor | c. 1610 | [National Portrait Gallery, London](<https://www.npg.org.uk/collections/search/portrait/mw11574/William-Shakespeare>) | [Public domain](<https://commons.wikimedia.org/wiki/File:William_Shakespeare_by_John_Taylor%2C_edited.jpg>) |
| [Woman in a Loge](dist/art/loge.webp) | Mary Cassatt | 1879 | [Philadelphia Museum of Art](<https://www.philamuseum.org/objects/72182>) | [Public domain](<https://commons.wikimedia.org/wiki/File:Mary_Stevenson_Cassatt%2C_American_-_Woman_with_a_Pearl_Necklace_in_a_Loge_-_Google_Art_Project.jpg>) |
