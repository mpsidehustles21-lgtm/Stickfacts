# Data for the long-form video: chapters, lines (say / cap / show) and background descriptions.
C = []
def ch(title, bg, lines): C.append({"title": title, "bg": bg, "lines": lines})
def L(say, cap, e, big, label): return {"say": say, "cap": cap, "show": {"e": e, "big": big, "label": label}}

ch("INTRO", "cartoon colorful library with tall bookshelves, globe, telescope, warm light", [
 L("These facts sound completely fake. But every single one of them is true.", "These facts sound completely *fake.* But every single one is *true.*", "🤯", "20", "FACTS THAT SOUND FAKE"),
 L("Keep count of how many you already knew, and tell me your score at the end!", "Keep count of how many you knew, and tell me your *score* at the end!", "✋", "0 / 20", "KEEP COUNT"),
])
ch("CLEOPATRA vs THE MOON", "cartoon desert with three pyramids, blue sky, sand dunes", [
 L("Number one. Cleopatra lived closer in time to the Moon landing, than to the building of the Great Pyramid.", "#1: *Cleopatra* lived closer to the *Moon* *landing* than to the Great Pyramid!", "👸", "#1", "CLEOPATRA"),
 L("The Great Pyramid was finished around twenty-five sixty B.C.", "The Great Pyramid was finished around *2560* *BC.*", "🔺", "2560 BC", "GREAT PYRAMID"),
 L("Cleopatra was born around sixty-nine B.C. That's about twenty-five hundred years later.", "Cleopatra was born around *69* *BC*, about *2,500* years later.", "👸", "69 BC", "≈ 2,500 YEARS LATER"),
 L("And the Moon landing? Nineteen sixty-nine. Only about two thousand years after her.", "And the Moon landing? *1969.* Only about *2,000* years after her!", "🚀", "1969", "≈ 2,000 YEARS LATER"),
 L("To the Romans, the pyramids were already ancient history.", "To the *Romans*, the pyramids were already *ancient* *history.*", "🏛️", "ANCIENT", "EVEN BACK THEN"),
])
ch("3 HEARTS, BLUE BLOOD", "cartoon underwater ocean floor, coral reef, seaweed, light rays", [
 L("Number two. An octopus has three hearts.", "#2: An *octopus* has *three* *hearts.*", "🐙", "3", "HEARTS"),
 L("Two of them pump blood through the gills, and the third pumps it around the body.", "Two pump blood through the *gills*, the third pumps it around the *body.*", "❤️", "2 + 1", "GILLS + BODY"),
 L("And its blood is blue, because it uses copper instead of iron to carry oxygen.", "And its blood is *blue*, because it uses *copper* instead of iron.", "🔵", "Cu", "COPPER BLOOD"),
 L("The weirdest part? That body heart actually stops beating when it swims.", "The weirdest part? The body heart *stops* *beating* when it swims!", "🏊", "STOP", "WHILE SWIMMING"),
 L("Which is why octopuses would rather crawl than swim. Swimming wears them out.", "That's why octopuses would rather *crawl* than swim.", "😮‍💨", "TIRED", "SWIMMING = HARD"),
])
ch("THE 38-MINUTE WAR", "cartoon tropical harbour with old wooden sailing ships, palm trees, blue sea", [
 L("Number three. The shortest war in history lasted about thirty-eight minutes.", "#3: The shortest war in history lasted about *38* *minutes.*", "⏱️", "38", "MINUTES"),
 L("It was Britain against Zanzibar, in eighteen ninety-six.", "It was *Britain* against *Zanzibar*, in *1896.*", "⚓", "1896", "BRITAIN vs ZANZIBAR"),
 L("A new sultan took power without Britain's approval, and refused to step down.", "A new sultan took power without Britain's OK, and *refused* to leave.", "👑", "NO!", "REFUSED TO LEAVE"),
 L("British ships opened fire just after nine in the morning.", "British ships opened fire just after *9* *a.m.*", "🚢", "9:02", "SHIPS OPEN FIRE"),
 L("By about nine forty, it was all over. Shorter than most movies!", "By about *9:40* it was all over. Shorter than most *movies!*", "🎬", "9:40", "ALL OVER"),
])
ch("OXFORD vs THE AZTECS", "cartoon old stone university courtyard with towers and arches, green lawn, blue sky", [
 L("Number four. Oxford University is older than the Aztec Empire.", "#4: *Oxford* University is older than the *Aztec* *Empire!*", "🎓", "#4", "OXFORD IS OLDER"),
 L("Teaching at Oxford was already happening around ten ninety-six.", "Teaching at Oxford was already happening around *1096.*", "📚", "1096", "OXFORD TEACHING"),
 L("The Aztec capital, Tenochtitlan, wasn't founded until around thirteen twenty-five.", "The Aztec capital, *Tenochtitlan*, was founded around *1325.*", "🏛️", "1325", "TENOCHTITLAN"),
 L("So Oxford had been teaching students for over two hundred years by then.", "So Oxford had been teaching for over *200* *years* by then!", "🤓", "200+", "YEARS EARLIER"),
 L("The Aztecs feel ancient. Oxford feels modern. History is weird.", "The Aztecs feel *ancient*, Oxford feels *modern.* History is weird.", "🤔", "WEIRD", "BUT TRUE"),
])
ch("MAMMOTHS & PYRAMIDS", "cartoon snowy arctic island with icy hills, grey sea, cloudy sky", [
 L("Number five. Woolly mammoths were still alive when the Great Pyramid was built.", "#5: Woolly *mammoths* were still alive when the *pyramids* were built!", "🦣", "#5", "STILL ALIVE"),
 L("Most of them died out around ten thousand years ago.", "Most of them died out around *10,000* years ago.", "❄️", "10,000", "YEARS AGO"),
 L("But a small group survived on Wrangel Island, in the Arctic Ocean.", "But a small group survived on *Wrangel* *Island*, in the Arctic.", "🏝️", "WRANGEL", "ISLAND"),
 L("They lasted until about four thousand years ago.", "They lasted until about *4,000* years ago.", "⏳", "≈ 2000 BC", "LAST MAMMOTHS"),
 L("That's hundreds of years after the Great Pyramid was finished!", "That's *hundreds* *of* *years* after the Great Pyramid!", "🔺", "500+", "YEARS AFTER"),
])
ch("T. REX IS CLOSER TO YOU", "cartoon prehistoric jungle with ferns, a smoking volcano, blue sky", [
 L("Number six. T. rex lived closer in time to you, than to the Stegosaurus.", "#6: *T.* *rex* lived closer in time to *you* than to the Stegosaurus!", "🦖", "#6", "CLOSER TO YOU"),
 L("Stegosaurus lived about a hundred and fifty million years ago.", "Stegosaurus lived about *150* *million* years ago.", "🦕", "150M", "YEARS AGO"),
 L("T. rex didn't show up until around sixty-seven million years ago.", "T. rex didn't show up until around *67* *million* years ago.", "🦖", "67M", "YEARS AGO"),
 L("From T. rex to today? Only about sixty-six million years.", "From T. rex to today? Only about *66* *million* years.", "📱", "66M", "TO YOU"),
 L("So a T. rex never saw a living Stegosaurus. They missed each other by eighty million years.", "They missed each other by over *80* *million* *years!*", "🙈", "80M+", "NEVER MET"),
])
ch("MORE TREES THAN STARS", "cartoon huge green forest under a starry night sky, milky way", [
 L("Number seven. There are more trees on Earth than stars in our galaxy.", "#7: More *trees* on Earth than *stars* in our galaxy!", "🌳", "#7", "TREES vs STARS"),
 L("Scientists estimate there are about three trillion trees on Earth.", "Scientists estimate about *3* *trillion* trees on Earth.", "🌲", "3 TRILLION", "TREES"),
 L("The Milky Way has somewhere between one hundred and four hundred billion stars.", "The Milky Way has about *100* *to* *400* *billion* stars.", "⭐", "100-400B", "STARS"),
 L("So for every single star, there are at least seven trees!", "So for every star, there are at least *7* *trees!*", "🌳", "7+", "TREES PER STAR"),
 L("And humans plant billions more every year.", "And people plant *billions* more every year.", "🌱", "BILLIONS", "PLANTED"),
])
ch("A DAY LONGER THAN A YEAR", "cartoon orange rocky planet surface, thick yellow clouds, orange sky", [
 L("Number eight. On Venus, a day is longer than a year.", "#8: On *Venus*, a *day* is longer than a *year!*", "🟠", "#8", "VENUS"),
 L("Venus spins so slowly that one full turn takes two hundred and forty-three Earth days.", "One full spin takes *243* Earth days.", "🔄", "243", "DAYS PER SPIN"),
 L("But it goes all the way around the Sun in just two hundred and twenty-five days.", "But one trip around the Sun takes just *225* days.", "☀️", "225", "DAYS PER YEAR"),
 L("So a birthday on Venus comes before the day is even over!", "So your *birthday* comes before the day is even over!", "🎂", "DAY > YEAR", "ON VENUS"),
 L("Oh, and it spins backwards, so the Sun rises in the west.", "And it spins *backwards*, so the Sun rises in the *west.*", "🌅", "WEST", "SUNRISE"),
])
ch("HONEY NEVER SPOILS", "cartoon cozy kitchen with honey jars on wooden shelves, sunny window", [
 L("Number nine. Honey basically never spoils.", "#9: *Honey* basically *never* spoils.", "🍯", "#9", "NEVER SPOILS"),
 L("Archaeologists have found pots of honey in ancient Egyptian tombs, thousands of years old.", "Honey found in ancient *Egyptian* tombs was *thousands* of years old!", "⚱️", "3,000+", "YEARS OLD"),
 L("It has so little water, and it's so acidic, that bacteria can't survive in it.", "So little *water*, so *acidic*: bacteria can't survive in it.", "🦠", "NO", "BACTERIA"),
 L("Bees even add an enzyme that makes a tiny bit of hydrogen peroxide.", "Bees even add an enzyme that makes a bit of *hydrogen* *peroxide.*", "🐝", "H2O2", "BUILT-IN CLEANER"),
 L("If yours goes hard, just warm it up. It's still fine.", "If it goes hard? Just *warm* it up. Still fine!", "♨️", "WARM IT", "STILL GOOD"),
])
ch("BANANAS ARE BERRIES", "cartoon colorful fruit market stall with baskets of fruit, awning, sunny street", [
 L("Number ten. Bananas are berries. But strawberries aren't!", "#10: *Bananas* are berries. *Strawberries* aren't!", "🍌", "#10", "BANANA = BERRY"),
 L("To a botanist, a berry grows from one flower with one ovary, and has its seeds inside.", "A true berry grows from *one* *flower* with one ovary, seeds *inside.*", "🌸", "1 FLOWER", "SEEDS INSIDE"),
 L("By that rule, bananas, grapes, tomatoes and even eggplants are berries.", "So bananas, grapes, *tomatoes* and even *eggplants* are berries!", "🍅", "BERRIES", "TOMATO • GRAPE"),
 L("Strawberries carry their seeds on the outside, so they don't count.", "Strawberries have seeds on the *outside*, so they *don't* count.", "🍓", "NOT", "A BERRY"),
 L("Same with raspberries. The names are lying to you.", "Same for *raspberries.* The names are *lying* to you!", "🫐", "FAKE", "BERRY NAMES"),
])
ch("SHARKS ARE OLDER THAN TREES", "cartoon deep blue ocean with rocks and kelp, sunbeams from above", [
 L("Number eleven. Sharks are older than trees.", "#11: *Sharks* are older than *trees!*", "🦈", "#11", "OLDER THAN TREES"),
 L("The first sharks appeared around four hundred and fifty million years ago.", "The first sharks appeared around *450* *million* years ago.", "🦈", "450M", "YEARS AGO"),
 L("The first trees didn't show up until about three hundred and eighty-five million years ago.", "The first trees showed up about *385* *million* years ago.", "🌳", "385M", "YEARS AGO"),
 L("So sharks were swimming around for tens of millions of years before the first forest.", "Sharks were swimming for *tens* *of* *millions* of years before forests!", "⏳", "65M", "YEARS BEFORE"),
 L("They have even survived several mass extinctions.", "They even survived *several* mass extinctions.", "💪", "SURVIVORS", "MASS EXTINCTIONS"),
])
ch("THE EIFFEL TOWER GROWS", "cartoon Paris street with cafes and trees, a tall iron tower in the distance, sunny", [
 L("Number twelve. The Eiffel Tower grows in summer.", "#12: The *Eiffel* *Tower* grows in *summer!*", "🗼", "#12", "TALLER IN SUMMER"),
 L("It's made of iron, and iron expands when it heats up.", "It's made of *iron*, and iron *expands* when it's hot.", "🔥", "IRON", "EXPANDS IN HEAT"),
 L("On a hot day, the top can rise by up to about fifteen centimeters.", "On a hot day, the top can rise by up to *15* *cm!*", "📏", "15 CM", "TALLER"),
 L("The sunny side heats up more, so it even leans a little away from the Sun.", "The sunny side heats more, so it *leans* away from the Sun.", "↪️", "LEANS", "AWAY FROM SUN"),
 L("Then in winter, it shrinks back down.", "Then in *winter*, it shrinks back down.", "❄️", "SHRINKS", "IN WINTER"),
])
ch("LIGHTNING vs THE SUN", "cartoon stormy night sky over green hills, dark purple clouds", [
 L("Number thirteen. Lightning is hotter than the surface of the Sun.", "#13: *Lightning* is hotter than the *Sun's* surface!", "⚡", "#13", "HOTTER THAN THE SUN"),
 L("The Sun's surface is about five thousand five hundred degrees Celsius.", "The Sun's surface: about *5,500°C.*", "☀️", "5,500°C", "SUN SURFACE"),
 L("A lightning bolt can heat the air around it to almost thirty thousand degrees.", "Lightning heats the air to almost *30,000°C!*", "⚡", "30,000°C", "LIGHTNING"),
 L("That's about five times hotter, for a split second.", "About *5×* hotter, for a split second.", "🔥", "5×", "HOTTER"),
 L("That sudden heat makes the air explode outward. That's the thunder you hear!", "That heat makes the air *explode* outward: *thunder!*", "💥", "BOOM", "THUNDER"),
])
ch("APPLE vs THE USA", "cartoon city plaza with a big white government building with columns and a dome, blue sky", [
 L("Number fourteen. For a few days in twenty eleven, Apple had more cash than the U.S. government.", "#14: In *2011*, Apple had more cash than the *U.S.* *government!*", "🍎", "#14", "APPLE vs USA"),
 L("America was stuck in a big fight over its debt limit.", "America was stuck in a fight over its *debt* *limit.*", "🏛️", "JULY 2011", "DEBT LIMIT FIGHT"),
 L("The Treasury's cash balance dropped to about seventy-four billion dollars.", "The Treasury's cash dropped to about *$74* *billion.*", "🏦", "$74B", "U.S. TREASURY"),
 L("Meanwhile, Apple was sitting on about seventy-six billion.", "Meanwhile, Apple had about *$76* *billion!*", "🍎", "$76B", "APPLE"),
 L("A few days later, the debt limit was raised, and the cash flowed again.", "A few days later, the limit was *raised.*", "✅", "RAISED", "DEBT LIMIT"),
])
ch("WOMBATS POOP CUBES", "cartoon Australian bush with eucalyptus trees, red dirt path, rocks", [
 L("Number fifteen. Wombats poop cubes.", "#15: *Wombats* poop *cubes.*", "🟫", "#15", "CUBE POOP"),
 L("Their guts have stretchy and stiff sections, which squeeze it into corners.", "Stiff and stretchy gut walls squeeze it into *corners.*", "🧊", "CUBES", "SHAPED IN THE GUT"),
 L("One wombat can make around a hundred of them in a single night.", "One wombat can make about *100* in a night!", "🌙", "≈ 100", "PER NIGHT"),
 L("They stack them on rocks and logs to mark their territory.", "They leave them on *rocks* and *logs* to mark their turf.", "🪨", "MINE!", "TERRITORY"),
 L("And cubes don't roll away. Genius.", "And cubes *don't* *roll* away. Genius.", "😎", "GENIUS", "NO ROLLING"),
])
ch("OTTERS HOLD HANDS", "cartoon calm sea bay with kelp forest, rocky shore, sunset sky", [
 L("Number sixteen. Sea otters hold hands while they sleep.", "#16: *Sea* *otters* hold *hands* while they sleep!", "🦦", "#16", "HOLDING HANDS"),
 L("They sleep floating on their backs, so they hold on to each other to stay together.", "They sleep floating, so they hold on to *stay* *together.*", "🤝", "TOGETHER", "NO DRIFTING"),
 L("Sometimes they wrap themselves in kelp, like a seaweed blanket.", "They also wrap up in *kelp*, like a *seaweed* *blanket.*", "🌿", "KELP", "BLANKET"),
 L("A group of floating otters is called a raft.", "A group of floating otters is called a *raft!*", "🛶", "RAFT", "GROUP NAME"),
 L("And they have the thickest fur of any animal. Around a million hairs per square inch.", "Thickest fur of any animal: about *1* *million* hairs per square inch!", "🧥", "1,000,000", "HAIRS / SQ INCH"),
])
ch("NINTENDO vs THE OTTOMANS", "cartoon old Japanese street with wooden shops and paper lanterns, cherry blossom trees", [
 L("Number seventeen. Nintendo is older than the end of the Ottoman Empire.", "#17: *Nintendo* is older than the *end* of the Ottoman Empire!", "🎮", "#17", "NINTENDO"),
 L("Nintendo was founded in Japan in eighteen eighty-nine.", "Nintendo was founded in Japan in *1889.*", "🃏", "1889", "FOUNDED"),
 L("Back then, it made playing cards, not video games.", "Back then it made *playing* *cards*, not games.", "🎴", "CARDS", "NOT GAMES"),
 L("The Ottoman Empire didn't end until nineteen twenty-two.", "The Ottoman Empire didn't end until *1922.*", "🕌", "1922", "OTTOMANS END"),
 L("So Nintendo has been around for over thirty years longer than the empire!", "Nintendo was already *33* *years* old by then!", "🍄", "33", "YEARS EARLIER"),
])
ch("TALLER IN THE MORNING", "cartoon bright bedroom in the morning, bed, window with sunrise", [
 L("Number eighteen. You're taller in the morning than at night.", "#18: You're *taller* in the *morning!*", "🛏️", "#18", "TALLER IN THE MORNING"),
 L("Between your spine bones are squishy discs, a bit like cushions.", "Between your spine bones are squishy *discs*, like cushions.", "🦴", "DISCS", "SPINE CUSHIONS"),
 L("All day, gravity squeezes them, and you shrink a little.", "All day, *gravity* squeezes them and you *shrink.*", "⬇️", "SQUEEZE", "ALL DAY"),
 L("At night they soak back up, so you wake up about a centimeter taller.", "At night they recover: you wake up about *1* *cm* taller!", "📏", "≈ 1 CM", "TALLER"),
 L("Astronauts in space can grow a few centimeters, until they come back down.", "In space, *astronauts* grow a few cm!", "👨‍🚀", "+ A FEW CM", "IN SPACE"),
])
ch("A CLOUD WEIGHS 500 TONNES", "cartoon sunny countryside with green fields and big fluffy white clouds", [
 L("Number nineteen. A fluffy cloud can weigh about five hundred tonnes.", "#19: A fluffy cloud can weigh about *500* *tonnes!*", "☁️", "#19", "HEAVY CLOUDS"),
 L("A normal puffy cloud holds around half a gram of water in every cubic meter.", "About *half* *a* *gram* of water in every cubic meter.", "💧", "0.5 G", "PER CUBIC METER"),
 L("But it's huge. About a cubic kilometer of air.", "But it's *huge*: about a *cubic* *kilometer.*", "📦", "1 KM³", "OF CLOUD"),
 L("Add it all up, and that's roughly the weight of a hundred elephants.", "That's roughly *100* *elephants* floating above you!", "🐘", "≈ 100", "ELEPHANTS"),
 L("It floats because the drops are tiny and spread out, held up by rising air.", "It floats because the drops are *tiny* and held up by rising air.", "🎈", "TINY DROPS", "RISING AIR"),
])
ch("SATURN WOULD FLOAT", "cartoon outer space with colorful planets and stars, purple nebula", [
 L("And number twenty. Saturn would float in water.", "#20: *Saturn* would *float* in water!", "🪐", "#20", "SATURN FLOATS"),
 L("It's huge, but it's mostly made of hydrogen and helium gas.", "It's huge, but mostly *hydrogen* and *helium.*", "🎈", "GAS", "H + He"),
 L("On average, Saturn is less dense than water. About seventy percent as dense.", "It's *less* *dense* than water: about *70%.*", "💧", "0.69", "× WATER"),
 L("So in a big enough bathtub, it would bob on top.", "So in a big enough *bathtub*, it would *bob* on top!", "🛁", "BLOOP", "IT FLOATS"),
 L("You'd just need a bathtub bigger than Saturn. Good luck with that.", "You'd just need a tub *bigger* *than* *Saturn.*", "😅", "GOOD LUCK", "FINDING A TUB"),
])
ch("OUTRO", "cartoon colorful library with tall bookshelves, globe, telescope, warm light", [
 L("So, how many did you already know? Tell me your score in the comments!", "How many did you know? Tell me your *score* in the comments!", "💬", "? / 20", "YOUR SCORE"),
 L("And subscribe to Stick Facts, for more facts that sound fake, but aren't!", "*Subscribe* for more facts that sound fake, but *aren't!*", "🔔", "SUBSCRIBE", "STICK FACTS"),
])
