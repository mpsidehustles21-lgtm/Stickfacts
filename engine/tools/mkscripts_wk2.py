# Writes script.json for the 26-31 Dec batch (voice D, hype style). *word* = starred caption word.
import json, os, re
P = lambda say, pause=0.12: {"say": re.sub(r"\*", "", say), "cap": say, "pause": pause}
FOLLOW_A = "Send this to someone who'd love it, and follow for a *weird* animal every day!"
V = {
"2026-12-26-am-vampire-squid": ("mystery", [
 "The vampire squid is the creepiest name in the ocean... and it's *not* even a squid.",
 "Number *one*: it's not a squid, and it's not an octopus. It's the *last* of its own ancient group.",
 "Number *two*: it doesn't drink blood. It eats *marine* *snow*: drifting flakes of dead stuff, glued together with slime.",
 "Number *three*: it lives where there's almost *no* *oxygen*, hundreds of metres down, where most hunters can't follow.",
 "Number *four*: when it's scared, it flips its webbed arms *inside* *out* and hides under them, like a spiky cloak.",
 "And number *five*: its scientific name means... *vampire* *squid* *from* *hell*.",
 "Which one got you? " + FOLLOW_A]),
"2026-12-26-mid-seizure": ("chill", [
 "If someone has a *seizure* in front of you... here's exactly what to do.",
 "First, *time* it. Then move anything *hard* or sharp out of the way, and cushion their *head*.",
 "Don't hold them *down*, and never put anything in their *mouth*.",
 "When the shaking stops, roll them gently onto their *side*, and stay with them until they're fully awake.",
 "If it lasts more than *five* minutes, or they're hurt, call an *ambulance*.",
 "Would you have known what to do? Send this to someone, it could help one day, and follow for a useful fact every day!"]),
"2026-12-26-pm-acacia": ("mystery", [
 "Some trees can *warn* each other when they're being eaten.",
 "When a giraffe starts munching an acacia, the tree pumps bitter *tannins* into its leaves.",
 "And it releases a gas, *ethylene*, that drifts on the wind to the trees nearby.",
 "Those trees start making *bitter* leaves too... before the giraffe even gets there!",
 "So giraffes often walk *into* the wind, to reach trees that haven't got the message yet.",
 "Did you know trees could do this? Follow for a weird fact every day!"]),
"2026-12-27-am-greenland-shark": ("mystery", [
 "This shark could be *older* than your country.",
 "Number *one*: Greenland sharks may live around *four* *hundred* years, the longest-living animal with a backbone we know of.",
 "Number *two*: they grow about *one* *centimetre* a year, and only become adults at around *one* *hundred* *and* *fifty*.",
 "Number *three*: they cruise *slower* than you walk, so slowly they barely seem to move.",
 "Number *four*: many have a little parasite hanging off their *eyes*, and they hunt anyway.",
 "And number *five*: their meat is *toxic* when fresh. In Iceland, people ferment it for months and eat it as a *delicacy*.",
 "Which one got you? " + FOLLOW_A]),
"2026-12-27-mid-crying-nose": ("upbeat", [
 "Ever wonder why your nose *runs* when you cry?",
 "Your eyes make tears *all* the time, and they drain away through tiny *holes* in the corners of your eyelids.",
 "Those holes lead into a duct that empties straight into your *nose*.",
 "So when you cry, there's too much to drain, and the extra comes out of your *nose*!",
 "Basically... your nose is *crying* too.",
 "Did you know that? Send this to a friend who cries at films, and follow for a weird fact every day!"]),
"2026-12-27-pm-curie": ("chill", [
 "Marie Curie's notebooks are *still* radioactive, more than a hundred years later.",
 "She won *two* Nobel Prizes, in physics and in chemistry, the only person ever to win in two different sciences.",
 "She worked with radium and polonium, often with *no* protection at all.",
 "Today her notebooks are kept in *lead*-lined boxes, and visitors may have to sign a waiver to see them!",
 "Would you sign it? Follow for a weird fact every day!"]),
"2026-12-28-am-mantis-shrimp": ("upbeat", [
 "The mantis shrimp has the most *powerful* punch in the ocean.",
 "Number *one*: its club strikes at around *eighty* kilometres an hour, faster than you can blink.",
 "Number *two*: the punch is so fast, it makes the water *boil* into a bubble that collapses with a flash of light and a second hit.",
 "Number *three*: big ones can crack *aquarium* glass, so some are kept in plastic tanks.",
 "Number *four*: it has up to *sixteen* kinds of colour sensors in its eyes. You have *three*.",
 "And number *five*: despite all that, it's actually *worse* than you at telling similar colours apart!",
 "Which one got you? " + FOLLOW_A]),
"2026-12-28-mid-two-minute": ("upbeat", [
 "Here's a rule that kills *procrastination*: the two-minute rule.",
 "If a task takes less than *two* *minutes*, do it right now.",
 "Reply to that message. Put that cup in the dishwasher. Hang up that *coat*.",
 "Tiny jobs pile up into a mountain that *feels* huge, but it's just lots of two-minute jobs.",
 "Start now: what's one thing you could finish in *two* *minutes*? Follow for a smart fact every day!"]),
"2026-12-28-pm-honey": ("mystery", [
 "Honey basically *never* goes off.",
 "Archaeologists have found pots of honey in *ancient* *Egyptian* tombs, thousands of years old.",
 "Honey is so low in *water*, and so acidic, that bacteria can't survive in it.",
 "Bees even fan it with their *wings* to dry it out, then seal it with wax.",
 "If yours goes hard, it's just *crystals*. Warm it gently and it's fine.",
 "Did you know this? Follow for a weird fact every day!"]),
"2026-12-29-am-crows": ("mystery", [
 "Crows can remember your *face*... and hold a grudge for years.",
 "Number *one*: scientists in Seattle wore a *mask* while catching crows. Years later, crows still scolded anyone wearing it.",
 "Number *two*: crows that were never caught joined in too. They *taught* each other who to hate.",
 "Number *three*: they make and use *tools*, like bending sticks into hooks to fish out food.",
 "Number *four*: they gather around a *dead* crow, probably to learn what danger is nearby.",
 "And number *five*: some crows have been seen leaving little *gifts* for people who feed them.",
 "Be nice to crows. " + FOLLOW_A]),
"2026-12-29-mid-burns": ("chill", [
 "If you *burn* yourself, here's the one thing to do.",
 "Hold it under *cool* running water for a full *twenty* minutes.",
 "Not *ice*. Not butter. Not toothpaste. Just cool running water.",
 "Take off rings or watches near the burn, then cover it loosely with *cling* *film*.",
 "If it's big, deep, or on the face or hands, get *medical* help.",
 "Did you know it was twenty minutes? Send this to someone, and follow for a useful fact every day!"]),
"2026-12-29-pm-bananas": ("upbeat", [
 "Bananas are *berries*... and strawberries *aren't*.",
 "To a botanist, a berry is a fruit that grows from *one* flower, with the seeds *inside*.",
 "Bananas, grapes, tomatoes... even *avocados*: all berries.",
 "Strawberries wear their seeds on the *outside*, so they don't count!",
 "Botany is *chaos*. Did you know this? Follow for a weird fact every day!"]),
"2026-12-30-am-axolotl": ("upbeat", [
 "The axolotl can regrow almost *anything*.",
 "Number *one*: lose a leg? It grows back. Bones, muscles, nerves, the lot, with *no* scar.",
 "Number *two*: it can even repair parts of its *heart*, its *spinal* *cord* and its *brain*.",
 "Number *three*: it stays a *baby* its whole life. Those frilly things on its head are gills.",
 "Number *four*: its name comes from *Xolotl*, an Aztec god said to have turned into one to escape.",
 "And number *five*: there are millions in fish tanks, but in the wild it's *critically* *endangered*.",
 "Which one got you? " + FOLLOW_A]),
"2026-12-30-mid-choking": ("chill", [
 "If an adult is *choking* and can't speak or cough... do this.",
 "Lean them forward, and give up to *five* sharp *back* *blows* between the shoulder blades.",
 "Still stuck? Stand behind them and give up to *five* *abdominal* *thrusts*: pull sharply inwards and upwards.",
 "Keep switching, and if it doesn't clear, call an *ambulance* straight away.",
 "Would you have known? Send this to someone, it could save a life, and follow for a useful fact every day!"]),
"2026-12-30-pm-hum": ("upbeat", [
 "You *can't* hum with your nose pinched... try it right now.",
 "Close your mouth, pinch your nose, and *hum*.",
 "It stops in a second or two, *doesn't* it?",
 "Humming pushes air out through your *nose*. Block it, and the air has nowhere to go!",
 "Did you just try it? Be honest, and follow for a weird fact every day!"]),
"2026-12-31-am-tardigrade": ("mystery", [
 "This tiny animal *survived* open space.",
 "Number *one*: tardigrades, or water bears, are about *half* a *millimetre* long, with eight chubby legs.",
 "Number *two*: in 2007 scientists sent some into *space*, outside the spacecraft, for *ten* days. Many survived.",
 "Number *three*: they can dry out into a little ball called a *tun*, and come back to life when you add water.",
 "Number *four*: they've survived lab tests close to *absolute* *zero*, and doses of radiation that would kill us.",
 "And number *five*: they live almost *everywhere*, even in the moss outside your house.",
 "Which one got you? " + FOLLOW_A]),
"2026-12-31-mid-habit-stack": ("upbeat", [
 "The easiest way to keep a New Year's *resolution*: habit stacking.",
 "Tie your new habit to something you *already* do every day.",
 "After I pour my coffee, I'll do *ten* *push-ups*. After I brush my teeth, I'll read *one* *page*.",
 "Your old habit becomes the *reminder*, so you don't need willpower to remember.",
 "What will you stack first? Follow for a smart fact every day!"]),
"2026-12-31-pm-new-year": ("upbeat", [
 "New Year happens over about *twenty-six* hours, not one night.",
 "Kiribati's Line Islands, in the Pacific, are the *first* place to hit midnight.",
 "American Samoa, not far away, is among the *last* inhabited places, about a *day* later.",
 "And tiny uninhabited Baker Island is *last* of all.",
 "So someone, somewhere, is celebrating for over a *day*! Happy New Year, and follow for a weird fact every day!"]),
}
moods = {}
for slug, (mood, lines) in V.items():
    os.makedirs(slug, exist_ok=True)
    L = [P(x) for x in lines]; L[-1].pop("pause")
    json.dump({"mood": mood, "seed": abs(hash(slug)) % 50, "music_vol": 0.11, "lines": L}, open(f"{slug}/script.json", "w"), indent=1, ensure_ascii=False)
print(len(V), "scripts")
