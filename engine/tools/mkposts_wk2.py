# Writes posts/*.json for the 26-31 Dec batch (run from repo root after the videos exist).
import json, os
CTA = " Follow for more Stick Facts! More on YouTube: The Stick Fact TV (link in bio) "
P = [
# (slug, UTC time, slot, title, caption body, hashtags, tags, note)
("2026-12-26-am-vampire-squid","2026-12-26T03:50:00Z","am03","The Vampire Squid Isn't Even a Squid",
 "It's not a squid, not an octopus, it eats 'marine snow', and its scientific name means 'vampire squid from hell'. Which fact got you? 🦑","#weirdanimalfacts #deepsea #animals #stickfacts",["weird animal facts","vampire squid","deep sea","ocean facts","stick facts"],"Weird Animal Fact #2, length test 42 s"),
("2026-12-26-mid-seizure","2026-12-26T09:20:00Z","mid09","If Someone Has a Seizure, Do This",
 "Time it, clear the space, cushion the head. Don't hold them down, nothing in the mouth. Side position after, ambulance if over 5 minutes. Would you have known? 🧠","#firstaid #lifehacks #health #stickfacts",["seizure first aid","first aid","what to do","health tips","stick facts"],"useful, 30 s"),
("2026-12-26-pm-holland-drinks","2026-12-26T15:20:00Z","pm15","An Actor Snuck His Own Drinks Into His Superhero Movie",
 "Tom Holland co-founded an alcohol-free beer company. During reshoots, he noticed his own alcohol-free beer wasn't on the shop shelves... so his brother went to the supermarket and they went straight on set. Not a paid deal. Would you have spotted it? 🍺","#movies #eastereggs #behindthescenes #stickfacts",["tom holland","movie easter eggs","behind the scenes","film facts","stick facts"],"wow, topical"),
("2026-12-27-am-greenland-shark","2026-12-27T04:10:00Z","am04","This Shark Could Be 400 Years Old",
 "Greenland sharks may live around 400 years, grow 1 cm a year, become adults at ~150, and their meat is toxic unless fermented. Which one got you? 🦈","#weirdanimalfacts #sharks #ocean #stickfacts",["weird animal facts","greenland shark","oldest animal","shark facts","stick facts"],"Weird Animal Fact #3, length test"),
("2026-12-27-mid-crying-nose","2026-12-27T09:40:00Z","mid09","Why Your Nose Runs When You Cry",
 "Tears drain through tiny holes in your eyelids, down a duct, straight into your nose. Too many tears = runny nose. Your nose is literally crying 😭","#humanbody #science #didyouknow #stickfacts",["why does your nose run when you cry","human body facts","tears","stick facts"],"useful/body"),
("2026-12-27-pm-curie","2026-12-27T15:10:00Z","pm15","Marie Curie's Notebooks Are Still Radioactive",
 "Two Nobel Prizes in two different sciences, years of work with radium, and her notebooks are still kept in lead-lined boxes today. Would you sign the waiver? ☢️","#history #science #mariecurie #stickfacts",["marie curie","radioactive notebooks","history facts","science facts","stick facts"],"wow/history"),
("2026-12-28-am-mantis-shrimp","2026-12-28T03:35:00Z","am03","The Strongest Punch in the Ocean",
 "The mantis shrimp punches at ~80 km/h, makes the water 'boil', cracks aquarium glass, and has up to 16 colour sensors in its eyes. Which one got you? 🦐","#weirdanimalfacts #mantisshrimp #ocean #stickfacts",["weird animal facts","mantis shrimp","strongest punch","ocean facts","stick facts"],"Weird Animal Fact #4, length test"),
("2026-12-28-mid-two-minute","2026-12-28T09:05:00Z","mid09","The 2-Minute Rule Kills Procrastination",
 "If it takes less than 2 minutes, do it now. Tiny jobs pile up into a mountain that feels huge. What's one thing you could finish in 2 minutes? ⏱️","#productivity #lifehacks #motivation #stickfacts",["two minute rule","procrastination","productivity tips","stick facts"],"useful"),
("2026-12-28-pm-acacia","2026-12-28T14:35:00Z","pm14","These Trees Warn Each Other When Giraffes Attack",
 "Acacias make their leaves bitter when a giraffe eats them, and send a warning gas to nearby trees. So giraffes walk into the wind. Did you know trees could do this? 🦒","#nature #plants #giraffe #stickfacts",["acacia trees","trees talk","giraffe facts","nature facts","stick facts"],"wow/nature"),
("2026-12-29-am-crows","2026-12-29T04:00:00Z","am04","Crows Never Forget Your Face",
 "Crows remember faces for years, teach each other who to hate, make tools, hold 'funerals', and some leave gifts for people who feed them. Be nice to crows 🐦‍⬛","#weirdanimalfacts #crows #birds #stickfacts",["weird animal facts","crows remember faces","smart birds","stick facts"],"Weird Animal Fact #5, length test"),
("2026-12-29-mid-burns","2026-12-29T09:30:00Z","mid09","Burned Yourself? Do This, Not Ice",
 "Cool running water for a full 20 minutes. No ice, butter or toothpaste. Rings off, cover loosely with cling film, and get help if it's big, deep, or on the face or hands. Did you know it was 20 minutes? 🔥","#firstaid #lifehacks #safety #stickfacts",["burn first aid","what to do for a burn","first aid tips","stick facts"],"useful"),
("2026-12-29-pm-bananas","2026-12-29T15:00:00Z","pm15","Bananas Are Berries. Strawberries Aren't.",
 "To a botanist, a berry grows from one flower with seeds inside. Bananas, grapes, tomatoes, avocados: berries. Strawberries? Seeds outside, disqualified 🍓","#food #science #didyouknow #stickfacts",["bananas are berries","strawberries","food facts","botany","stick facts"],"wow/food"),
("2026-12-30-am-axolotl","2026-12-30T03:45:00Z","am03","This Animal Regrows Almost Anything",
 "The axolotl regrows legs, parts of its heart, spinal cord and brain, stays a baby forever, and is critically endangered in the wild. Which one got you? 🦎","#weirdanimalfacts #axolotl #animals #stickfacts",["weird animal facts","axolotl","regeneration","stick facts"],"Weird Animal Fact #6, length test"),
("2026-12-30-mid-choking","2026-12-30T09:15:00Z","mid09","Someone's Choking? Do This",
 "Adult can't speak or cough: lean them forward, up to 5 back blows, then up to 5 abdominal thrusts. Keep switching and call an ambulance if it doesn't clear. Send this to someone 🙏","#firstaid #lifesaving #safety #stickfacts",["choking first aid","back blows","abdominal thrusts","first aid","stick facts"],"useful"),
("2026-12-30-pm-hum","2026-12-30T14:50:00Z","pm14","You Can't Hum With Your Nose Pinched",
 "Mouth closed, pinch your nose, hum. It stops, doesn't it? Humming pushes air out of your nose, so block it and the air has nowhere to go. Did you just try it? 😂","#humanbody #tryit #didyouknow #stickfacts",["hum with nose pinched","try this","human body facts","stick facts"],"wow/try-it"),
("2026-12-31-am-tardigrade","2026-12-31T04:05:00Z","am04","This Tiny Animal Survived Space",
 "Tardigrades are half a millimetre long, survived 10 days outside a spacecraft, come back to life with water, and might live in the moss outside your house. Which one got you? 🐻","#weirdanimalfacts #tardigrade #space #stickfacts",["weird animal facts","tardigrade","water bear","survived space","stick facts"],"Weird Animal Fact #7, length test (last day)"),
("2026-12-31-mid-habit-stack","2026-12-31T09:40:00Z","mid09","The Easiest Way to Keep Your New Year's Resolution",
 "Habit stacking: tie the new habit to something you already do. After I pour my coffee, 10 push-ups. After I brush my teeth, 1 page. What will you stack first? ✅","#newyear #habits #selfimprovement #stickfacts",["new years resolution","habit stacking","habits","stick facts"],"useful, NYE"),
("2026-12-31-pm-new-year","2026-12-31T15:10:00Z","pm15","New Year Lasts 26 Hours",
 "Kiribati's Line Islands hit midnight first, American Samoa is among the last inhabited places about a day later, and empty Baker Island is last of all. Happy New Year! 🎆","#newyear #geography #didyouknow #stickfacts",["new year time zones","first country new year","geography facts","stick facts"],"wow, NYE"),
]
for slug, tm, slot, title, body, hs, tags, note in P:
    assert os.path.exists(f"videos/{slug}.mp4"), slug
    d = {"video": f"videos/{slug}.mp4", "title": title, "caption": body + CTA + hs, "tags": tags,
         "platforms": ["youtube", "instagram", "tiktok"], "time": tm, "slot": slot, "note": note}
    json.dump(d, open(f"posts/{slug}.json", "w"), indent=1, ensure_ascii=False)
print(len(P), "posts")
