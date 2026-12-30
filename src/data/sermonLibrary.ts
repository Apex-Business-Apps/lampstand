import { YEAR_SERMONS } from './year';
import type { Sermon, ScripturePassage, ToneStyle } from '@/types';

type SermonDraft = {
  title: string;
  reflection: string;
  relevance: string;
  prayer: string;
};

export const TONE_SUFFIX: Record<ToneStyle, string> = {
  gentle: 'Read this passage slowly. Its weight is not meant to crush you, but to steady you.',
  balanced: 'The passage is not a slogan. It is a claim about reality, and it asks to be trusted in ordinary life.',
  traditional: 'The Church has received this kind of word by praying it, keeping it, and allowing it to correct the heart over time.',
};

const SERMON_LIBRARY: Record<string, SermonDraft> = {
  'john-14-27': {
    title: 'Peace on the Night Before Trouble',
    reflection: `John 14:27 belongs to the farewell words of Jesus. He speaks peace while betrayal, fear, and death are already pressing in. That matters. The peace he gives is not the calm that appears after every threat disappears. It is a gift placed inside the room before the disciples know how badly they will need it. Jesus names the heart honestly, troubled and afraid, then gives something deeper than reassurance.

This peace is not numbness. It does not ask the soul to pretend. It teaches the soul where to rest when circumstances refuse to become simple. ${TONE_SUFFIX.balanced}`,
    relevance: `This matters today because many people live with a low-grade alarm running underneath everything. News, bills, family pressure, health concerns, grief, and the constant demand to be available can train the heart to treat anxiety as wisdom. John 14:27 interrupts that training.

The practical invitation is not to manufacture serenity. It is to receive Christ's peace as a truer voice than panic. A faithful response may be very small: pause before reacting, breathe before answering, pray before spiraling, and refuse to let fear become the author of the next decision.`,
    prayer: `Lord Jesus, give me the peace you promised, not a thin calm that depends on everything going well, but your own peace. When my heart is troubled, teach it where to rest. Amen.`,
  },
  'psalm-23-1-4': {
    title: 'Led Through the Valley, Not Abandoned in It',
    reflection: `Psalm 23 is often treated like a soft image, but its comfort has muscle. The shepherd provides, restores, guides, protects, and stays close when the landscape turns dangerous. The psalm does not deny the valley. It names it, then refuses to let the valley have the final word. The rod and staff are not decoration. They are signs that guidance and protection are active, even when the sheep cannot see the whole terrain.

The center of the passage is not that life becomes gentle. The center is that the Lord remains present and attentive in terrain that is not gentle.`,
    relevance: `This matters today because exhaustion can make a person believe they must be their own shepherd. They must plan every path, defend every opening, anticipate every threat, and restore their own soul by force. Psalm 23 tells a better truth.

A faithful response is to stop confusing vigilance with faithfulness. There is work to do, but there is also being led. There are decisions to make, but there is also provision. The next step may be to ask where restoration is actually being offered, then accept it without shame.`,
    prayer: `Lord, shepherd me where I cannot shepherd myself. Restore what I have spent. Guide what I cannot untangle. Stay close in the valley, and make me brave enough to follow. Amen.`,
  },
  'matt-11-28-30': {
    title: 'The Yoke That Gives Rest',
    reflection: `Matthew 11:28-30 is not a vague invitation to relax. Jesus speaks to people worn down by burdens, including the religious weight of trying to prove themselves acceptable. A yoke is an image of being joined to a way of life. Jesus does not offer a life with no obedience. He offers an obedience shaped by his own heart, gentle and humble, where the soul is not crushed by performance.

The rest here is not laziness. It is the relief of belonging to a Master who does not exploit the weary.`,
    relevance: `This matters today because many people are tired in a way sleep alone cannot repair. They are tired of measuring up, explaining themselves, optimizing everything, carrying family expectations, spiritual pressure, financial anxiety, and private guilt. This passage does not shame that tiredness. It calls it by name.

The practical invitation is to notice which burdens were never given by Christ. Some responsibilities are real. Some are inherited fear. Some are pride disguised as duty. Rest begins when the false yokes are named and the person returns to the one voice that is gentle enough to be trusted.`,
    prayer: `Jesus, I bring you the burdens that have made my soul tired. Teach me your way. Remove what is false, strengthen what is faithful, and give me the rest only you can give. Amen.`,
  },
  'phil-4-6-7': {
    title: 'Peace That Guards the Inner Room',
    reflection: `Philippians 4:6-7 does not treat anxiety like a character flaw. Paul writes to a community that knows pressure, conflict, and uncertainty. He gives them a pattern: bring everything to God by prayer and petition, with thanksgiving. Thanksgiving does not erase need. It keeps need from becoming the only thing the heart can see.

The promise is striking: peace will guard the heart and mind. Not explain everything. Guard. The image is protective. God places a sentry around the inner life when circumstances remain unresolved.`,
    relevance: `This matters today because anxiety often turns the mind into a courtroom where every fear gets to argue all night. The passage gives the heart somewhere else to send the case. It does not say, worry about nothing because nothing matters. It says, bring everything because God is near enough to receive it.

A faithful response is concrete: name the request, name one grace already present, and leave both before God. The peace may come before the answer. That does not make it imaginary. It makes it grace.`,
    prayer: `God of peace, take what keeps circling in my mind. Receive my requests, restore my gratitude, and guard the places in me that fear has been trying to occupy. Amen.`,
  },
  'isaiah-41-10': {
    title: 'Held by the Right Hand of God',
    reflection: `Isaiah 41:10 speaks to a frightened people who need more than encouragement. The passage piles up promises: I am with you, I am your God, I will strengthen you, I will help you, I will uphold you. The repetition matters. Fear repeats itself, so God answers with repeated presence.

This is not positive thinking. It is covenant language. The reason not to fear is not that the threat is fake. The reason is that God has bound himself to his people and does not withdraw when they become weak.`,
    relevance: `This matters today because fear often isolates. It tells a person they must become stronger before they can be helped, steadier before they can pray, clearer before they can move. Isaiah reverses that order. God strengthens the weak. God helps the one who needs help. God upholds before collapse becomes the whole story.

The practical invitation is to stop treating weakness as disqualification. A simple prayer, a call for help, a slower decision, a refusal to panic, these can become acts of faith when they rest on the promise that God is near.`,
    prayer: `Lord, I am not as strong as I want to be. Strengthen me. Help me. Uphold me. Let your presence be louder than the fear that keeps repeating itself. Amen.`,
  },
  'rom-8-28': {
    title: 'Good Without Denial',
    reflection: `Romans 8:28 is often flattened into a quick answer, but Paul places it inside a chapter full of suffering, groaning, waiting, weakness, and hope. The verse does not say all things are good. It says God works in all things for good for those who love him. That difference protects the wounded from cheap comfort.

The good in Romans 8 is not mere convenience. It is conformity to Christ, endurance in hope, and the final assurance that suffering does not get the last word over God's purpose.`,
    relevance: `This matters today because people often reach for this verse at the worst possible moment and use it too quickly. Used badly, it can silence grief. Used faithfully, it gives grief somewhere to stand.

The practical invitation is patience. Do not call evil good. Do not rush pain into a lesson. But do not surrender the story to chaos either. Faith can say, this hurts, this is not how it should be, and still God is not absent from the ruins. That is not denial. That is hope with its eyes open.`,
    prayer: `Father, keep me from cheap answers. Teach me to trust your purpose without pretending pain is good. Work in what I cannot repair, and hold me in hope. Amen.`,
  },
  'psalm-46-10': {
    title: 'Stillness in a Shaking World',
    reflection: `Psalm 46:10 is often quoted as a private calming verse, but the psalm itself is full of upheaval. Earth gives way, waters roar, nations rage, kingdoms totter. Into that noise comes the command to be still and know that God is God. The stillness is not passivity. It is the surrender of the illusion that panic keeps the world together.

This verse does not ask a person to become indifferent. It asks them to stop mistaking frantic control for faith. God is exalted before the storm obeys.`,
    relevance: `This matters today because acceleration has become a spiritual pressure. Faster replies, faster outrage, faster decisions, faster fear. The soul can begin to believe that if it stops moving, everything will collapse. Psalm 46 tells the truth: God is not held up by our nervous energy.

A faithful response may be one deliberate pause. Put the phone down. Let silence expose the fear beneath the noise. Say the verse slowly, not to escape responsibility, but to return responsibility to its proper size before God.`,
    prayer: `God, quiet the panic that pretends to protect me. Teach me stillness that is brave, not numb. Be God in the places I cannot control. Amen.`,
  },
  'jer-29-11': {
    title: 'Hope Written to Exiles',
    reflection: `Jeremiah 29:11 was first spoken to people in exile, not to people receiving an instant rescue. The wider letter tells them to build houses, plant gardens, seek the welfare of the city, and live faithfully in a place they did not choose. That context gives the promise its depth. God knows his thoughts toward them, but the people still have to live through a long obedience.

The hope is not escape from time. It is God's faithful purpose inside time, even when the setting is unwanted and the wait is longer than anyone hoped.`,
    relevance: `This matters today because this verse is often treated like a guarantee of quick success. The real promise is stronger and more sobering. God can give a future and a hope without pretending the present is easy.

A faithful response is to build in the meantime. Make the phone call. Keep the discipline. Repair what can be repaired. Plant something good where you are, even if where you are is not where you wanted to be. Hope is not waiting with empty hands. It is faithfulness while God carries the horizon.`,
    prayer: `Lord, give me hope that can survive a long wait. Help me live faithfully where I am, not only where I wish I were. Hold my future in your hands. Amen.`,
  },
  'psalm-34-18': {
    title: 'Near to the Brokenhearted',
    reflection: `Psalm 34:18 gives one of Scripture's clearest answers to crushedness: nearness. It does not say the brokenhearted are embarrassing, spiritually deficient, or too much to bear. It says the Lord is near. That is not a small promise. When a spirit is crushed, distance can feel like the deepest wound. God answers that wound with presence.

The passage also refuses to romanticize pain. The crushed spirit needs saving, not a lecture. The Lord's closeness is compassionate and active.`,
    relevance: `This matters today because people often hide their grief until it becomes presentable. They wait to pray until they can sound composed. They wait to be honest until they can control the shape of the story. Psalm 34:18 gives permission to come broken.

A faithful response may be to stop editing the prayer. Say the truth plainly. Ask for nearness before answers. Let one trustworthy person know the heart is not okay. God does not move away from brokenhearted people. The passage says he moves close.`,
    prayer: `Lord, be close to the places in me that are broken. Save what feels crushed. I do not need to sound strong before you. I need your nearness. Amen.`,
  },
  '1-cor-13-4-7': {
    title: 'Love That Refuses to Perform',
    reflection: `First Corinthians 13 is not merely a wedding reading. Paul places it in the middle of a divided church arguing over status, gifts, knowledge, and spiritual importance. That context sharpens every line. Love is patient and kind because the community has become impatient and competitive. Love does not boast because the church has been using spiritual gifts as a stage.

Paul is not defining sentiment. He is describing the shape of Christlike life when ego has been dethroned. Love becomes the test of whether power, knowledge, and devotion are actually holy.`,
    relevance: `This matters today because people can use talent, conviction, competence, even religion, without love. The result may look impressive and still wound everyone nearby. This passage asks harder questions than whether someone means well. It asks whether their presence is patient, kind, truthful, enduring, and free from self-display.

A faithful response is to test one relationship honestly. Where am I keeping score? Where am I performing goodness? Where does truth need kindness, and where does kindness need truth? Love is not weakness. It is strength submitted to God.`,
    prayer: `Lord, teach me love that is patient, truthful, and free from performance. Dethrone my ego where it hides inside good intentions. Make my strength safe for others. Amen.`,
  },
  'prov-3-5-6': {
    title: 'Trust Beyond Self-Reliance',
    reflection: `Proverbs 3:5-6 does not insult the mind. It challenges the proud heart that treats its own understanding as final. Wisdom begins when the whole self leans on the Lord, not when thinking stops. To acknowledge God in all your ways is to bring decisions, habits, motives, and fears under his gaze.

The promise of straight paths is not a guarantee that every step will feel obvious. It is the assurance that life becomes rightly ordered when trust is placed where it belongs. God is not an accessory to the plan. He is the ground beneath it.`,
    relevance: `This matters today because self-reliance is often praised until it becomes a prison. A person can be capable, strategic, disciplined, and still be trapped inside their own perspective. Proverbs names the limit without humiliating the person who has reached it.

A faithful response is to invite God into the decision before the decision hardens. Ask what fear is pushing, what pride is protecting, and what obedience would look like if control were not the highest value. Trust is not anti-intelligence. It is intelligence humbled before God.`,
    prayer: `Lord, I bring you my plans, my reasoning, and my blind spots. Teach me to trust you with my whole heart. Make straight what I cannot straighten alone. Amen.`,
  },
  'matt-5-14-16': {
    title: 'Light Placed Where It Can Serve',
    reflection: `Matthew 5:14-16 comes immediately after the Beatitudes, so the light Jesus names is not celebrity brightness or religious performance. It is the visible life of people shaped by mercy, meekness, purity of heart, peacemaking, and courage under pressure. A city on a hill cannot pretend to be invisible. A lamp is not lit so it can hide under a basket. Light is given for the sake of the house.

The final aim is important: good works are seen, but the Father is glorified. The disciple is visible, but not as the destination. The life points beyond itself.`,
    relevance: `This matters today because visibility is often confused with self-promotion. Jesus gives a different vision. Hiddenness is not always humility, and exposure is not always vanity. The question is whether the light serves.

A faithful response is to make goodness concrete enough to help someone else. Tell the truth without cruelty. Do the unseen task. Protect the vulnerable. Create warmth in a room that has gone cold. The passage does not call the disciple to glow for attention. It calls the disciple to be placed where the light can bless the house and direct praise to God.`,
    prayer: `Father, make my life useful light. Keep me from hiding out of fear and from shining for applause. Let my words and works serve others and point back to you. Amen.`,
  },
  'lam-3-22-23': {
    title: 'Mercy That Outlasts the Night',
    reflection: `Lamentations was written in the ruins of a destroyed city. The writer is not sitting in a comfortable room theorizing about God's goodness; he is sitting in ash. To speak of steadfast love here is not naive optimism; it is an act of fierce, defiant memory. He recalls God's character when all visible evidence suggests abandonment. The mercies are "new every morning" not because every morning is pleasant, but because God's refusal to let go is regenerated daily, outliving the exhaustion of the sufferer.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `This matters today because we often judge God's disposition toward us by the mood of our morning or the success of our plans. When things collapse, the immediate assumption is that mercy has run dry. This passage interrupts that despair. It insists that God's faithfulness is not a reaction to our performance, but the steady baseline of the universe.\n\nThe practical invitation is to let morning be an actual reset: not to erase yesterday's grief, but to receive today's specific, measured allocation of grace.`,
    prayer: `Lord, when the visible evidence around me suggests I am abandoned, give me the defiant memory of your character. Let your new mercies meet me today. Amen.`,
  },
  'isa-40-31': {
    title: 'The Subversive Act of Waiting',
    reflection: `Isaiah speaks to a people exhausted by exile, who feel their history has flatlined. The promise here is not an instant adrenaline shot; it is tied to the grueling, unglamorous posture of "waiting." In the biblical imagination, waiting is not passive delay. It is an active tethering of the soul to God's promised future. The progression (flying, running, walking) seems backward, but it traces the real arc of endurance. Sometimes faith is a soaring escape, sometimes it is a steady run, but most often, it is simply the capacity to keep walking when the adrenaline is gone.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We live in an economy of instant intervention. When pain or boredom hits, the instinct is to medicate, fix, or flee. To wait is to endure the terrifying vulnerability of being out of control. This text suggests that strength is not generated by frantic motion, but is given to those who stay planted in the tension.\n\nThe invitation is to look at one unresolved area of your life and choose not to force a premature resolution, trusting that God is working in the delay.`,
    prayer: `God, I do not want to wait, and I do not like being out of control. Tether my soul to your future. Give me the strength simply to keep walking today. Amen.`,
  },
  'josh-1-9': {
    title: 'Courage Grounded in Presence',
    reflection: `Joshua is standing on the edge of a terrifying transition. Moses is dead, the wilderness is behind, and fortified enemies are ahead. The command to "be strong" is not a demand to conjure up psychological bravery. God does not say "be courageous because you are prepared." The entire weight of the command rests on a single fact: "for the LORD your God is with you." Courage here is not the absence of terror; it is the refusal to let terror dictate the next step, based on the reality of God's accompanying presence.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Modern anxiety often isolates us, convincing us that we must cross our personal rivers alone, relying entirely on our own competence. When our competence fractures, panic sets in. This passage recalibrates courage.\n\nTrue courage is shifting your gaze from the size of the threat to the proximity of the God who walks with you. You can be trembling, utterly unsure of your own capacity, and still step forward faithfully because you do not step alone.`,
    prayer: `Lord, I am intimidated by what is ahead of me. Shift my gaze from the size of the threat to the reality of your presence. Walk with me today. Amen.`,
  },
  'zeph-3-17': {
    title: 'The Singing God',
    reflection: `Zephaniah delivers harsh judgments against idolatry, but the book turns on a breathtaking pivot. The God who purges evil is revealed not as a cold judge, but as a fiercely tender savior. The imagery is almost scandalous in its intimacy: God does not merely tolerate his people; he rejoices over them. He sings. To "calm you in his love" suggests a mother calming a frantic child. The majesty of God is expressed in his capacity for tender, exultant affection.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Many people operate with a baseline assumption that God is perpetually disappointed in them: that they are a project to be managed. This passage shatters that cold theology. To be quieted by his love is to stop striving to earn your own existence.\n\nThe spiritual work here is actually quite difficult: to allow yourself to be loved without deflecting it, and to believe that the Creator's disposition toward you is one of profound, joyful song.`,
    prayer: `Father, quiet the frantic voices in my head with the reality of your love. Help me to believe that you actually rejoice over me. Amen.`,
  },
  'psalm-121-1-2': {
    title: 'Looking Past the Threat',
    reflection: `The "hills" in ancient Israel were places of danger, hiding spots for bandits. The pilgrim looks up at the intimidating ascent and asks a vulnerable question: "Where is my help?" The answer bypasses the immediate geography and appeals directly to the architect of reality. The one who made the hills is greater than the threats they conceal. The psalm does not promise the journey will be flat; it promises the traveler is relentlessly watched over by a God who does not sleep.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When in crisis, our vision naturally narrows. We fixate on the obstacle, the diagnosis, the financial cliff. The hills fill our entire field of vision. The psalmist models a deliberate redirecting of the gaze. Help does not come from out-maneuvering the hills; it comes from the Maker.\n\nThe practice for today is to name the intimidating "hill" in front of you, and then explicitly place it under the authority of the God who engineered the earth.`,
    prayer: `Lord, my eyes are fixed on the obstacles in front of me. Lift my gaze. Remind me that the One who made heaven and earth is the One who watches over my life. Amen.`,
  },
  'rom-12-2': {
    title: 'The Rebellion of a Renewed Mind',
    reflection: `Paul uses two distinct verbs here: conformity is passive, like being poured into a mold. Transformation is organic, happening from the inside out, driven by the renewal of the mind. The "world" exerts a gravitational pull toward cynicism, self-interest, and outrage. Resisting this requires an entirely new operating system. A renewed mind learns to see reality through the lens of the cross, enabling a person to discern God's good will in the midst of a distorted culture.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are discipled every day by algorithms, news cycles, and cultural scripts that teach us what to fear and what to buy. To not be conformed requires intentional, daily friction against these forces. The renewal of the mind is the rigorous practice of exposing our assumptions to the truth of Christ.\n\nThe challenge today is to identify one area where your thinking is merely echoing the culture's anxiety, and ask God to rewrite that specific script.`,
    prayer: `God, protect me from being poured into the mold of this anxious age. Renew my mind. Give me the clarity to discern what is truly good and well-pleasing in your sight. Amen.`,
  },
  '2-cor-12-9': {
    title: 'The Architecture of Grace',
    reflection: `Paul begged for the removal of a severe, humiliating affliction. God's response was not healing, but a radical redefinition of how power works. The sufficiency of grace is not that it makes the pain disappear, but that it makes the pain habitable. God's power reaches its absolute perfection precisely in the space hollowed out by human weakness. Paul's response is astonishing: he chooses to boast in his frailty, because his inadequacy becomes the landing pad for the power of Christ.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We spend enormous energy hiding our inadequacies, fearing that if our weakness is exposed, we will lose our value. This passage dismantles the exhausting architecture of self-sufficiency. If Christ's power is perfected in weakness, then our limitations are the exact coordinates where we meet grace.\n\nThe invitation is to stop agonizing over what you lack, and offer your actual, insufficient self to God without apology.`,
    prayer: `Jesus, I am exhausted from trying to hide my weakness. I offer my inadequacies to you today. Let your grace be entirely sufficient for me. Amen.`,
  },
  'eph-2-8-9': {
    title: 'The End of the Resume',
    reflection: `Grace is a scandalous concept. It defies the fundamental human economy of earning, deserving, and trading. Paul insists that salvation is entirely a gift, completely severed from human effort. If it could be earned by works, it would produce a spiritual caste system of the successful and the failures. By making it a pure gift, God levels the ground. The phrase "not of yourselves" is both a profound relief and a blow to human pride. We bring nothing to the transaction except the need to be saved.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Even within faith, there is a constant, subtle drift back toward performance. We try to pay God back, or we feel we have disqualified ourselves when we fail. This passage demands that we drop the resume.\n\nYou cannot earn what was freely given, and you cannot un-earn what you never deserved in the first place. Stand in the terrifying, liberating reality that you are loved apart from your performance.`,
    prayer: `Father, strip away my pride and my attempts to earn your love. Help me to drop my resume and stand entirely upon the gift of your grace. Amen.`,
  },
  'col-3-12-14': {
    title: 'The Wardrobe of the Beloved',
    reflection: `Paul commands believers to "put on" virtues like clothing, rooted in an identity already established: "chosen ones, holy and beloved." You do not act kindly to become beloved; you put on kindness because you already are beloved. The virtues (compassion, humility, patience) are the shock absorbers of human community. The climax is forgiveness, modeled not on fairness, but on the staggering, asymmetrical forgiveness we have received from Christ.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Community is abrasive. People disappoint, misunderstand, and wound us. The natural response is to put on armor: defensiveness, cynicism, withdrawal. Paul says to put on vulnerability instead. "Bearing with one another" implies that people are heavy, and loving them requires endurance.\n\nThe practical step today is to look at someone frustrating you, remember what God has forgiven you, and extend a fraction of that grace toward them.`,
    prayer: `Lord, I am quick to put on defensiveness and pride. Clothe me instead with compassion, humility, and patience. Teach me to forgive as I have been forgiven. Amen.`,
  },
  'heb-4-15-16': {
    title: 'The Sympathetic Throne',
    reflection: `The ancient concept of the gods was that they were immune to human suffering. Hebrews presents a radical alternative: a High Priest who feels the weight of our frailty because he lived inside it. Jesus is a veteran of the human condition. Because he was tempted and tested, the "throne" is not a place of terrifying judgment for the struggling believer; it is a throne of grace. The invitation to "draw near with boldness" is based on his empathy, not our perfection.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we fail or feel overwhelmed, our instinct is to hide from God, projecting our own disgust with ourselves onto Him. This text tells us that precisely in our "time of need" (when we are at our weakest and most compromised), we are to run toward God, not away.\n\nThe High Priest understands the exhaustion of the trial. Draw near today without cleaning yourself up first; the grace is specifically for the messy.`,
    prayer: `Jesus, you know the exact weight of my struggles because you lived in this world. Give me the confidence to run toward your throne of grace in my time of need. Amen.`,
  },
  'jas-1-2-4': {
    title: 'The Strange Math of Joy',
    reflection: `James does not say "feel happy about your pain." He says "count it" (reckon it, evaluate it) as joy. This is an accounting term. It means assigning a different value to suffering because of what it produces. Trials act as a stress-test on faith, burning off what is theoretical and leaving only what is real. The result is "steadfastness," a muscular, active endurance. The goal of this painful process is not merely survival, but spiritual maturity: becoming whole, lacking nothing.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We typically view interruptions and hardships as meaningless interference to our plans. James asks us to view them as a forge. This does not mean romanticizing tragedy, but it does mean refusing to let suffering be wasted.\n\nWhen you hit a wall today, instead of asking "Why is this happening to me?", try asking "What is this producing in me?" Allow the trial to do its slow work.`,
    prayer: `Lord, this trial feels like nothing but interference. Give me the eyes to see what it is producing in me. Forge steadfastness in my soul, and make me whole. Amen.`,
  },
  '1-pet-5-7': {
    title: 'The Weight God Asks For',
    reflection: `The word for "casting" means to throw something with force, like throwing a heavy blanket over a horse. It is a decisive action. Peter tells a vulnerable church where to put their anxieties. The rationale is breathtakingly simple: "because he cares for you." God is not a distracted manager annoyed by our trivial concerns. He is a Father who asks for the weight we were never designed to carry.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often treat anxiety like a solitary burden we must manage through better planning or sheer willpower. Or we feel guilty for being anxious, adding spiritual shame to our stress.\n\nThis passage offers a mechanical transfer of weight. You do not have to solve the anxiety before you give it to God. Name the specific fear today, and consciously throw it onto the shoulders of the One who has the capacity to carry it.`,
    prayer: `Father, I am carrying weight I was not designed for. Because you care for me, I forcefully cast my anxiety onto you right now. Carry it for me. Amen.`,
  },
  '1-john-4-18': {
    title: 'The Eviction of Fear',
    reflection: `Fear and love are treated here as competing ecosystems; they cannot coexist. The fear John means is the dread of punishment: the lingering suspicion that God is fundamentally angry. "Perfect love" refers to the completeness of God's love for us. When the reality of that love fully occupies the heart, it acts as an eviction notice to fear. You cannot simultaneously trust that you are completely cherished and desperately fear that you are about to be condemned.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Much of our religious life can be driven by a low-grade terror of getting it wrong, of crossing a line and losing God's favor. This passage calls us to a radical shift in motivation.\n\nWe obey not to dodge a beating, but because we are safe in the house. If you are operating out of guilt or the fear of divine retaliation, stop. Let the absolute certainty of His affection cast out your dread.`,
    prayer: `God, cast the dread of punishment out of my heart. Let the sheer perfection of your love for me evict every shadow of fear today. Amen.`,
  },
  'rev-21-3-4': {
    title: 'The Final Healing',
    reflection: `This is the horizon toward which the entire biblical narrative is hurtling. The ultimate hope is that God brings His dwelling place to a renewed earth. The intimacy is stunning: God himself acts as the comforter, wiping tears from the eyes of his people. Death, grief, crying, and pain (the tyrants of human history) are rendered obsolete. The "first things" pass away not by being ignored, but by being definitively conquered and healed.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When the present moment is agonizing, we need a future robust enough to pull us forward. This passage is not a fairy tale to numb us to current injustice; it is the absolute guarantee of how the story ends.\n\nOur current weeping is temporary, and our ultimate joy is permanent. In the face of loss or deep depression, this text gives us permission to grieve, while insisting that grief will not have the last word.`,
    prayer: `Lord, the pain of this present world is heavy. Anchor my soul to the horizon of your final healing. Give me hope that outlasts my current grief. Amen.`,
  },
  'matt-6-33-34': {
    title: 'The Boundary of Today',
    reflection: `Jesus speaks to the very real anxieties of provision. He doesn't say these things don't matter; he reorders their priority. Seeking the Kingdom first means aligning one's primary allegiance with God's rule. Then Jesus offers profound psychological wisdom: borrowing trouble from the future ruins the present. Tomorrow's problems do not yet have tomorrow's grace. By dragging future anxieties into today, we crush ourselves under a weight we were not meant to bear simultaneously.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are chronic time-travelers, projecting our minds into hypothetical futures and fighting battles that haven't happened yet. Jesus calls us back to the boundary of the present.\n\nYou only have grace for the next 24 hours. Pull your attention away from the "what-ifs" of next month, and deal only with what is in front of you today. Let tomorrow remain in God's hands.`,
    prayer: `Jesus, I am constantly borrowing trouble from tomorrow. Pull my mind back to the present. Help me to seek your kingdom in the exact 24 hours I am living right now. Amen.`,
  },
  'john-16-33': {
    title: 'Peace in the Squeeze',
    reflection: `Jesus makes this statement on the eve of his execution. He does not promise an escape from suffering. The word for "trouble" means pressure, like pressing grapes. In this world, the pressure is guaranteed. But Jesus immediately brackets the pressure with two promises: "in me you may have peace" and "I have overcome the world." Peace is not a tranquil environment; it is a person. The victory is not that we will avoid the storm, but that the storm cannot capsize the One who has already overcome it.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often feel betrayed when life gets hard, secretly believing that faith was supposed to be a shield against pain. Hardship is not a sign that the system is broken; it is the nature of the present age. But panic is not required.\n\nWhen the pressure of the world squeezes you this week, the faithful response is not to fight back with the world's weapons, but to retreat into the fortress of Christ's finished work.`,
    prayer: `Lord, the world is applying pressure to my life. I take heart not in my own ability to overcome, but in the fact that you have already overcome the world. Give me your peace. Amen.`,
  },
  'rom-15-13': {
    title: 'The Engine of Hope',
    reflection: `Paul ends his theological argument with a benediction that functions like a physics equation of the soul. God is the source. The mechanism is faith. The result is internal joy and peace. The fuel is divine: the Holy Spirit. And the output is excess ("abound in hope"). Hope here is not a fragile wish; it is a muscular, overflowing confidence. Joy and peace are not tied to favorable conditions, but to the act of trusting God's promises.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When the world feels cynical and depleted, generating our own optimism is exhausting and eventually fails. True hope is not self-generated; it is received.\n\nIf you are running on empty, the solution is not to force yourself to feel hopeful. It is to return to the act of believing (fixing your gaze on God's character) and asking the Spirit to fill you with a peace that defies the evidence.`,
    prayer: `God of hope, I cannot generate my own joy or peace today. Fill me by the power of your Holy Spirit, that I might abound in a hope that defies my circumstances. Amen.`,
  },
  'gal-5-22-23': {
    title: 'The Organic Life of the Spirit',
    reflection: `Paul contrasts the "works of the flesh" with the "fruit of the Spirit." Works are manufactured; fruit is cultivated. The qualities listed here are not a checklist of moral behaviors to try harder at. They are the natural, inevitable byproduct of a life rooted in the Holy Spirit. They describe the character of Jesus being reproduced in the believer. The fact that there is "no law" against them means this is the ultimate freedom: living out the exact design we were created for.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often approach our character flaws with an industrial mindset: "I need to manufacture more patience today." That usually leads to gritted teeth and eventual failure.\n\nThis passage changes the paradigm from manufacturing to abiding. If you lack gentleness or joy, the primary task is not to strain harder, but to draw closer to the Spirit, yielding to His control in the moment of frustration.`,
    prayer: `Holy Spirit, I stop trying to manufacture patience, love, and joy through sheer willpower. Cultivate your organic fruit in my life. Yielding to you is my only strategy. Amen.`,
  },
  'phil-1-6': {
    title: 'The Guarantee of Completion',
    reflection: `Paul writes from a Roman prison with unshakeable confidence. His certainty is not rooted in the Philippians' track record of good behavior, but in the faithfulness of the Initiator. God is not a hobbyist who abandons projects when they get difficult. He is the divine craftsman. The "good work" of salvation and transformation was started by His grace, is sustained by His grace, and will absolutely be consummated by His grace upon the return of Christ. The trajectory is secure.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are often paralyzed by the fear that we will mess up so badly that God will walk away, or that our slow spiritual growth is evidence that the process has failed.\n\nYour spiritual survival does not ultimately depend on your grip on God, but on His grip on you. When you are frustrated by your lack of progress, rest in this: the Architect of your soul has staked His reputation on finishing what He started.`,
    prayer: `Lord, I am often frustrated by how unfinished I am. Anchor my soul in the promise that you are the one who began this good work, and you are the one who will bring it to completion. Amen.`,
  },
  'gen-50-20': {
    title: 'The Alchemy of Sovereignty',
    reflection: `Joseph is speaking to the brothers who betrayed him, sold him, and essentially left him for dead. The profound nature of this verse is that Joseph does not excuse their sin. He looks them in the eye and says, "You meant evil." The betrayal was real, the malice was real, the resulting suffering in the pit and the prison was real. Yet, in the same breath, he introduces a massive theological plot twist: "God meant it for good." This is not a denial of trauma; it is the claim that human malice is not the ultimate author of history. God's sovereignty acts as an alchemy, taking the raw material of human evil and bending its trajectory toward salvation.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we are wronged, we usually have two default reactions: we either minimize the harm to play nice, or we let the bitterness consume us. Joseph's response offers a third way. You can call evil what it is, without letting it write the end of your story.\n\nThe practice today is not to pretend an injury didn't hurt, but to surrender the right to vengeance, trusting that the Composer of reality knows how to weave even the darkest notes into a redemptive symphony.`,
    prayer: `Lord, I have been hurt, and the harm was real. Keep me from minimizing the pain, but save me from the poison of bitterness. Take the evil meant against me and bend it toward your good purpose. Amen.`,
  },
  'exod-14-14': {
    title: 'The Silence of Surrender',
    reflection: `The Israelites are trapped between the impassable Red Sea and the charging Egyptian army. The natural human response to existential terror is noise: panic, strategizing, blaming, bargaining. Moses tells the terrified people to do the one thing that feels most counter-intuitive: be still. This is not the silence of apathy; it is the silence of surrender. It is the terrifying act of dropping your weapons, ceasing your frantic attempts to save yourself, and making room for the Creator to act. To be still here is to acknowledge that the battle has escalated beyond human capacity.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are conditioned to believe that our survival depends entirely on our hustle. When we face an impossible obstacle, we talk more, plan more, and panic more. This verse asks for a radical de-escalation of our nervous energy.\n\nWhat if the solution to your current crisis does not require another frantic email or another anxious defense? The challenge today is to identify the battle you are desperately trying to win in your own strength, and practice the frightening discipline of letting God fight it for you.`,
    prayer: `God of armies, my instinct when trapped is to panic and fight in my own strength. Teach me the discipline of holy silence. Fight for me where I am powerless. Amen.`,
  },
  '1-kings-19-11-12': {
    title: 'The God of the Whisper',
    reflection: `Elijah has just experienced the spectacular, adrenaline-fueled victory at Mount Carmel, yet he is running for his life, depressed and suicidal. He goes to Horeb expecting God to show up in the dramatic elements: wind, earthquake, fire. But God intentionally bypasses the spectacle. He arrives in "a still small voice" (or, as others hear the Hebrew, "a sound of sheer silence"). Elijah needed to learn that God's presence is not confined to the spectacular or the catastrophic. God often does His deepest work not in the thunder of a crisis, but in the quiet, unglamorous intimacy of a whisper.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are addicted to the spectacular. We look for God in the dramatic breakthroughs, the loud victories, the unmistakable signs. When life becomes quiet or monotonous, we assume God has left the building. This passage rebukes our demand for divine fireworks.\n\nIf you are exhausted from looking for God in the earthquake, stop. The invitation today is to lower the volume of your life enough to hear the whisper. God is speaking in the ordinary.`,
    prayer: `Father, I am addicted to the spectacular and the loud. Tune my ear to the sound of sheer silence. Meet me in the quiet, ordinary spaces where I have stopped looking for you. Amen.`,
  },
  'job-38-4': {
    title: 'The Comfort of Majesty',
    reflection: `Job has spent chapters demanding an audience with God to explain his catastrophic suffering. When God finally answers from the whirlwind, He does not offer a theological explanation for Job's pain. Instead, He asks a series of unanswerable questions about the architecture of the cosmos. "Where were you?" is not a bullying tactic; it is a profound reorientation. God is reminding Job that the universe is vast, complex, and governed by a wisdom far beyond human calculation. The comfort comes not from understanding the "why" of the pain, but from encountering the sheer magnitude of the One who holds the cosmos together.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When our world falls apart, our immediate demand is for an explanation. We want the spreadsheet that balances our suffering with some hidden purpose. Job 38 suggests that an explanation would not actually heal us. What heals is the encounter with majesty.\n\nThe practice today is not to stop asking questions, but to let your questions be swallowed up by the terrifying, comforting scale of God's sovereignty. You do not need to hold the universe together; the One who laid its foundations is already doing it.`,
    prayer: `Maker of the cosmos, my understanding is painfully limited, and I am exhausted from demanding explanations. Overwhelm my small questions with the comfort of your majesty. Amen.`,
  },
  'micah-6-8': {
    title: 'The Distillation of Duty',
    reflection: `The prophet is addressing a people who are offering increasingly extravagant sacrifices to appease God: thousands of rams, rivers of oil, even their own children. They think God wants spectacular religious performance. Micah cuts through the theatricality with staggering simplicity. God does not want religious pageantry; He wants character. "Act justly" means ensuring fairness for the vulnerable. "Love mercy" means a stubborn, loyal love. "Walk humbly" means recognizing your absolute dependence on the Creator. This is not a lower bar than sacrifice; it is a vastly higher one, because it demands the whole life.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often overcomplicate the Christian life, turning it into a complex system of theological mastery, emotional highs, or exhausting ministry performance. Micah brings us back to the bedrock.\n\nWhen you are paralyzed by the question of God's will for your life, the answer is already here. You don't need a vision for the next decade; you need to execute these three verbs today. Advocate for fairness. Show stubborn loyalty. Drop your pride before God right now.`,
    prayer: `Lord, I constantly try to offer you complex religious performances instead of my actual life. Strip away the pageantry. Teach me to act justly, love mercy, and walk humbly with you today. Amen.`,
  },
  'luke-15-20': {
    title: 'The Running Father',
    reflection: `In Middle Eastern culture of the first century, an older patriarch did not run. It was considered undignified. The father in this parable violates social protocol entirely. The son is returning with a rehearsed speech to negotiate his way back as a servant, but the father does not wait for the apology. He sees the boy "while he was still far off" (implying he was already watching the horizon) and runs. He absorbs the shame of the village by running, effectively shielding the son from judgment. This is Jesus' definitive portrait of God: not a distant, arms-crossed judge waiting for us to grovel, but a Father who abandons his dignity to close the distance.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Many of us have internalized a theology of the "arms-crossed God." We assume that when we mess up, we must painstakingly rebuild our spiritual resume before we can be accepted again. We rehearse our apologies, hoping to be hired back as a servant.\n\nThis parable destroys that legalism. If you are attempting to negotiate your way back into God's favor through better behavior, stop. The Father is already running toward you. Your only job is to let yourself be embraced before you even finish the apology.`,
    prayer: `Father, I am exhausted by trying to manage my own redemption. Thank you that you do not wait for me to get my act together. Help me to drop my rehearsed apologies and simply receive your embrace. Amen.`,
  },
  'luke-10-33-34': {
    title: 'The Disruption of Compassion',
    reflection: `Jesus tells this story in response to a lawyer looking for a loophole: "Who is my neighbor?" The lawyer wants to know exactly who he is obligated to love, and who he can safely ignore. Jesus answers by making the hero of the story a Samaritan: a despised outcast, a racial and religious enemy of the Jewish audience. The priest and the Levite bypass the bleeding man because touching a corpse would make them ritually unclean; they prioritize religious purity over human suffering. The Samaritan prioritizes compassion over protocol. He stops his journey, uses his own resources, and enters the mess.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are experts at drawing boundaries around our compassion. We love the people who look like us, vote like us, and agree with us. We use ideological purity to justify walking past the brokenness of "the other." This parable is a devastating critique of tribalism.\n\nThe question is not "who is worthy of my help?" The question is "who is bleeding on my road today?" The practical step is to allow your schedule and your prejudices to be disrupted by someone who can offer you nothing in return.`,
    prayer: `Lord, forgive me for using religious or political purity as an excuse to ignore the suffering of others. Give me the eyes of the Samaritan. Give me the courage to let my life be disrupted by compassion today. Amen.`,
  },
  'matt-13-44': {
    title: 'The Economics of Joy',
    reflection: `This parable is often misunderstood as a story about the heavy cost of discipleship: the grueling demand to give up everything. But look at the man's motivation. He does not sell everything out of grim duty or religious obligation. He sells everything "in his joy." He has stumbled upon something of such staggering, disproportionate value that liquidating his entire estate feels like the bargain of a lifetime. The kingdom of heaven is not a tax you pay; it is a treasure you discover. The surrender of everything else is just the logical, joyful math of obtaining the pearl.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often experience Christianity as a series of subtractions: a list of things we aren't allowed to do, a demand for sacrifice that leaves us feeling deprived. If following Jesus feels like a miserable, grinding duty, we have missed the treasure.\n\nThe invitation today is to stop staring at the cost and start staring at the value of the King. When the beauty of Christ actually captures the heart, surrender ceases to be a sacrifice and becomes the most joyful, rational transaction possible.`,
    prayer: `Jesus, I often treat obedience like a heavy tax rather than a joyful exchange. Open my eyes to the staggering value of your Kingdom, so that whatever I must leave behind feels like nothing compared to gaining you. Amen.`,
  },
  'matt-25-40': {
    title: 'The Disguise of the King',
    reflection: `In the ancient world, kings were encountered in palaces, surrounded by wealth and military might. Jesus completely subverts the locus of divine presence. He does not just say he cares about the hungry, the naked, the sick, and the imprisoned. He says he is them. The King has disguised himself in the most marginalized, discarded elements of society. The shocking part of the parable is that both the righteous and the unrighteous are surprised. True justice and mercy are not performed as a calculated strategy to impress God; they are the organic overflow of a heart that recognizes human dignity where the world sees only waste.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often look for profound spiritual experiences in highly curated environments: worship services, retreats, theological debates. This passage relocates our spiritual geography. If you want to encounter Christ, you have to go to the margins.\n\nHe is hiding in the people our society is trying to ignore. The challenge today is to look at the person who interrupts your day, who annoys you, who needs your help, and to treat them with the exact level of dignity you would offer to the King of the universe.`,
    prayer: `Lord, I constantly look for you in the spectacular and the successful. Forgive me for ignoring you in the vulnerable. Give me the eyes to see you disguised in the least of these, and the hands to serve you there. Amen.`,
  },
  'john-1-5': {
    title: 'The Physics of Light',
    reflection: `The word translated "overcome" can mean both "to understand" and "to conquer." The darkness is fundamentally incapable of doing either. It cannot comprehend the light of Christ, and it cannot extinguish it. John is not describing a balanced dualism where light and darkness are locked in an even arm-wrestle. In the physics of the universe, darkness is not a force; it is merely the absence of light. Therefore, the smallest flicker of a candle immediately destroys absolute darkness. The victory of the light is not a future possibility; it is a present, ontological certainty.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we look at the headlines, the corruption of institutions, or the shadows in our own minds, it feels as though the darkness is winning. Despair feels like the only realistic assessment of the data. John 1:5 refuses to let despair have the last word.\n\nThe darkness is loud, but it is fundamentally powerless to extinguish the Light that has entered the world. Your job today is not to defeat all the darkness on earth; your job is simply to strike a match. Stand in the light.`,
    prayer: `Jesus, true Light, the shadows around me often feel overwhelming and victorious. Remind my soul of the physics of your Kingdom: the darkness has not, and cannot, overcome you. Let me walk in your light today. Amen.`,
  },
  'john-15-5': {
    title: 'The Illusion of Independence',
    reflection: `Jesus uses an organic, agricultural metaphor to describe the absolute necessity of union with Him. A branch severed from the vine does not just become less productive; it dies. The word "abide" implies remaining, staying put, drawing life from the source. Notice that the branch does not strain and sweat to produce grapes; it simply stays connected to the sap of the vine, and the fruit is the inevitable result. The concluding phrase is devastating to the ego: "apart from me you can do nothing." Not "you can do less," but "nothing" of eternal value.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Western culture worships autonomy. We are trained to be self-made, self-sufficient, and independent. We often import this into our faith, trying to live the Christian life on our own horsepower, occasionally asking God to bless our independent efforts.\n\nThis verse exposes that strategy as spiritual suicide. If you are burning out, it is highly likely you are trying to produce fruit while disconnected from the Vine. The single most important task of your day is not to work harder, but to re-establish your connection to the source of life.`,
    prayer: `Lord, I am addicted to my own independence. I try to produce the fruit of your Kingdom using only my own willpower. Forgive my arrogance. Teach me how to simply abide in you today, trusting that the fruit will follow. Amen.`,
  },
  'rom-5-8': {
    title: 'The Timing of Love',
    reflection: `The shock of this verse is in the timing. Paul argues in the preceding verse that it is rare for someone to die for a righteous person. Human love is almost always conditional; it requires an object that is worthy, attractive, or at least promising. God's love detonates that logic. He does not wait for us to clean ourselves up, reach a moral baseline, or even ask for help. He acts "while we were yet sinners" (while we were actively hostile to His rule). The cross is the ultimate proof that God's love is generated entirely by His own character, not by our lovability.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `The deepest fear of the human heart is that if we are fully known, we will be rejected. So we curate our image, hiding our failures even from God, hoping to become acceptable before we approach Him. Romans 5:8 annihilates the need for hiding.\n\nIf He loved you enough to die for you at your absolute worst, He is not going to abandon you now that you are His. Stop trying to make yourself presentable before you pray. Bring your unedited, messy self to the God who loved you first.`,
    prayer: `Father, my instinct is to clean myself up before I come to you. Thank you that you did not wait for me to become worthy. Anchor my security in the staggering truth that you died for me while I was still an enemy. Amen.`,
  },
  'eph-3-20-21': {
    title: 'The Collapse of Our Categories',
    reflection: `Paul runs out of vocabulary trying to describe the capacity of God. The Greek phrasing is explosive: meaning super-abundantly, over and above, beyond all measure. God is not bound by the limits of our imagination or the poverty of our requests. But notice where this limitless power is located: "according to the power that works in us." The engine that created the cosmos and raised Christ from the dead is currently operating inside the life of the believer. The goal of this power is not our personal comfort, but the eternal glory of God.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Our prayers are often tragically small. We ask God to tweak our circumstances, to make our lives 10% easier, to manage the status quo. We project our own limitations onto the Creator. This doxology challenges us to expand our categories.\n\nYou are praying to a God who views your most audacious, impossible request as a small thing. The challenge today is to stop insulting God with tiny, manageable prayers. Ask for the impossible, not to fund your own ego, but to see His glory displayed in your life.`,
    prayer: `Lord, forgive me for the smallness of my imagination and the timidity of my prayers. You are able to do exceedingly abundantly above all I ask or think. Blow the roof off my expectations today, for your glory. Amen.`,
  },
  '2-cor-4-16-17': {
    title: 'The Weight of Glory',
    reflection: `Paul was beaten, shipwrecked, starved, and imprisoned. To call his suffering a "light affliction, which is for the moment" is mathematically impossible unless it is placed on a scale opposite to eternity. Paul is not engaged in positive thinking; he is utilizing an eternal metric. The "outward person" (the physical body, the circumstances, the mortal life) is undeniably decaying. That is a fact. But simultaneously, the "inward person" is being renewed. The suffering is not random; it "works for us" a glory that is so massive, so heavy, that the pain of this life cannot even be compared to it.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We live in a culture terrified of aging, decay, and suffering. When our bodies fail or our circumstances collapse, it feels like the end of the story. Paul provides a radically different lens. If you are in Christ, your decay is not the final reality; it is merely the scaffolding being removed.\n\nDo not lose heart when your strength fails today. The pain you are carrying is not meaningless; it is forging a weight of glory that will make you forget the affliction ever existed.`,
    prayer: `God, my outer self is wasting away, and my afflictions often feel anything but light. Give me the eternal metric of the Apostle Paul. Renew my inner self today, and anchor my hope in the coming weight of glory. Amen.`,
  },
  'luke-24-32': {
    title: 'The Burning Heart',
    reflection: `Two disciples are walking away from Jerusalem, deeply depressed. The man they thought was the Messiah has been crucified; their theology has collapsed. Jesus walks with them incognito. He does not immediately reveal his identity with a miracle; instead, he takes them on a long walk through the Scriptures, reinterpreting their tragic worldview through the lens of the cross. Only after he leaves do they realize what happened: the theology they were hearing wasn't just data; it was fire. The Word of God, when encountered truly, does not just inform the intellect; it ignites the affections.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often treat the Bible as an encyclopedia of religious facts, an instruction manual, or a source of ammunition for arguments. This passage reminds us that the primary purpose of Scripture is encounter.\n\nIf our theology does not eventually result in a burning heart (a deep, resonant love for Christ), we are doing it wrong. If your spiritual life feels cold and academic right now, do not try to manufacture emotion. Get on the road with Jesus. Ask Him to open the Scriptures to you.`,
    prayer: `Lord Jesus, my theology is often cold and my heart is often slow. Walk with me on the road today. Open the Scriptures to me, not just to inform my mind, but to make my heart burn with love for you. Amen.`,
  },
  'eccl-3-11': {
    title: 'The Ache of Eternity',
    reflection: `The writer of Ecclesiastes is brutally honest about the cyclical, often meaningless appearance of life under the sun. Yet here, he names a profound human paradox: we are finite creatures bound by time, but we have been given the appetite for eternity. We are haunted by the infinite. This explains the chronic dissatisfaction of the human heart; no temporary pleasure, no matter how exquisite, can satisfy an appetite designed for the eternal. We cannot comprehend the entire scope of God's work, which leaves us living in the painful, beautiful tension between the limits of our minds and the vastness of our desires.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Our culture insists that if you feel empty, you simply haven't acquired enough: enough success, enough intimacy, enough distraction. This text argues the exact opposite. Your chronic dissatisfaction is not a malfunction; it is proof of your design. You ache for eternity because you were built for it.\n\nThe practice today is not to try and fill the void with temporary things, but to let the ache do its proper work: pointing you toward the only One who can satisfy the eternal capacity of your heart.`,
    prayer: `Maker of time, you have placed eternity in my heart, and I am often frustrated by my inability to be satisfied by this world. Keep me from trying to fill an eternal void with temporary things. Let my ache point me to you. Amen.`,
  },
  'gen-16-13': {
    title: 'The God Who Sees the Invisible',
    reflection: `Hagar is arguably the most marginalized person in Genesis. She is an Egyptian slave, a surrogate mother exploited by Abram and Sarai, and now a fugitive dying in the desert. She is a woman without agency or protection. Yet, God does not send an angel to Abraham to fix the situation; He goes directly to the desert to find the discarded slave. Hagar is the first person in Scripture to give God a name: El Roi, the God who sees. She realizes that the God of the cosmos is intimately attentive to the trauma of an anonymous, abused woman in the wilderness.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `It is incredibly easy to feel invisible: overlooked by systems, forgotten by the successful, unseen in our private grief. Hagar's story is a theological protest against the idea that God only pays attention to the powerful.\n\nHe is El Roi. He sees the panic attack in the bathroom, the quiet exhaustion of caregiving, the silent sting of rejection. The comfort today is not necessarily an immediate rescue, but the profound dignity of being deeply, attentively seen by the Creator when the world looks right past you.`,
    prayer: `El Roi, God who sees, there are places in my life where I feel entirely invisible. Thank you that you do not reserve your attention for the powerful. Give me the dignity of knowing that you see me in my wilderness today. Amen.`,
  },
  'isa-53-3': {
    title: 'Acquainted with Grief',
    reflection: `This prophetic vision of the Suffering Servant dismantles the human expectation of what divine power should look like. We expect God to be insulated from pain, arriving in invulnerable majesty. Instead, Isaiah describes a Savior who is intimately fluent in suffering. "Acquainted with disease" can also be heard as "acquainted with grief"; neither is a stranger He briefly met, but a companion He knows thoroughly. He did not hover above human misery; He sank into it. He was subjected to the ultimate social alienation: the kind of suffering that makes people avert their eyes.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we are deep in sorrow, well-meaning people often offer bright platitudes because they cannot handle the gravity of our grief. They avert their eyes. But this passage tells us that Jesus does not flinch.\n\nHe does not need you to rush through your pain to make Him comfortable. If you are carrying a heavy sorrow today, you are not praying to a God who is confused by your tears. You are praying to a Man of Sorrows. Bring your unfiltered grief to the One who is fluent in it.`,
    prayer: `Lord Jesus, Man of Sorrows, I am so grateful that you do not demand forced optimism from me. You are acquainted with grief. Sit with me in my sorrow today, and let me find comfort in your solidarity. Amen.`,
  },
  'hosea-2-14': {
    title: 'The Romance of the Wilderness',
    reflection: `The context of Hosea is devastating: God commands the prophet to marry a chronically unfaithful woman to illustrate Israel's spiritual adultery. God has every right to respond with pure, unmitigated wrath. Instead, the text pivots to romance. The wilderness, historically a place of punishment and death, is reclaimed as a place of courtship. God does not drag His people back into line with threats; He "allures" them. He strips away the distractions of the city and the false idols, bringing them into the quiet of the desert for one purpose: to speak tenderly to their hearts.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often interpret the "wilderness" periods of our lives (times of isolation, lack, or spiritual dryness) as signs of God's anger or abandonment. Hosea suggests a radical alternative.\n\nWhat if the barrenness of your current season is not a punishment, but a rescue? Sometimes God removes our comforts and distractions not to punish us, but to get us alone. If you are in the wilderness today, stop fighting the silence. Listen. The God of the universe is attempting to speak tenderly to you.`,
    prayer: `Father, the wilderness feels barren and I want to escape it. Change my perspective. Help me to see this isolation not as punishment, but as your severe mercy, making room to speak tenderly to my heart. Amen.`,
  },
  'hab-3-17-18': {
    title: 'Defiant Joy',
    reflection: `Habakkuk lists an absolute economic and agricultural apocalypse. This is the ancient equivalent of losing your job, your savings, and your home simultaneously. In an agrarian society, this list means starvation. Yet, in the face of absolute material collapse, the prophet utters one of the most defiant "yets" in all of literature. His joy is utterly disconnected from his circumstances. It is not a denial of the catastrophe; he names the barrenness explicitly. His joy is violently anchored in the character of God, proving that God Himself is the treasure, not merely the provider of the treasure.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Our joy is usually highly conditional. It rises and falls with our bank accounts, our health, and our relationships. We love God because of the fruit on the vine. Habakkuk challenges us to a vastly deeper, bulletproof faith.\n\nCan you worship when the fields are empty? If everything you are currently relying on for stability were removed, would God be enough? The invitation today is to practice defiant joy: to look at an empty stall in your life and choose to rejoice in the God of your salvation anyway.`,
    prayer: `Lord, my joy is fragile and tied to my circumstances. I ask for the defiant faith of Habakkuk. When the fig tree does not blossom and the fields are empty, teach me how to find my complete joy in you alone. Amen.`,
  },
  'mark-9-24': {
    title: 'The Honesty of the Broken',
    reflection: `A father is desperate for the healing of his demon-possessed son. Jesus challenges him regarding his faith, and the man's response is a masterpiece of spiritual paradox. He does not fake a robust, bulletproof faith to impress the Rabbi. He simultaneously claims belief and confesses massive doubt. He holds both realities in the same breath. And crucially, Jesus does not reject him for the contradiction. The man's small, fractured faith, when directed honestly toward Christ, is enough. Jesus responds to the cry, not to the perfection of the theology.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are often paralyzed by the idea that we must resolve our doubts before we can approach God. We feel like hypocrites if we pray while struggling with skepticism. This father gives us permission to bring our contradictions into the open.\n\nYou do not have to curate your faith before you ask for a miracle. The most profound prayer you can pray today might simply be: "I am trying to trust you, but I am terrified. Help the parts of me that cannot believe."`,
    prayer: `Jesus, my faith is often fractured and mixed with profound doubt. I bring you my contradictions. I believe; help my unbelief. Step into the gap where my certainty fails. Amen.`,
  },
  'luke-7-47': {
    title: 'The Metric of Love',
    reflection: `A woman with a scandalous reputation crashes a dinner party at a Pharisee's house, weeping on Jesus' feet. The Pharisee is disgusted by her impurity. Jesus contrasts their two approaches to God. The Pharisee assumes he owes God very little, and consequently, his love is cold, polite, and calculated. The woman knows the staggering weight of her debt, and therefore her love is extravagant, reckless, and beautiful. Jesus establishes a terrifying metric: the depth of our love for Him is directly proportional to our awareness of how much we have been forgiven.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we become comfortable in our religion, we start to believe we are basically good people who occasionally need minor adjustments. Consequently, our worship becomes sterile. We lose the capacity for tears. This passage is a warning to the religiously secure.\n\nIf your love for Christ has grown cold, the solution is not to try to manufacture emotion. The solution is to take a long, honest look at the absolute ruin of your own sin, and then stare at the cross. Deep love is the inevitable byproduct of deep grace.`,
    prayer: `Lord, preserve me from the cold, polite religion of the Pharisee. Never let me forget the staggering weight of what you have forgiven me, so that my love for you remains extravagant and true. Amen.`,
  },
  'john-11-35': {
    title: 'The Theology of Tears',
    reflection: `It is the shortest verse in the English Bible, and perhaps the most theologically dense. Jesus is standing at the tomb of His friend Lazarus. The profound paradox here is that Jesus knows exactly what He is about to do. In five minutes, He is going to raise Lazarus from the dead. He knows the grief is temporary. Yet, He does not bypass the mourning. He does not tell Mary and Martha to "cheer up because the victory is coming." Staring into the abyss of death and the agony of His friends, the Son of God breaks down. He validates the deep trauma of human loss by participating in it.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often try to rush ourselves and others through grief, using the hope of heaven as an anesthetic. We imply that if we really believed in the resurrection, we wouldn't cry so hard. Jesus destroys that stoicism.\n\nHe is the Resurrection, and He still weeps. Your tears are not a failure of faith; they are the proper human response to the fracture of the world. Do not rush your grief today. The God of the universe wept at a tomb; you are allowed to weep at yours.`,
    prayer: `Lord Jesus, thank you that you did not bypass the pain of the tomb. Thank you for validating human sorrow. When I am overwhelmed by grief, remind me that you are not rushing me, but weeping with me. Amen.`,
  },
  'acts-17-27-28': {
    title: 'The Proximity of the Divine',
    reflection: `Paul is speaking to Greek philosophers in Athens, men who viewed the divine as abstract, distant, and emotionally detached. Paul introduces a God who orchestrates history specifically so that humans might grope in the dark and find Him. Then he delivers the staggering claim: He is not far. God is not geographically distant, nor is He hidden behind complex religious rituals. He is the very environment in which we exist. To say "in him we live, move, and have our being" means the air we breathe is thick with His presence, even when we are entirely unaware of it.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often feel that we have to make a long, exhausting journey to find God: that we must climb a spiritual mountain to get His attention. Paul says the journey is an illusion.\n\nYou do not have to travel to find Him; you only have to wake up to the reality that you are already immersed in Him. The practice today is to stop striving to reach a distant deity, and simply acknowledge the terrifying, comforting reality that God is closer to you than your own breath.`,
    prayer: `Father, I often act as though you are millions of miles away, hiding behind the clouds. Wake me up to your proximity. Let me realize that in every ordinary moment today, in you I live and move and have my being. Amen.`,
  },
  'rom-8-1': {
    title: 'The End of the Verdict',
    reflection: `The word "therefore" points back to the agonizing struggle Paul described in Romans 7: the wretched civil war of wanting to do good but constantly failing. It is in the immediate aftermath of this failure that Paul drops the hammer of the Gospel. "No condemnation" is a legal term; the verdict of "guilty" has been permanently removed from the ledger. This is not because the believer suddenly achieved moral perfection, but because they are "in Christ Jesus." The penalty was absorbed by the proxy. There is no asterisk, no footnote, no probation period. The condemnation is gone.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `The human mind is a courtroom that is in perpetual session. We constantly prosecute ourselves, playing the tapes of our failures, our inadequacies, and our sins. We assume God is sitting on the bench, nodding in agreement with our self-hatred. Romans 8:1 shuts down the courtroom.\n\nIf the Supreme Judge of the universe has thrown out the case, you do not have the authority to keep prosecuting it. The challenge today is to stop holding yourself in contempt of court when Christ has declared you free.`,
    prayer: `Lord, the courtroom in my mind is loud, and I am constantly prosecuting my own failures. Silence the accusations with the authority of your cross. Help me to stand in the staggering reality of no condemnation. Amen.`,
  },
  '2-cor-1-3-4': {
    title: 'The Currency of Comfort',
    reflection: `Paul gives God a beautiful double-title: Father of mercies, God of all comfort. But he immediately moves from theology to mechanics. God's comfort is not a dead end. It is poured into the afflicted believer not just to soothe their pain, but to transform them into an agent of mercy. Our suffering, once comforted by God, becomes the exact currency we use to heal others. The pain is not wasted; it becomes the credential that allows us to walk into someone else's darkness and speak with authority, because we have been there, and we have survived by grace.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we suffer, we tend to isolate, believing our pain makes us useless. This passage redefines the purpose of your affliction.\n\nYour survived trauma is the most powerful tool you possess for the Kingdom. You have a PhD in a specific kind of pain, which means you have the exact comfort someone else is dying for today. The practice is to look around and ask: who is currently walking through the darkness I have already survived? How can I spend the comfort God gave me on them?`,
    prayer: `God of all comfort, thank you for meeting me in my affliction. Do not let my pain be wasted. Take the comfort you poured into my wounds and use it to heal someone else who is hurting today. Amen.`,
  },
  'gal-2-20': {
    title: 'The Execution of the Ego',
    reflection: `Paul is not speaking in metaphors. He views his old, ego-driven, self-justifying life as having been literally executed on the cross with Jesus. The "I" that was obsessed with performance and reputation is dead. What occupies the space now is the living presence of Christ. This is the radical core of Christian identity: it is not about a bad person trying to become a good person. It is about a dead person waking up to a completely new, borrowed life. The motive for this new life is not fear, but the staggering realization that the Son of God "loved me and gave himself up for me."\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We spend so much energy trying to improve our "self": trying to make it stronger, more impressive, more spiritual. Paul says the old self cannot be improved; it had to be crucified.\n\nTrue freedom is the realization that your life is no longer your own project. You don't have to defend your reputation, because you are dead. You don't have to manufacture righteousness, because Christ lives in you. The invitation today is to drop the exhausting project of self-improvement and surrender to the life of Christ operating within you.`,
    prayer: `Jesus, I am exhausted from trying to manage and improve my old self. Thank you that it was crucified with you. Live your life through me today. I surrender my ego to the reality of your love. Amen.`,
  },
  'phil-2-5-7': {
    title: 'The Upward Path of Descent',
    reflection: `This is the great "kenosis" (emptying) hymn. The Greco-Roman world viewed power as something to be seized, hoarded, and used to dominate others. Jesus, possessing the ultimate power of the cosmos, views it entirely differently. He does not view equality with God as a treasure to be tightly grasped for His own advantage. Instead, He pours it out. The trajectory of divinity is downward. He descends from the throne to the towel, from the towel to the cross. He redefines power not as the capacity to control, but as the capacity to serve at absolute cost to Himself.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Every room we enter has an invisible ladder, and human nature demands that we climb it: competing for status, influence, and recognition. This passage demands a total inversion of our instincts. "Have this in your mind" is a command to step off the ladder.\n\nThe most Christ-like thing you can do today is to look at whatever privilege, power, or advantage you possess, and refuse to use it for your own insulation. Empty yourself. Take the posture of a servant in the exact place where you have the power to demand to be served.`,
    prayer: `Lord Jesus, my instinct is always to grasp for power, status, and comfort. Give me your mind. Teach me the terrifying, beautiful freedom of emptying myself for the sake of others. Amen.`,
  },
  'heb-12-1-2': {
    title: 'The Aerodynamics of Faith',
    reflection: `The imagery is of an ancient stadium. The saints of the past (the "cloud of witnesses") are not sitting in the stands judging; their lives are testifying that the race can be finished. The writer commands us to strip down. Notice he distinguishes between "weight" and "sin." Sin will obviously destroy you, but a weight is not necessarily evil: it is simply something that slows you down. A runner cannot sprint in an overcoat. But the secret to the endurance is not looking at your feet or obsessing over your speed; it is fixing your eyes exclusively on Jesus.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are often exhausted not because we are engaged in massive rebellion, but because we are carrying too much weight. We carry the weight of other people's expectations, the weight of constant distraction, the weight of our own ambitions.\n\nYou cannot run the race carrying a suitcase. The challenge today is to identify one specific "weight" that is not necessarily a sin, but is tangling your feet and slowing your pursuit of Christ. Drop it, and shift your gaze back to the finish line.`,
    prayer: `Lord, I am out of breath and tangled in things that are slowing me down. Give me the courage to drop the weights I have been carrying. Lock my eyes on you, the perfecter of my faith, so I can run with perseverance. Amen.`,
  },
  'rev-3-20': {
    title: 'The Courtesy of the King',
    reflection: `This verse is often used in evangelism, but Jesus is actually speaking to a church (Laodicea), a group of wealthy, self-satisfied believers who have locked Him outside their own fellowship. The image is astonishing. The Sovereign Lord, whose eyes are like fire and whose voice is like the roar of many waters, is standing outside a door like a humble guest. He does not kick the door down. He honors human agency. He knocks, and He speaks, offering the deepest form of ancient intimacy: sharing a meal. The King of the universe is waiting to be invited into the mess of the living room.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often treat God as a cosmic manager who lives in a distant office. But Jesus is asking for dinner. He wants access to the ordinary, unpolished spaces of our lives. We keep Him outside because we are embarrassed by the mess inside, or because we are content with our own self-sufficiency.\n\nIf your faith feels dry, it may be because you have left the King on the porch. Listen for the knock today. The solution is incredibly simple: turn the handle, open the door, and let Him sit at the table with you.`,
    prayer: `Jesus, forgive me for keeping you on the porch of my life while I manage the house on my own. I hear you knocking. I open the door to you today. Come in, sit at my table, and share this life with me. Amen.`,
  },
  'psalm-130-1-2': {
    title: 'The Voice from the Depths',
    reflection: `The psalmist does not pray from a place of spiritual triumph. He prays from 'the depths', the Hebrew imagery for the chaotic, drowning waters of the abyss. This is the prayer of a person who is entirely overwhelmed. The radical theology here is that the depths are not outside of God's jurisdiction. God's ear is attentive even to the voice that is drowning. He does not demand that we climb out of the abyss before we pray; He invites us to cry out from the bottom.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often feel that our prayers are invalid if we are depressed, failing, or overwhelmed. We think we need to clean ourselves up before God will listen. This text shatters that requirement. If you are in the depths today, do not waste your energy trying to pretend you are standing on solid ground. Let your plea for mercy be honest. The God of the heights is listening to the depths.`,
    prayer: `Lord, I am crying out to you from the depths. I cannot pull myself out. Hear my voice. Let your ears be attentive to my plea for mercy today. Amen.`,
  },
  'isa-43-1-2': {
    title: 'The Promise of Presence in the Fire',
    reflection: `God does not promise His people immunity from suffering. The text does not say 'if' you pass through the waters, but 'when'. Fire and flood are guarantees in a fractured world. The promise is not evasion; the promise is presence. 'I will be with you.' God claims ownership of His people ('you are mine'), and that ownership means He will walk directly into the floodwaters and the furnace with them, ensuring that the suffering will not be the final word.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When disaster strikes, our first conclusion is often that God has abandoned us, because we equate His love with a comfortable life. Isaiah redefines safety. True safety is not the absence of the flood; it is the presence of God in the flood. The invitation today is to stop demanding a life without fire, and to lean entirely on the One who promises to walk through it with you.`,
    prayer: `Father, I am terrified of the waters and the fire in front of me. Anchor my soul in your promise. Remind me that I belong to you, and that you are with me in the flood. Amen.`,
  },
  'lam-3-19-21': {
    title: 'The Discipline of Memory',
    reflection: `Jeremiah is drowning in the memory of his trauma. The wormwood and the bitterness are vivid metaphors for intense, bitter suffering. His soul is 'bowed down' by the intrusive repetition of his grief. But in verse 21, he executes a violent pivot of the mind: 'This I recall to my mind; therefore I have hope.' He does not try to erase the bitter memory; he intentionally introduces a superior memory: the memory of God's steadfast love. Hope is not a feeling here; it is the refusal to let trauma dictate the entire narrative.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Trauma has a way of hijacking our memory, forcing us to replay our worst moments until they feel like our only reality. Jeremiah offers a survival tactic. When the bitter memories threaten to pull you under, you must actively call to mind the character of God. The practice today is to intercept your spiraling thoughts with deliberate, stubborn remembrance of grace.`,
    prayer: `Lord, my mind is bowing down under the weight of bitter memories. Give me the strength to forcefully call your faithfulness to mind. Let my hope be anchored in your character. Amen.`,
  },
  'psalm-51-17': {
    title: 'The Acceptable Sacrifice',
    reflection: `David wrote this psalm after the catastrophic moral failure with Bathsheba. He knows that no amount of religious ritual can buy off God's anger. A million slaughtered bulls will not fix the wreckage of his sin. The only sacrifice God will not despise is the one thing we instinctively try to hide from Him: a broken and contrite heart. God is not looking for a polished religious performance; He is looking for the absolute surrender of a shattered ego.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we fail, our instinct is to manage our image, make excuses, or try to balance the scales with good deeds. David stops the cover-up. The most liberating thing you can do when you are crushed by your own failure is to hand the broken pieces directly to God without a PR spin. He does not despise the broken; He heals them.`,
    prayer: `God, I have nothing impressive to offer you today. I bring you the only acceptable sacrifice: a broken and contrite heart. Do not despise my failure. Heal me. Amen.`,
  },
  '2-cor-4-7-9': {
    title: 'The Theology of Jars of Clay',
    reflection: `In the ancient world, valuables were stored in thick, secure vaults. Paul uses a shocking metaphor: God has placed the ultimate treasure (the glory of the Gospel) into cheap, fragile, easily broken clay pots. The fragility is not a design flaw; it is the point. If the container were indestructible, people would praise the container. Because the container is weak, afflicted, and struck down, it becomes undeniable that the surviving power belongs entirely to God. Weakness is the stage for divine power.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We spend our lives trying to pretend we are titanium vaults, hiding our cracks and our weariness. Paul says the cracks are precisely where the light gets out. You do not have to be unbreakable to carry the glory of God. If you feel like a fragile, crumbling jar of clay today, you are the exact vessel God designed to demonstrate His surviving power.`,
    prayer: `Lord, I feel fragile and easily broken. Forgive my desperate attempts to look strong. Let my cracks display your surpassing power. Hold me together today. Amen.`,
  },
  'mark-4-39-40': {
    title: 'The Sleep of Sovereignty',
    reflection: `The disciples are experienced fishermen panicking in a lethal storm, while Jesus is asleep on a cushion. His sleep is not apathy; it is the profound rest of absolute sovereignty. When He wakes, He speaks to the chaos of the sea the way one scolds a disruptive child: 'Peace! Be still!' The storm instantly submits. But His question to the disciples is piercing: 'How is it that you have no faith?' He expected them to know that a boat carrying the Son of God could not sink, regardless of the weather.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often interpret God's silence during our crises as abandonment. We want Him to wake up and panic with us. But His calm is evidence of His control. The storm in your life is terrifying to you, but it is entirely subject to His voice. The invitation today is to stop demanding that God panic, and instead, rest in the boat with Him.`,
    prayer: `Jesus, the storm around me is loud, and I am terrified that you are asleep. Rebuke the chaos. Give me the faith to trust that a life anchored to you cannot sink. Amen.`,
  },
  'john-13-7': {
    title: 'The Postponement of Understanding',
    reflection: `Jesus is washing Peter's feet: an act of staggering divine humiliation that offends Peter's sense of propriety. Peter demands an explanation. Jesus refuses to give one in the moment, offering only a promise: 'you will understand later.' Jesus claims the right to act in our lives in ways that are deeply confusing, disorienting, and seemingly contradictory, asking for obedience before comprehension. Understanding is not a prerequisite for trust; it is the eventual reward.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are obsessed with the 'why' of our circumstances. We feel entitled to an explanation before we submit to the process. Jesus asks for the exact opposite. He is doing something in your life right now that makes no sense to you. The challenge is to let Him wash your feet (to let Him work in your heart) without demanding the blueprint first. The understanding will come later.`,
    prayer: `Lord, I am deeply confused by what you are allowing in my life right now. I surrender my demand for an immediate explanation. Help me to trust what you are doing in the dark. Amen.`,
  },
  'rom-8-26': {
    title: 'The Groaning Spirit',
    reflection: `Paul identifies a common, agonizing human experience: the paralysis of prayer. There are times when suffering is so dense, or confusion so profound, that we simply do not know what to ask for. We have no words. In this precise moment of weakness, the Holy Spirit steps in as our proxy. The Spirit does not offer polite, articulate sentences; He intercedes with 'groanings which can’t be uttered.' God the Spirit takes our inarticulate agony and translates it perfectly to God the Father.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `If you are too exhausted, too grieving, or too confused to pray today, do not add guilt to your burden. You do not need to construct a coherent theological argument to get God's attention. Your silence and your tears are already being translated by the Spirit. Rest in the profound comfort that you are being prayed for, even when you cannot pray.`,
    prayer: `Holy Spirit, I have no words left. I do not know what to ask for. Take my confusion and my groaning, and intercede for me according to the will of God. Amen.`,
  },
  'job-13-15': {
    title: 'The Paradox of Desperate Trust',
    reflection: `Job utters what might be the most staggering sentence in the entire book. His life is a smoking crater. He believes God is the one actively destroying him, and he says plainly that he has no hope left. Yet, in the same breath, he refuses to leave: 'Nevertheless, I will maintain my ways before him.' The Hebrew can also be heard as 'though he slay me, yet will I trust in him,' and both readings end in the same place, with a man still standing in front of God. This is not passive resignation. It is a fierce, wrestling, bleeding trust that refuses to let go of God, even when God seems like the enemy.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Faith is often presented as a serene, untroubled disposition. Job proves that true faith can look like a furious, heartbroken argument with the Almighty. You are allowed to be angry. You are allowed to demand answers. But true faith takes its argument directly to God, refusing to walk away. The practice today is to stay in the room with God, even if all you have is tears and questions.`,
    prayer: `Lord, my life feels like a paradox, and I am struggling to understand your hand in my pain. When my own hope has run out, give me the fierce grace to stay before you. Amen.`,
  },
  'psalm-88-18': {
    title: 'The Psalm Without a Resolution',
    reflection: `Psalm 88 is the darkest chapter in the Bible. It is a relentless, suffocating lament from a person suffering from chronic illness and isolation. Unlike almost every other psalm of lament, it does not end with a sudden pivot to praise. The final word in the Hebrew text is literally 'darkness.' Yet, this psalm is canonized. The Holy Spirit inspired it and preserved it. By doing so, God validates the experience of absolute, unresolved depression as a legitimate part of the life of faith.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `If you are in a season of darkness that refuses to lift, the church often makes you feel like a spiritual failure for not 'getting over it.' Psalm 88 is your defense attorney. You do not have to fake a breakthrough. The fact that you are still crying out to God, even when the only answer is darkness, is an act of profound, stubborn faith.`,
    prayer: `God, the darkness feels absolute, and the isolation is heavy. I have no praise left to offer today. Accept my raw lament as my prayer. Sit with me in the dark. Amen.`,
  },
  'matt-26-39': {
    title: 'The Agony of the Cup',
    reflection: `In Gethsemane, the Son of God is sweating blood, terrified of the impending cross. He prays for an escape hatch: 'let this cup pass away from me.' The humanity of Jesus is on full, agonizing display. He does not want to suffer. But the turning point of human history hinges on the next phrase: 'nevertheless, not what I desire, but what you desire.' He subordinates His legitimate human desire for safety to the terrifying, redemptive will of the Father. This is the ultimate definition of obedience.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are often taught that if we just have enough faith, God will give us what we want. Gethsemane shatters that theology. Sometimes, the cup does not pass. True faith is not the ability to command God to change our circumstances; it is the agonizing, beautiful surrender to His ultimate purpose, even when it costs us everything.`,
    prayer: `Father, I am begging for this cup of suffering to pass from me. But if it cannot, give me the strength of Christ to say: nevertheless, not my will, but yours be done. Amen.`,
  },
  'john-20-27-28': {
    title: 'The Wounds of God',
    reflection: `Thomas missed the initial resurrection appearance and demanded empirical proof. When Jesus finally appears, He does not scold Thomas for his skepticism. He accommodates it. He offers His scars. The profound theological reality here is that Jesus kept His wounds after the resurrection. The scars are not a flaw in His glorified body; they are His eternal credentials of love. Thomas touches the trauma of God, and his skepticism instantly collapses into the highest christological confession in the Gospel: 'My Lord and my God!'\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often feel shame over our doubts, believing that God is disgusted by our need for proof. This passage reveals a Savior who moves toward the skeptic. Furthermore, it reminds us that our God knows what it is to be wounded. If you are struggling to believe today, you don't need a philosophical argument; you need to look at the scars of the God who suffered for you.`,
    prayer: `Jesus, I am struggling with doubt and I need reassurance. Thank you that you do not despise my questions. Let me see your scars, and let my doubt turn into worship. Amen.`,
  },
  'luke-22-31-32': {
    title: 'The Sifting and the Surety',
    reflection: `Jesus informs Peter of a terrifying reality: Satan has requested permission to crush him, and God has allowed it. But Jesus does not say, 'I prayed that you won't be sifted.' He says, 'I prayed for you, that your faith wouldn’t fail.' Jesus knows Peter is about to violently deny Him. But Jesus looks past the impending failure to the eventual restoration: 'when once you have turned again.' Peter's survival does not depend on his own courage, which is about to evaporate; it depends entirely on the intercession of Christ.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we undergo intense spiritual or emotional sifting, we assume we are outside of God's protection. But the sifting is often permitted to destroy our deadly self-reliance. Your security does not rest on your flawless performance; it rests on the fact that the Son of God is actively praying for you right now. Your failure will not be fatal.`,
    prayer: `Lord, the sifting is intense, and my courage is failing. I take refuge in the fact that you are praying for me. Hold my faith together when I cannot hold it myself. Amen.`,
  },
  'psalm-27-13-14': {
    title: 'Confidence in the Waiting',
    reflection: `David is surrounded by false witnesses and violent enemies. The pressure is crushing. Verse 13 is a gasp for air: 'I am still confident of this: I will see the goodness of the LORD in the land of the living.' He refuses to postpone God's goodness entirely to the afterlife. He expects grace here, in the dirt and blood of the present world. But the mechanism for experiencing this is grueling: 'Wait for the LORD.' Waiting requires an active, muscular courage. It is the refusal to panic and take matters into your own hands.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are a culture that demands immediate resolution. When God delays, we assume He is denying. David challenges us to an active, courageous waiting. The command to 'let your heart take courage' implies that courage is a choice you make while waiting in the dark. Do not abandon your post today. The goodness of God is coming.`,
    prayer: `God, I am exhausted from waiting, and I am tempted to take control of the situation. Give my heart the courage to stay at my post. Let me see your goodness in the land of the living. Amen.`,
  },
  'isa-54-10': {
    title: 'The Unshakeable Covenant',
    reflection: `In the ancient world, mountains were the symbols of ultimate permanence and stability. Isaiah uses apocalyptic imagery: even if the most permanent fixtures of the earth dissolve into chaos, there is one reality that will not fracture: God's 'covenant of peace.' This is not a contract based on our performance; it is a one-sided promise anchored entirely in the 'compassion' of the Lord. The steadfast love (hesed) of God is more durable than geology.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When the structures of our lives (our health, our careers, our relationships) begin to shake and crumble, we feel like we are in freefall. Isaiah offers a tether. The things you thought were permanent may depart, but the steadfast love of God will not. If your mountains are shaking today, shift your weight onto the only promise that survives the earthquake.`,
    prayer: `Father, the foundations of my life feel like they are shaking, and I am terrified. Anchor my soul to your covenant of peace. Remind me that your steadfast love outlasts the mountains. Amen.`,
  },
  '1-kings-19-4': {
    title: 'The Exhaustion of the Prophet',
    reflection: `Elijah has just defeated the prophets of Baal and called down fire from heaven. But one threat from Jezebel breaks him. He runs into the desert, collapses under a juniper tree, and asks God to kill him. He is suffering from profound physical, emotional, and spiritual burnout. The remarkable thing is God's response. God does not rebuke his lack of faith or give him a theological lecture. God lets him sleep, and sends an angel to bake him bread. God treats the prophet's depression with radical, practical tenderness.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often spiritualize our exhaustion, assuming that our depression or burnout is a sign of spiritual failure. This text gives us permission to be entirely, humanly depleted. Sometimes the most spiritual thing you can do is not to pray harder, but to sleep, eat, and let God care for your physical body. You do not have to be strong today.`,
    prayer: `Lord, I am depleted, exhausted, and running on empty. Thank you that you do not rebuke my frailty. Give me the grace to stop striving, to rest, and to receive your practical care. Amen.`,
  },
  'psalm-139-11-12': {
    title: 'The Illumination of the Dark',
    reflection: `The psalmist contemplates the terrifying possibility of being swallowed by absolute darkness, whether literal danger, depression, or hiding from God. But he arrives at a stunning realization: darkness is only an obstacle to human eyes. To the Creator of light, the darkness is utterly transparent. 'The night shines as the day.' God does not need to turn on a light to find us in the abyss; His presence is the light that penetrates the thickest gloom.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When depression or anxiety descends, it feels like a heavy blanket that cuts us off from God and humanity. We feel hidden and lost. This psalm promises that your darkness does not confuse God. He can see you perfectly in the pitch black. You do not have to find your way back to the light; the Light has already found you in the dark.`,
    prayer: `God, the darkness feels overwhelming, and I feel entirely lost. Remind my soul that the night is not dark to you. See me in this place, and sit with me until the light returns. Amen.`,
  },
  'rom-5-3-5': {
    title: 'The Chain Reaction of Suffering',
    reflection: `Paul makes a claim that sounds insane to modern ears: 'we also rejoice in our sufferings.' He is not a masochist; he rejoices because he understands the mechanics of grace. Suffering is the catalyst for a divine chain reaction. It produces perseverance (the muscle to keep going), which produces proven character (a soul tested in the fire), which produces hope (an unshakeable confidence in God). This hope 'doesn’t disappoint us' because it is not based on human optimism, but on the Holy Spirit poured into our hearts.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We typically view suffering as a meaningless interruption to our lives. Paul demands that we view it as a forge. Your pain is not random, and it is not wasted. It is the exact tool God is using to forge a bulletproof hope in your soul. The challenge today is to stop fighting the process, and let the suffering do its holy work.`,
    prayer: `Lord, I despise this suffering, and I want an exit. Change my perspective. Let this pain produce perseverance, proven character, and an unshakeable hope that will not disappoint me. Amen.`,
  },
  'heb-11-1': {
    title: 'The Architecture of Faith',
    reflection: `The writer defines faith not as a blind leap in the dark, but as a solid, structural reality. 'Assurance' (hypostasis) is a word used for a title deed or a foundation. 'Proof' (elenchos) is the legal evidence presented in a courtroom. Faith is treating the promises of God as absolute, concrete realities, even when they are completely invisible to the physical eye. It is the ability to live in the present based on the absolute certainty of God's future.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are trained to only trust what we can see, measure, and control. Biblical faith demands a completely different operating system. It asks you to bet your entire life on a God you cannot see. If your circumstances look bleak today, faith is the defiant refusal to let the visible world have the final say. Hold the title deed of God's promise.`,
    prayer: `Father, my eyes are overwhelmed by the visible problems around me. Give me the assurance of things hoped for. Let my faith be a solid foundation when everything else gives way. Amen.`,
  },
  '2-cor-1-8-9': {
    title: 'The Death of Self-Reliance',
    reflection: `Paul, the great apostle, admits to an episode of absolute psychological and physical collapse. He was 'weighed down exceedingly, beyond our power,' and 'despaired even of life.' He felt the executioner's sword on his neck. But then he reveals the theological purpose of this absolute crushing: 'that we should not trust in ourselves, but in God who raises the dead.' God allowed the pressure to exceed Paul's human capacity so that his illusion of self-reliance would be permanently shattered.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we are pushed beyond our limits, we feel like we are failing. Paul says that reaching the end of your strength is actually the beginning of true faith. If you are utterly burdened today, do not try to manufacture more strength. Let your self-reliance die, and fall entirely on the God who raises the dead. You are exactly where He wants you.`,
    prayer: `Lord, I am burdened beyond my strength, and I am despairing. I have nothing left. Break my illusion of self-reliance, and teach me to rely entirely on the God who raises the dead. Amen.`,
  },
  'romans-12-1-2': {
    title: 'The Living Sacrifice and the Renewed Mind',
    reflection: `Paul pivots from eleven chapters of soaring theology into concrete ethics with two words: 'therefore' and 'mercy.' True worship is not a ritual performed in a designated building; it is the offering of ordinary physical bodies (our schedules, desires, appetites, and energy) as a continuous living sacrifice. Conformity to this world happens passively by default, like water taking the shape of a mold. Transformation requires the deliberate, daily renewal of the mind through truth.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Every commercial, feed, and cultural pressure works to conform your mind to anxiety, consumerism, and self-protection. If you do not intentionally renew your mind, the culture will disciple you by default. The practical invitation is to inspect where your thoughts naturally run when unprompted, and offer your daily physical routine back to God as an act of intelligent worship.`,
    prayer: `Father, I present my body and my mind to you today as a living sacrifice. Break the patterns of this world in my thinking, renew my perspective, and let me discern your good and perfect will. Amen.`,
  },
  'matt-6-25-34': {
    title: 'The Cure for Frantic Care',
    reflection: `Jesus does not command us not to plan; He commands us not to be consumed by anxious care. He points to the birds and the lilies not as a call to laziness, but as a proof of Fatherly care. Worry is functionally a declaration that God has abandoned the universe and that we must keep all things running by our own nervous sweat. Jesus re-centers reality: your heavenly Father knows what you need before you ask.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Modern life trains us to borrow trouble from next week, next month, and next year. We live in future catastrophes that never arrive. Jesus offers a boundary: each day has enough trouble of its own. Your responsibility is today; God's sovereignty covers tomorrow. Seek His kingdom first today, and let the Father manage the horizon.`,
    prayer: `Jesus, forgive me for living as though you have forgotten me. Deliver me from the frantic urge to control tomorrow. I seek your kingdom today; provide what I need for this single day. Amen.`,
  },
  'psalm-91-1-4': {
    title: 'Under the Shadow of the Almighty',
    reflection: `Psalm 91 does not promise an immune system against trouble; it promises a refuge within it. To 'dwell in the secret place' is to make God your permanent habitat rather than an emergency shelter you visit only during a storm. The imagery of wings and feathers is tender and fierce: like a mother bird shielding her brood, God puts His own presence between His children and the arrows of the dark.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When fear threatens to expose us, we instinctively construct flimsy shelters of money, control, or avoidance. Psalm 91 invites us to relocate our sense of safety entirely. The arrow may fly, but the shelter of the Most High is impregnable. You are not at the mercy of chaotic forces; you are guarded by sovereign love.`,
    prayer: `Most High God, I make you my dwelling place today. Under your wings I seek refuge. Deliver me from the snare of fear, and let your faithfulness be my shield and rampart. Amen.`,
  },
  'galatians-5-22-23': {
    title: 'The Organic Harvest of the Spirit',
    reflection: `Paul speaks of 'fruit,' not 'factory goods.' You do not manufacture love, joy, peace, and patience through willpower and gritted teeth. Fruit is the natural, organic byproduct of a branch remaining connected to the living vine. When you try to produce Christian character in your own strength, you produce legalism or burnout. When you abide in the Spirit, the fruit grows inevitably over time.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often approach our character flaws with an industrial mindset: 'I need to force myself to be patient today.' This almost always ends in frustration. The Christian life is not self-improvement; it is Spirit-cultivation. If you lack kindness or gentleness today, your primary task is not to strain harder, but to draw nearer to Christ in quiet surrender.`,
    prayer: `Holy Spirit, cultivate your fruit in my heart. Where there is bitterness, grow love; where there is anxiety, grow peace; where there is frustration, grow patience. I yield to your life in me. Amen.`,
  },
  'colossians-3-12-17': {
    title: 'The Wardrobe of Holy Compassion',
    reflection: `Paul uses the metaphor of putting on clothes: as God's chosen and beloved, we are to clothe ourselves in heartfelt compassion, kindness, humility, gentleness, and patience. And over all these virtues, we put on love, which binds everything together in perfect harmony. Peace is not just a personal feeling; it is called to be the 'umpire' (rule) in the corporate body of Christ.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Every morning you choose what clothes to put on; Paul says you must make the same deliberate choice with your relational posture. Before you enter a meeting, a conversation, or a family room, choose to put on gentleness. When someone offends you, forgive as Christ forgave you. Let the peace of Christ referee your reactions today.`,
    prayer: `Lord Jesus, clothe my soul in your kindness and humility. Forgive my quickness to take offense. Let your peace rule in my heart, and let everything I do be done in your name with thanksgiving. Amen.`,
  },
  'ephesians-2-8-10': {
    title: 'Crafted by Grace for Good Works',
    reflection: `Grace destroys both despair and pride in a single breath. Salvation is not your achievement; it is God's unconditional gift, leaving zero room for boasting. But Paul immediately adds: we are His 'workmanship' (poiema: masterpiece), created in Christ Jesus for good works that God prepared beforehand. You are not saved by good works, but you are saved for them.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we feel unworthy, grace reminds us that our acceptance was never based on our performance. When we feel aimless, God's workmanship reminds us that our lives have divine design and purpose. You do not need to invent a destiny; you simply need to walk in the good works of love, service, and faithfulness God has placed before you today.`,
    prayer: `Father, thank you that I am saved entirely by grace through faith. Free me from the exhaustion of trying to earn your love. Show me the good works you have prepared for me to walk in today. Amen.`,
  },
  'john-15-4-5': {
    title: 'The Branch, the Vine, and True Vitality',
    reflection: `Jesus uses an unmistakable biological truth: a detached branch cannot produce a single grape. It can wither, rot, or be burned, but it cannot bear fruit. 'Apart from me you can do nothing.' This is not an insult; it is reality. The spiritual life is not an imitation of Jesus from afar; it is the vital flow of His life through us as we remain intimately connected in prayer and obedience.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We live in an accomplishment-driven culture that measures value by immediate output and speed. Jesus reverses the priority: abiding precedes producing. If your spiritual life feels dry and strained, stop trying to produce fruit on your own. Slow down, return to the Vine, and let His life flow through your soul again.`,
    prayer: `Jesus, you are the Vine and I am the branch. Forgive me for trying to live and work apart from you. Prune what is dead in me, deepen my connection to you, and let your life bear fruit through me. Amen.`,
  },
  'psalm-103-1-5': {
    title: 'Bless the Lord: An Act of Defiant Memory',
    reflection: `David commands his own soul: 'Bless the LORD, and forget not all his benefits.' This is not a polite devotional poem; it is an active spiritual discipline. The human heart suffers from severe spiritual amnesia, easily forgetting years of deliverance the moment a new crisis appears. David counteracts this by naming God's mercies: He forgives iniquity, heals diseases, redeems from the pit, and crowns with steadfast love.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When discouragement sets in, your feelings will tell you that God has never done anything for you. That is when you must command your soul to remember. Rehearse the times God sustained you, forgave you, and pulled you out of the pit. Memory is the fuel of present faith.`,
    prayer: `Bless the Lord, O my soul! Forgive my amnesia, Father. I remember your benefits today: your forgiveness, your healing, your steadfast love. Renew my youth and strength like the eagle's. Amen.`,
  },
  '1-peter-5-6-7': {
    title: 'Humbled Under the Mighty Hand',
    reflection: `Peter connects two things we often separate: humility and anxiety. 'Humble yourselves under the mighty hand of God... casting all your anxieties on him, because he cares for you.' Carrying anxiety is often a subtle form of pride: the belief that we are smart enough and strong enough to carry the universe on our shoulders. Humility is acknowledging that God is God and we are not, and handing the burden over.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When you refuse to cast your anxieties on God, you are essentially saying, 'I can manage this better than God can.' That pride will crush you. Humility looks like taking the specific problems you cannot solve and releasing them into the hands of the One who genuinely cares for you.`,
    prayer: `Lord, I humble myself under your mighty hand. I confess my pride in trying to control what I cannot change. I cast all my anxieties on you right now, trusting that you care for me. Amen.`,
  },
  'psalm-1-1-3': {
    title: 'Planted by Streams of Living Water',
    reflection: `Psalm 1 establishes the two paths of human life: the path of the chaff (weightless, blown by every wind of circumstance) and the path of the tree (rooted, deep, nourished by water). The difference is what the soul delights in. When the soul meditates on God's truth day and night, it develops roots that draw nourishment even in scorching drought. Its leaf does not wither because its source is subterranean and eternal.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We are bombarded with competing counsels and noisy opinions that leave us spiritually shallow and easily shaken. If you want resilience in hard seasons, you must plant your roots in something deeper than cultural chatter. A few minutes of quiet immersion in Scripture each morning will anchor your entire day.`,
    prayer: `Lord, plant my soul deep by your streams of living water. Deliver me from shallow distractions, and let your word nourish my thoughts so that I may bear faithful fruit in every season. Amen.`,
  },
  'isaiah-55-1-3': {
    title: 'The Free Banquet of the Thirsty',
    reflection: `Isaiah issues an astonishing invitation to the bankrupt and exhausted: 'Come, buy wine and milk without money and without price.' Why spend your money on what is not bread, and your labor on what does not satisfy? Humanity spends enormous spiritual and emotional capital trying to satisfy the ache of the soul with things that only leave it hungrier. God offers the deepest satisfaction as a free gift of grace.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Notice where you run when you are exhausted or lonely: shopping, scrolling, achievement, approval. None of it is bread; none of it satisfies. God invites you to stop spending your life on counterfeit nourishment and come to Him with empty hands. Turn your ear, come to the waters, and your soul will live.`,
    prayer: `Father, forgive me for spending my energy on things that leave my soul empty. I come to your waters today without currency or pretense. Satisfy my thirst with your everlasting covenant of love. Amen.`,
  },
  'matthew-7-7-11': {
    title: 'The Father’s Good Gifts and Persistent Prayer',
    reflection: `Jesus uses three progressive verbs: ask, seek, knock. Prayer is not a one-time transaction; it is an ongoing, relational pursuit. And Jesus anchors this pursuit in the character of the Father. If flawed human parents know how to give good gifts to their children, how much more will your Father in heaven give good things to those who ask Him? God does not give stones when you ask for bread.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When answers to prayer are delayed, we easily slip into the suspicion that God is stingy, distant, or mocking us. Jesus shatters that slander. God is a good Father. Keep asking, keep seeking, keep knocking. If the door hasn't opened yet, trust that the Father is preparing either the room or the child who will enter it.`,
    prayer: `Good Father, thank you that you do not give stones when I ask for bread. Give me the faith to keep knocking, the patience to keep seeking, and the confidence that your gifts are always good. Amen.`,
  },
  '2-cor-4-16-18': {
    title: 'Renewed in the Hidden Places',
    reflection: `Paul does not deny that the physical body, emotional energy, and earthly circumstances decay. 'Our outward person is decaying.' But that decay is not the whole story. Simultaneously, in the secret place of communion with God, 'our inward person is renewed day by day.' What feels like crushing affliction in the present is, in the mathematics of eternity, 'light' and 'for the moment,' working for us an eternal weight of glory.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When you look in the mirror or look at your bank account, you see the visible, temporary world. It can feel like you are losing ground. Paul asks you to adjust your focal length. Look not at what is seen, but at what is unseen. God is renewing your soul today in ways the physical eye cannot detect.`,
    prayer: `Lord, when my body is tired and circumstances wear me down, renew my inner self by your Spirit. Fix my eyes on the unseen, eternal realities, and let me rest in your eternal weight of glory. Amen.`,
  },
  'revelation-21-3-4': {
    title: 'No More Tears: The Final Consolation',
    reflection: `The biblical story ends not with humans floating up to a disembodied heaven, but with God coming down to dwell with humanity. 'Behold, the dwelling place of God is with man.' And in that holy city, the Creator of the cosmos does something breathtakingly intimate: He personally wipes away every tear from their eyes. Death, mourning, crying, and pain will be permanently banished because the old order has passed away.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Grief and sorrow are real, but they are not ultimate. The tears you cry in this life are not forgotten; they are the exact tears God will one day wipe away with His own hand. When sorrow feels bottomless today, remember the destination: the story ends with restoration, joy, and the permanent presence of God.`,
    prayer: `Lord God, when grief is heavy, comfort my heart with the promise of your new creation. Thank you that tears and death do not have the final word. Come, Lord Jesus, and dwell with us. Amen.`,
  },
  'john-10-10-11': {
    title: 'The Abundant Life of the Good Shepherd',
    reflection: `Jesus draws a sharp contrast between the thief and the Shepherd. The thief comes only to steal, kill, and destroy: draining joy, distorting truth, and leaving the soul impoverished. Jesus comes with a completely opposite mandate: 'that they may have life, and may have it abundantly.' And the cost of that abundance is borne entirely by the Shepherd Himself, who lays down His life for the sheep.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `The enemy constantly lies about God, suggesting that following Christ will make your life narrow, boring, and miserable. Jesus says the exact opposite: true abundance (peace, joy, purpose, and deep life) is found only in following the Shepherd who died to save you. Refuse the thief's counterfeit promises today, and trust the Good Shepherd's care.`,
    prayer: `Jesus, Good Shepherd, thank you that you laid down your life for me. Protect me from the lies of the enemy, lead me into your abundant life, and let me hear your voice above all others today. Amen.`,
  },
  'psalm-27-4': {
    title: 'The Single Desire',
    reflection: `David writes from a place of intense military and political peril, yet his priority is singular: to dwell in the house of the Lord and gaze upon His beauty (noam). In Hebrew, 'noam' denotes delightful graciousness and loveliness. While his enemies demand strategy and defense, David retreats into contemplative adoration. The soul that gazes upon the beauty of God finds that the terrifying size of earthly problems shrinks in proportion.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Modern life fractures our attention across hundreds of competing anxieties and endless to-do lists. We believe our security depends on hyper-vigilance. David models a radical simplification: center your core desire on God's presence, and let everything else find its proper orbit around Him.`,
    prayer: `Lord, quiet my scattered mind. One thing I ask: to dwell in your presence, gaze on your beauty, and let your peace steady my soul today. Amen.`,
  },
  'psalm-40-1-3': {
    title: 'The Solid Rock and the New Song',
    reflection: `The psalmist uses vivid imagery of the 'miry clay', a place where every attempt to free yourself only pulls you deeper. Salvation is not self-extraction; it is being pulled up by the hand of God. God sets the believer's feet on solid bedrock and places a 'new song' in the mouth: a fresh testimony of unmerited rescue that inspires others to trust.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we are stuck in emotional paralysis or persistent discouragement, trying harder often increases the despair. Psalm 40 invites us to stop thrashing and start crying out. God bends low to lift the soul that admits its helplessness, anchoring your steps in grace.`,
    prayer: `Father, draw me up out of the miry clay of despair. Set my feet upon your rock, steady my steps, and fill my heart with a new song of praise. Amen.`,
  },
  'psalm-119-105': {
    title: 'The Light for the Immediate Step',
    reflection: `In the ancient Near East, travelers carried small clay oil lamps strapped to their ankles. These lamps did not illuminate the distant road; they cast light only on the very next step. God's Word is designed as a foot-lamp (ner), not a stadium floodlight. It demands a walking faith where trust is renewed with each stride rather than calculated from a distant map.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often demand that God show us the five-year plan before we take a step of obedience. But spiritual formation happens in the rhythm of daily guidance. If you do not have answers for tomorrow, ask what obedience looks like for the next fifteen minutes.`,
    prayer: `Lord, thank you that your Word is a lamp to my feet. Give me the trust to walk in the light you provide for today, leaving tomorrow in your hands. Amen.`,
  },
  'psalm-146-5-6': {
    title: 'The Creator Who Keeps Truth Forever',
    reflection: `The psalmist warns against putting ultimate trust in mortal princes, whose breath departs and plans perish. Instead, true blessedness belongs to the person anchored in the Maker of heaven and earth, who 'keeps truth forever' (emet). God's faithfulness is not an occasional mood; it is as durable and foundational as the laws of creation itself.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We frequently anchor our emotional stability in human institutions, economic forecasts, or the approval of others. When these falter, we experience existential vertigo. Psalm 146 calls us to relocate our foundation onto the eternal Creator who never breaks covenant.`,
    prayer: `Maker of heaven and earth, forgive me for leaning on fragile earthly props. You keep truth forever. Be my help and my unshakeable hope today. Amen.`,
  },
  'isaiah-30-15': {
    title: 'The Strength of Sacred Stillness',
    reflection: `Israel was tempted to make frantic military alliances with Egypt to save themselves from Assyria. God intervened with a shocking counter-strategy: 'You will be saved in returning and rest. Your strength will be in quietness and in confidence.' In Hebrew, 'shuvah' (returning/rest) means turning away from self-effort and collapsing into divine sufficiency.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When anxiety spikes, our cultural reflex is acceleration: more emails, more frantic calls, more striving. God declares that your greatest spiritual power is found in deliberate, trusting stillness. Step off the treadmill and let God be God.`,
    prayer: `Holy One of Israel, silence my frantic striving. Teach my soul the deep, quiet strength of resting entirely in your sovereign care. Amen.`,
  },
  'isaiah-43-18-19': {
    title: 'Rivers in the Wasteland',
    reflection: `God tells His exile people not to dwell exclusively on the former exodus, because He is about to do something entirely new. In a scorched wasteland, God carves supernatural rivers. The wilderness is not a barrier to divine power; it is the exact landscape where God displays His miraculous supply.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often look backward in regret or assume our best days with God are behind us. Isaiah declares that God is present in your current dry season, ready to spring forth fresh life. Open your spiritual eyes to the quiet streams opening around you.`,
    prayer: `Lord, forgive my fixation on past failures and former glories. Open my eyes to the new work of grace you are doing in my desert today. Amen.`,
  },
  'jeremiah-31-3': {
    title: 'The Age-Old Covenant of Mercy',
    reflection: `Speaking to a fractured, grieving nation, God declares His eternal posture: 'Yes, I have loved you with an everlasting love (ahavat olam). Therefore I have drawn you with loving kindness (hesed).' This love predates our existence and outlasts our failures. It is uncaused by human merit and unbroken by human frailty.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Many believers live under the subconscious dread that God is constantly on the verge of giving up on them. Jeremiah 31:3 shatters that fear. God's covenant love is not probationary; it is an eternal, steadfast pursuit of your heart.`,
    prayer: `Father, let the profound reality of your age-old love penetrate my doubts. Rest my soul in your unfailing mercy today. Amen.`,
  },
  'lamentations-3-24': {
    title: 'The Lord as Our Sufficient Portion',
    reflection: `Jeremiah sits amidst the smoking ruins of Jerusalem. Everything material, national, and religious has been burned to ash. In the absolute void, the prophet makes his claim: 'The Lord is my portion (heleq), says my soul; therefore I will hope in Him.' The term 'portion' evokes the Levites, who received no earthly land because God Himself was their inheritance.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When loss strips away your external security, you discover what your soul has actually been resting on. If God is your portion, your true wealth can never be stolen, burned, or depreciated. You have an inheritance that outlasts catastrophe.`,
    prayer: `Lord, when everything else is stripped away, remind me that you are my portion. In you alone my hope is indestructible. Amen.`,
  },
  'micah-7-8': {
    title: 'The Defiance of Rising Again',
    reflection: `Micah speaks in the voice of the fallen believer confronting the mocking enemy: 'Don’t rejoice against me, my enemy. When I fall, I will arise. When I sit in darkness, the Lord will be a light to me.' The fall is acknowledged without excuses, but despair is forbidden. The darkness is not a permanent grave; it is a temporary room illuminated by God.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we fail morally, relationally, or professionally, shame tells us to stay down and accept defeat. Micah models holy resilience. Grace does not pretend you didn't stumble; grace empowers you to stand back up because God is your rising light.`,
    prayer: `Lord, though I have fallen and sit in darkness, be my light today. Give me the grace to rise again and walk in your forgiveness. Amen.`,
  },
  'matthew-6-26-27': {
    title: 'The Mathematics of Fatherly Care',
    reflection: `Jesus presents an argument from the lesser to the greater. The sparrows neither sow nor gather into barns, yet the Heavenly Father feeds them. If God attends to common birds, will He neglect the children created in His image? Jesus points out the sheer practical futility of worry: it cannot add one moment to your life.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Worry is an exhausting attempt to play God, trying to manage a universe we did not create. Jesus invites you to retire from the role of cosmic manager. Do your faithful work today, and let your Heavenly Father care for the outcomes.`,
    prayer: `Jesus, deliver me from the exhausting delusion of anxious control. Remind me of my Father's faithful care and give me peace for today. Amen.`,
  },
  'matthew-28-20': {
    title: 'The Unbroken Promise of Presence',
    reflection: `The final sentence of Matthew's Gospel is not a new command, but an eternal promise: 'Behold, I am with you always (meth hymon eimi), even to the end of the age.' The Great Commission is enclosed within the reality of Christ's abiding companionship. We are never sent into ministry, trials, or mundane duties unaccompanied.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Loneliness often tricks us into believing we are carrying life's burdens in isolation. Jesus promises His personal presence in every room you enter, every conversation you hold, and every quiet sorrow you endure. You are never alone.`,
    prayer: `Lord Jesus, thank you for your constant companionship. Help me walk through today with deep awareness of your living presence beside me. Amen.`,
  },
  'mark-10-27': {
    title: 'The Realm of Divine Possibility',
    reflection: `Jesus looks directly at His stunned disciples and makes an absolute distinction between human capacity and divine power: 'With men it is impossible, but not with God, for all things are possible with God.' Human striving reaches a hard ceiling; divine grace operates from the realm of resurrection life.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When you face a broken relationship, a stubborn habit, or a hopeless circumstance, human analysis will always declare it impossible. Mark 10:27 invites you to bring your impossibility to the God who creates out of nothing.`,
    prayer: `Almighty God, where my human wisdom and strength hit a dead end, let your grace begin. I trust that all things are possible with you. Amen.`,
  },
  'luke-1-78-79': {
    title: 'The Dawn of Tender Mercy',
    reflection: `Zechariah prophesies of the Messiah using the breathtaking phrase 'the tender mercy of our God' (literally, the compassionate inner bowels of God). Through this mercy, the 'dawn from on high' (anatole) visits those sitting in death's dark shadow, not to condemn them, but to guide their feet into the way of peace (shalom).\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When our lives are overshadowed by grief or guilt, we instinctively brace for judgment. Luke reveals that God approaches human darkness with dawn, warmth, and gentle guidance. Step into the morning light of His mercy.`,
    prayer: `Merciful Father, let the dawn of your tender mercy shine upon my shadowed places today, and guide my steps in your way of peace. Amen.`,
  },
  'luke-8-15': {
    title: 'The Quiet Labor of Patient Fruit',
    reflection: `In the Parable of the Sower, the good soil represents those who hear the Word, hold it fast in an honest and good heart, and 'produce fruit with perseverance' (hypomone). Spiritual growth is not an instantaneous flash; it is the quiet, patient subterranean work of roots deepening through changing seasons.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Our culture expects instant results and overnight transformations. Jesus reminds us that character and holiness are harvested through slow, stubborn faithfulness. Do not grow discouraged by slow progress; keep holding fast to the seed of truth.`,
    prayer: `Lord, give me a patient and generous heart. Keep me rooted in your truth so that I may bear lasting fruit through every season. Amen.`,
  },
  'john-8-12': {
    title: 'The Light That Defeats the Shadow',
    reflection: `Jesus spoke these words in the Temple treasury during the Feast of Tabernacles, where massive golden candelabras illuminated all of Jerusalem. Standing against that backdrop, Jesus claims to be the cosmic Light of the world. Whoever follows Him will not merely see light; they will possess the 'light of life' within their soul.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Darkness has no creative power of its own; it is simply the absence of light. When confusion or moral darkness threatens to overwhelm you, you do not have to fight the darkness directly. Follow Christ, and His light will naturally scatter the shadows.`,
    prayer: `Jesus, Light of the World, illuminate my decisions, scatter my confusion, and fill my life with your radiant truth today. Amen.`,
  },
  'john-14-1-3': {
    title: 'The Prepared Place of Eternal Belonging',
    reflection: `On the night before His execution, Jesus comforts His terrified disciples with a promise of homecoming: 'In my Father’s house are many homes... I am going to prepare a place for you.' In ancient Jewish wedding customs, the bridegroom returned to his father's house to build an addition for his bride. Jesus frames eternity not as a distant cloud, but as an intimate homecoming.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often feel homeless or displaced in this world, carrying a deep homesickness of the soul. Jesus assures you that your true home is already prepared and secured by His blood. Let this eternal anchor steady your temporary journey.`,
    prayer: `Lord Jesus, thank you for preparing a permanent place for me in your Father's house. Calm my troubled heart with the certainty of your promises. Amen.`,
  },
  'romans-5-1-5': {
    title: 'The Hope That Refuses to Disappoint',
    reflection: `Paul traces a golden chain of grace: justification leads to peace with God, which allows us to rejoice even in tribulations. Affliction (thlipsis) produces endurance, endurance character, and character hope. This hope does not put us to shame because God's love has been poured directly into our hearts by the Holy Spirit.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Human optimism depends on favorable circumstances and often leads to disappointment. Christian hope is forged in the furnace of suffering and anchored in the unshakeable love of God. Your pain is being used by God to build unbreakable hope.`,
    prayer: `Holy Spirit, pour the love of God into my heart today. Teach me to endure with grace and let my hope remain unshakeable. Amen.`,
  },
  'romans-8-31-32': {
    title: 'The Advocate Beyond All Accusation',
    reflection: `Paul asks the ultimate rhetorical question: 'If God is for us, who can be against us?' He anchors this claim in the supreme proof of Calvary: God did not spare His own Son, but delivered Him up for us all. If God already gave the ultimate treasure, He will certainly not withhold the daily grace we need to persevere.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When self-doubt or condemnation whispers that God is angry with you, look at the Cross. The Father who gave His Son for you when you were weak is not going to abandon you in your current struggle. God is decisively on your side.`,
    prayer: `Father, when accusations and fears rise in my heart, remind me of the Cross. Thank you that you are for me and will never let me go. Amen.`,
  },
  '1-cor-10-13': {
    title: 'The Faithfulness That Carries You Through',
    reflection: `Paul offers two profound guardrails for the struggling believer: your temptation/trial is common to humanity, and God is faithful (pistos). God will not allow the pressure to exceed the grace He supplies, but will make 'the way of escape' (ekbasis) so that you can bear it without capitulating.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When trials intensify, the enemy whispers that your suffering is unique, shameful, and unbearable. Scripture counters with the faithfulness of God. The trial is measured by sovereign hands, and grace is provided to stand firm through it.`,
    prayer: `Faithful God, thank you that no trial is beyond your sovereign grace. Provide the way through today and give me strength to stand. Amen.`,
  },
  '2-cor-5-17': {
    title: 'The Total Arrival of the New Creation',
    reflection: `Paul uses cosmic terminology: 'If anyone is in Christ, he is a new creation (kaine ktisis). The old things have passed away. Behold, all things have become new.' In Christ, we do not merely receive behavioral modification; we are translated into the resurrected life of God's new world.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often let our past mistakes, family patterns, or old failures define our identity. Paul declares that your old biography has been buried in Christ's tomb. You are a citizen of the new creation. Walk in the dignity of who you now are.`,
    prayer: `Lord, thank you that in Christ I am a new creation. Free me from the gravitational pull of old regrets and let me walk in newness of life. Amen.`,
  },
  '2-cor-12-9-10': {
    title: 'The Sanctuary of Human Weakness',
    reflection: `Paul pleaded three times for his thorn in the flesh to be removed. Christ's answer was not physical relief, but theological revelation: 'My grace is sufficient for you, for my power is made perfect in weakness.' The Greek word for 'dwell' (episkenoo) means to pitch a tent or tabernacle. Christ's glory tabernacles precisely in our fragile human limits.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We live in a culture obsessed with invulnerability and performance. Paul teaches us that human weakness is not an embarrassment to be hidden; it is the exact place where Christ's resurrection power becomes visible to a watching world.`,
    prayer: `Lord Jesus, I bring you my weakness and limitations. Let your grace be sufficient for me today, and let your power rest upon my life. Amen.`,
  },
  'ephesians-2-10': {
    title: 'The Handiwork Prepared in Advance',
    reflection: `Paul describes believers as God's 'workmanship' (poiema, meaning masterpiece or poem). We are not mass-produced products; we are custom-crafted by grace in Christ Jesus for good works that God prepared beforehand as our daily assignment of love.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `You do not have to scramble to manufacture a significant destiny. Your calling is already prepared by the Father. It consists of the faithful, humble acts of love, kindness, and service right in front of you today.`,
    prayer: `Father, thank you for making me your handiwork. Open my eyes to the good works of love and service you have prepared for me today. Amen.`,
  },
  'philippians-4-19': {
    title: 'The Infinite Treasury of Glory',
    reflection: `Paul writes this promise from a damp Roman prison cell after receiving support from the Philippians: 'My God will supply every need of yours according to his riches in glory in Christ Jesus.' God's supply is not measured by earthly scarcity, but by the boundless treasury of Christ's fullness.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When financial pressure or emotional depletion strikes, we look at our dwindling accounts and panic. Paul lifts our eyes to the true Bank of Heaven. God promises to supply what you actually need to accomplish His holy will today.`,
    prayer: `Lord, you are my Provider. Forgive my scarcity mindset and teach me to trust in your glorious riches in Christ Jesus. Amen.`,
  },
  'colossians-3-12-14': {
    title: 'The Bond of Perfect Love',
    reflection: `Paul uses the metaphor of putting on garments: as God's chosen and holy beloved, we must clothe ourselves in compassion, kindness, humility, gentleness, and patience. And over all these virtues, we put on love (agape), which acts as the outer sash that binds everything together in perfect unity.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Just as you deliberately choose your physical clothing each morning, you must make a conscious decision about your relational posture. Before you enter difficult meetings or family conversations, put on gentleness and forgive as Christ forgave you.`,
    prayer: `Lord Jesus, clothe my soul in your humility and kindness today. Help me to forgive freely and let love bind all my actions together. Amen.`,
  },
  '1-thess-5-16-18': {
    title: 'The Unceasing Posture of Gratitude',
    reflection: `Paul delivers three rapid imperatives: Always rejoice, pray without ceasing, and give thanks in everything. Notice he says in everything, not for everything. We do not thank God for tragedy or evil; we thank God for His faithful, redemptive presence in the midst of them.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Gratitude is not natural optimism; it is a spiritual weapon that prevents cynicism from taking root in your heart. When you give thanks in hard seasons, you declare that God is bigger than the crisis.`,
    prayer: `Father, give me a heart that rejoices in your goodness, stays connected in prayer, and gives thanks in every circumstance today. Amen.`,
  },
  '2-timothy-1-7': {
    title: 'The Eviction of Cowardice',
    reflection: `Paul writes his dying letter to Timothy, who was prone to anxiety and intimidation. Paul reminds him: 'God did not give us a spirit of cowardice (deilia), but of power, love, and self-control (sophronismos, a sound/disciplined mind).' Fear is not from the Holy Spirit; it is an intruder that must be evicted by truth.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When intimidation makes you want to shrink back, remember that the Holy Spirit within you is the Spirit of resurrection courage. You have been given spiritual power to stand, love to bless, and sound judgment to think clearly.`,
    prayer: `Holy Spirit, evict all cowardice from my heart. Fill me with your power, your self-giving love, and a disciplined, peaceful mind. Amen.`,
  },
  'hebrews-4-16': {
    title: 'The Confidence of Bold Grace',
    reflection: `In the Old Covenant, entering the Holy of Holies was terrifying; one mistake meant death. But because Jesus our High Priest tore the veil through His blood, the author of Hebrews commands us to approach the throne of grace with 'boldness' (parrhesia, meaning open, confident speech) to receive mercy and timely help.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When we fail, our instinct is to run and hide from God like Adam in the garden. Hebrews tells us that the throne of the universe is a throne of grace. You do not need to clean yourself up before you come; come boldly to receive mercy for your immediate need.`,
    prayer: `Lord Jesus, thank you for opening the way to the Father. I come boldly to your throne of grace today, asking for your mercy and timely help. Amen.`,
  },
  'hebrews-12-1-2': {
    title: 'The Race with Eyes Fixed on Jesus',
    reflection: `The Christian life is portrayed as a marathon run in an ancient stadium surrounded by a cloud of witnesses. The runners must strip off every 'weight' (unnecessary encumbrance) and clinging sin, running with endurance while 'looking away unto Jesus' (aphorontes), the pioneer and perfecter of our faith.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `You cannot run a marathon carrying unnecessary baggage of bitterness, comparison, or endless distractions. Identify what is weighing down your spirit, cast it aside, and lock your focus on the finish line where Jesus stands.`,
    prayer: `Jesus, pioneer and perfecter of my faith, help me lay down every heavy weight and sin. Keep my eyes fixed on you as I run today with endurance. Amen.`,
  },
  '1-peter-1-3-4': {
    title: 'The Incorruptible Living Hope',
    reflection: `Peter blesses God for giving us a new birth into a 'living hope' (elpida zosan) through the resurrection of Jesus Christ. This hope is tied to an inheritance that is imperishable, undefiled, and unfading, reserved safely in heaven for us. Earthly treasures rust and decay; our resurrection inheritance is incorruptible.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When investments fail, health deteriorates, or worldly structures wobble, remember that your true inheritance is stored where no moth, market crash, or virus can touch it. You possess a living hope that survives the grave.`,
    prayer: `Father, thank you for birthing me into a living hope through Christ’s resurrection. Anchor my security in the eternal inheritance you have prepared. Amen.`,
  },
  '1-peter-5-10': {
    title: 'The Promise of Divine Establishment',
    reflection: `Peter concludes his letter with a solemn doxology: 'May the God of all grace, who called you to his eternal glory by Christ Jesus, after you have suffered a little while, perfect (katartizo), establish, strengthen, and settle you.' The word 'restore' was used for setting broken bones or mending torn nets. God personally repairs the damage of the storm.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `Suffering often leaves us feeling permanently damaged, fractured, and diminished. God's promise is that your trial will not be the final word. He will personally mend your fractures and establish your feet on bedrock.`,
    prayer: `God of all grace, when suffering leaves me feeling broken, mend my fractures and establish my soul in your unshakeable love. Amen.`,
  },
  '1-john-4-16': {
    title: 'Dwelling in the Heart of Love',
    reflection: `John delivers the simplest, most profound definition of the divine essence: 'God is love (ho theos agape estin), and he who remains in love remains in God, and God remains in him.' Love is not merely an attribute of God; God is the source and substance of all true love.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `We often view God as a stern judge who reluctantly tolerates us. John reveals that the ultimate atmosphere of the universe is self-giving love. To abide in God is to breathe in His love and breathe out compassion to a hurting world.`,
    prayer: `Lord, let me dwell deeply in your love today. May your love cast out my fears and flow through me to touch everyone I meet. Amen.`,
  },
  'psalm-138-7-8': {
    title: 'The Completion of God’s Handiwork',
    reflection: `David writes with serene confidence in God's fidelity: 'Though I walk in the middle of trouble, you will revive me... The Lord will fulfill that which concerns me. Your loving kindness, Lord, endures forever.' God never abandons a project He has begun; His purpose will stand.\n\n${TONE_SUFFIX.balanced}`,
    relevance: `When circumstances seem to derail your plans, remember that God's purpose for your soul cannot be thwarted by earthly trouble. What He began in you, He will faithfully bring to completion. Rest in His enduring love.`,
    prayer: `Lord, fulfill your purpose for my life. When trouble surrounds me, stretch out your hand and preserve me. Do not forsake the work of your hands. Amen.`,
  },
  'psalm-139-1-3': {
    title: "Known Beyond Pretense",
    reflection: "David begins Psalm 139 not with an abstract treatise on divine omniscience, but with the quiet vulnerability of being entirely perceived. The psalmist acknowledges that God knows his interior life before speech forms on his tongue. We live in a culture saturated with curated images and defensive walls. Here, the assurance that God discerns our hidden fragility offers genuine rest. You are not required to maintain an acceptable facade before the Holy One; his knowledge encompasses our fractures and still extends mercy." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When you feel unseen or misunderstood by colleagues or companions, remember that your interior burdens are completely known to God. You do not need to conceal your fatigue from the one who fashioned you.",
    prayer: "Lord, you know every thought and quiet step. Free me from the exhausting impulse to perform, and grant me stillness in the truth that I am held in your gaze. Amen.",
  },
  'matt-6-25-27': {
    title: "The Providence of the Sparrow",
    reflection: "Jesus does not mock human vulnerability; he acknowledges the elemental needs for bread, water, and shelter. Yet he invites his listeners to observe the birds of the sky. Worry assumes that the burden of sustaining the cosmos falls entirely upon our shoulders. Christ gently exposes the futility of anxiety: fretting cannot extend our days by a single breath. Instead of compulsive self-reliance, he points toward the attentive generosity of the Father who sustains the fragile without fail." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "In an economy driven by scarcity and urgency, Christ invites us to slow our breathing. Prudence is good, but panic is not prudence. Trusting God with the provision of tomorrow frees you to love faithfully today.",
    prayer: "Father, relieve my heart of the frantic need to control tomorrow. Teach me to trust your daily bread and rest in your fatherly care. Amen.",
  },
  'phil-2-1-4': {
    title: "The Mind of Humble Fellowship",
    reflection: "Paul grounds Christian community not in shared social status or uniform personalities, but in the tender consolations of the Spirit. When self-interest and rivalry infect human relationships, communities fracture into grievance. Paul offers the antidote of humility: choosing to value the neighbor above our own immediate convenience. This is not self-erasure; it is the generous posture of Christ, who poured himself out so that others might live in abundance." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "In workplaces, homes, and friendships where competition often breeds quiet bitterness, practicing this verse is transformative. Looking out for another person’s welfare disarms hostility and creates room for genuine communion.",
    prayer: "Lord, soften my instinct toward pride and self-defense. Give me the humility to see others through your eyes and honor their good above my own. Amen.",
  },
  'john-10-11-15': {
    title: "The Shepherd Who Will Not Flee",
    reflection: "Jesus distinguishes himself from hired hands who abandon the flock when danger strikes. The hired hand evaluates risk based on profit, but the Good Shepherd is bound to the flock by covenant love. When the wolf approaches, Jesus stands in the gap, ultimately laying down his life so that the sheep may remain safe and whole. He knows each of his own intimately, with the same depth of mutual affection that exists between the Father and the Son." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Many people have suffered abandonment from mentors, institutions, or friends when difficulties arose. Jesus will never abandon you when darkness approaches. His commitment to your life is sealed with his own blood.",
    prayer: "Good Shepherd, thank you for standing between me and every danger. Help me hear your voice today and follow you without dread. Amen.",
  },
  'eph-6-10-13': {
    title: "Standing Firm in God’s Might",
    reflection: "Paul reminds believers that spiritual conflict is not fought against our human neighbors, but against unseen spiritual deceits that divide, accuse, and wound. If we treat other human beings as our true enemies, we have already succumbed to the adversary’s strategy. God provides his own armor, truth, righteousness, peace, faith, and salvation, so that in the hour of trial we do not retreat, but stand firm in quiet conviction." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When interpersonal tension rises, do not direct your fury toward flesh and blood. Clothe your mind with truth and your heart with Christ’s peace, refusing to trade insult for insult.",
    prayer: "Lord, clothe me today in your truth and peace. Guard my mind against despair and accusations, and give me grace to stand firm in love. Amen.",
  },
  'micah-7-7-8': {
    title: "When I Fall, I Will Arise",
    reflection: "Micah speaks out of a season of national collapse and personal isolation. Yet in the midst of ruins, the prophet makes a bold, defiant confession of trust: God hears. Even when he sits in darkness and experiences the humiliation of a fall, he refuses to surrender to despair. The darkness is not permanent; the fall is not the final chapter. The Lord himself becomes the light that illuminates the shadow and lifts the fallen." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Failure does not disqualify you from God’s mercy. If you have stumbled or find yourself seated in grief, Micah gives voice to hope. Turn your face toward God; he will lift you and illuminate your path.",
    prayer: "God of my salvation, hear my cry in the quiet. When I fall, grant me the grace to rise again, knowing that you are my everlasting light. Amen.",
  },
  'psalm-27-1-3': {
    title: "The Light That Banishes Dread",
    reflection: "David begins Psalm 27 with an uncompromising question: if the Sovereign Creator is our light and salvation, what remains to be feared? The psalm acknowledges the reality of enemies and encamped armies, but shifts the gaze from the threat to the protector. When the Lord is the stronghold of your life, adversity loses its power to terrorize your soul. Courage is not the absence of pressure; it is trust in the presence of God." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When facing daunting projects, hostile environments, or sudden bad news, declare with the psalmist that God is your stronghold. You do not need to cower before circumstances when God stands with you.",
    prayer: "Lord, you are my light and my salvation. Dispel the lingering shadows of dread from my heart, and help me walk with steady courage today. Amen.",
  },
  'psalm-19-1-4': {
    title: "The Silent Symphony of Creation",
    reflection: "Psalm 19 marvels at the speechless witness of the created cosmos. The stars, skies, sun, and changing seasons proclaim divine craftsmanship without speaking an audible syllable. Their message crosses every linguistic barrier and geographical boundary. In a culture inundated with empty chatter, the quiet fidelity of creation calls the soul to contemplative wonder, reminding us of the majesty and wisdom of the Creator." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When your world feels small, chaotic, or trapped within digital screens, step outside and look up. The vastness of creation declares that God is still on his throne, governing all things with wisdom.",
    prayer: "Creator God, teach my heart to listen to the silent proclamation of your glory. Quiet my noisy thoughts so I may wonder at your great works. Amen.",
  },
  'col-1-15-17': {
    title: "The One Who Holds All Things",
    reflection: "Paul sings a majestic hymn to the supremacy of Jesus Christ. Far from being merely a moral teacher or wise prophet, Jesus is the very portrait of the invisible God and the architect of creation. Every power and authority is subordinate to him. Crucially, Paul declares that in him, all things hold together. When our personal world feels as though it is coming apart at the seams, Christ remains the unifying center of reality." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "You do not have to hold your universe together by sheer willpower. Release the illusion of ultimate control and trust the One whose hands created and sustain the cosmos.",
    prayer: "Lord Jesus, preeminent and eternal, thank you that you hold all things together when my strength fails. Be the center of my life and decisions today. Amen.",
  },
  'deut-33-27': {
    title: "Underneath Are the Everlasting Arms",
    reflection: "In Moses’ final blessing over the tribes of Israel, he speaks one of the most tender metaphors in all of Scripture: underneath are the everlasting arms. Life can feel like free fall when health fails, stability crumbles, or familiar support vanishes. Yet Moses assures us that no matter how deep the fall, God’s arms are deeper still. You can never fall beyond the reach of divine mercy." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When you feel as though the ground has been pulled from beneath your feet, remember that you are supported from below. God’s everlasting arms are ready to catch, uphold, and restore your spirit.",
    prayer: "Eternal God, thank you that your arms are underneath every trial I face. When my footing slips, uphold me with your everlasting grace. Amen.",
  },
  '2-cor-5-17-19': {
    title: "Reconciliation and Renewal",
    reflection: "Paul announces the cosmic revolution inaugurated by Jesus: anyone joined to Christ is a new creation. The former patterns of guilt, hostility, and condemnation are stripped of their authority. God has reconciled humanity to himself, choosing not to count our transgressions against us, and has conferred upon us the sacred responsibility of peacemakers. We are ambassadors of a kingdom founded on restorative grace." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "You are not trapped by your past mistakes or the labels others have placed on you. In Christ, you have a clean slate. Extend that same gift of reconciliation to those who have offended you.",
    prayer: "Lord, thank you for making me a new creation. Cleanse me of old grievances and make me an instrument of reconciliation in my home and workplace today. Amen.",
  },
  'prov-4-23': {
    title: "The Wellspring of the Heart",
    reflection: "The sage of Proverbs identifies the heart as the reservoir from which all speech, ambition, and affection flow. If the wellspring is poisoned by resentment, lust, or greed, the entire life becomes contaminated. Guarding the heart is not paranoia; it is the vigilant curation of what we allow to capture our imagination, trust, and worship." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Pay attention to what you consume today, in conversations, media, and private reflections. Filter out bitterness and cultivate purity, for your exterior life will inevitably reflect your interior thoughts.",
    prayer: "Lord, create in me a clean heart. Help me guard the door of my thoughts today against cynicism and malice, keeping the wellspring pure. Amen.",
  },
  'matt-7-7-8': {
    title: "The Open Door of Prayer",
    reflection: "Jesus invites his disciples into persistent, active communion with God through three progressive verbs: ask, seek, and knock. Prayer is not a mechanical transaction, but the deepening of relationship. The Father is not behind a locked door begrudging our petitions; he is eager to bestow good gifts upon those who come with childlike honesty and perseverance." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Do not abandon prayer simply because an answer has not arrived on your schedule. Keep asking with humility, seeking with diligence, and knocking with faith; God is at work behind the door.",
    prayer: "Father, I bring my petitions to you with simple faith. Open the doors of your wisdom and grant me the grace to seek your face persistently. Amen.",
  },
  'psalm-42-1-3': {
    title: "The Longing of the Thirsty Soul",
    reflection: "The Sons of Korah articulate the painful ache of spiritual dryness. Like a parched deer panting in an arid wilderness, the psalmist longs for the living presence of God. The psalm does not shy away from tears or the mocking voices of doubt. True spirituality has room for holy grief; admitting our thirst is the first step toward drinking deeply from God’s fountain again." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "If you feel dry or disconnected from religious joy right now, do not condemn yourself. Acknowledge your hunger honestly before God; he honors the thirst that refuses to settle for counterfeit waters.",
    prayer: "O living God, my soul thirsts for your presence. In my dryness, be my river of life and restore my hope in you. Amen.",
  },
  'psalm-84-1-4': {
    title: "The Sparrow at the Altar",
    reflection: "Psalm 84 sings of the joy of dwelling in the divine presence. The psalmist notices that even insignificant sparrows and swallows build their nests close to the sacred altars. If God provides a secure home for fragile birds near his sanctuary, how much more does he welcome and shelter his children? To dwell in God’s house is to make his presence our primary dwelling place throughout the day." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "You do not have to wander through life as a spiritual nomad. In Christ, you have an eternal home where your soul can rest and find safety, no matter where your daily obligations take you.",
    prayer: "Lord of Armies, how lovely are your dwellings. Like the sparrow, let my soul find its secure home near your altar today. Amen.",
  },
  'eph-4-1-3': {
    title: "Walking Worthy of the Calling",
    reflection: "Paul writes from Roman imprisonment, not pleading for his own comfort, but urging the church toward a lifestyle worthy of Christ. The marks of this calling are humility, gentleness, and patient endurance with one another. True Christian unity is not uniformity; it is the deliberate choice to bear with each other’s flaws and preserve the bond of peace through love." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When family members or colleagues test your patience today, remember your calling. Respond with gentleness rather than retaliation, preserving peace wherever it depends on you.",
    prayer: "Lord, grant me a humble and gentle spirit today. Help me bear patiently with others in love, preserving the unity of your peace. Amen.",
  },
  'psalm-37-3-5': {
    title: "Commit Your Way to the Lord",
    reflection: "Psalm 37 provides a practical blueprint for navigating an unjust world: trust, do good, delight, and commit. Instead of fretting over the apparent prosperity of the deceitful, David invites us to roll our burdens onto God. Delighting in the Lord realigns our desires so that our deepest longings match his good purposes, bringing security to the soul." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When you feel pressured to compromise or take shortcuts to achieve success, pause. Commit your career, family, and future to the Lord; trust him, and he will act with justice and care.",
    prayer: "Lord, I commit my way into your hands today. Purify my desires so I find my joy in you, and grant me security in your care. Amen.",
  },
  'john-15-9-12': {
    title: "The Measure of Complete Joy",
    reflection: "Jesus reveals the astonishing depth of his affection: he loves his disciples with the very same love the Father has for him. He commands us to abide in this love, not as a cold duty, but so that his own joy may fill our hearts to overflowing. True Christian obedience is the natural fruit of dwelling securely in Christ’s affection and sharing that love with others." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Love is not an abstract concept; it is practical and costly. Today, treat someone with the same generous patience and kindness that Christ has extended to you.",
    prayer: "Lord Jesus, thank you for loving me with the Father’s love. Help me remain in your love today and share your complete joy with everyone I meet. Amen.",
  },
  'rom-12-9-13': {
    title: "The Practical Marks of Sincere Love",
    reflection: "Paul provides a brisk, vivid portrait of authentic Christian love. Sincere love is without hypocrisy: it hates evil, clings to good, outdoes others in showing honor, and serves with spiritual fervor. In hard times, it rejoices in hope, bears affliction with dignity, and never abandons prayer. This is love translated into ordinary hands and hospitable tables." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Do not settle for sentimental affection. Look for one practical way to show honor to an exhausted coworker or provide hospitality to a lonely neighbor today.",
    prayer: "Lord, purge my love of all pretense. Give me a fervent spirit to serve you, patience to endure trials, and a heart open in hospitality today. Amen.",
  },
  'matt-18-20': {
    title: "Christ in the Smallest Gathering",
    reflection: "Jesus promises his living presence not only in grand cathedrals or massive assemblies, but wherever even two or three assemble in his name. This reveals the humility of divine presence: God honors the intimate, the small, and the ordinary fellowship. In shared prayer, honest counsel, and mutual encouragement, Christ himself sits in the midst." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Do not discount small beginnings or quiet gatherings. When you pray with a spouse, encourage a friend, or share scripture with a child, Jesus is present with you.",
    prayer: "Lord Jesus, thank you for being present whenever we gather in your name. Help me recognize your quiet presence in my conversations and shared prayers today. Amen.",
  },
  'phil-3-12-14': {
    title: "Forgetting What Lies Behind",
    reflection: "Paul models healthy spiritual honesty: he has not arrived at perfection, but he presses forward because Christ has already laid hold of him. To run the race effectively, the runner must refuse to dwell on past victories or past failures. Forgetting what lies behind is the intentional release of guilt and complacency, keeping our eyes fixed on the upward call of God." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Do not let past failures paralyze your present obedience. Leave yesterday’s regrets in God’s mercy and take the next faithful step toward Christ today.",
    prayer: "Lord Jesus, you have taken hold of my life. Help me release the baggage of the past and press forward with joyful perseverance toward your calling today. Amen.",
  },
  'mark-10-43-45': {
    title: "Greatness Measured by Service",
    reflection: "Jesus completely overturns the world’s hierarchy of power and prestige. In earthly kingdoms, greatness is measured by how many people serve you; in Christ’s kingdom, greatness is measured by how humbly you serve others. The King of Glory did not come demanding tribute, but bent down to wash feet and give his life as a ransom for the broken." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Measure your day not by the status you accumulated, but by the quiet acts of service you offered to those who could never repay you.",
    prayer: "Lord Jesus, deliver me from the craving for status and applause. Give me the heart of a servant, ready to bless and care for others today. Amen.",
  },
  'isaiah-12-2-3': {
    title: "Drawing Water with Joy",
    reflection: "Isaiah leads God’s people in a song of triumphant redemption. Notice the bold declaration: God himself is my salvation, not merely the provider of it. When the Lord is your strength, fear dissolves and joy springs up. Drawing water from the wells of salvation speaks of abundant, unending refreshment accessible to all who trust in him." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Do not approach your spiritual life with dread or exhaustion. Dip your bucket into the wells of God’s salvation today and drink deeply of his joy.",
    prayer: "Lord God, you are my salvation, my strength, and my song. Fill my heart with courage and let me draw living water with joy today. Amen.",
  },
  '1-pet-1-3-5': {
    title: "An Imperishable Inheritance",
    reflection: "Peter writes to believers facing ostracism and fiery trials, grounding their courage in the resurrection of Jesus Christ. Through the resurrection, we are reborn into a living hope, not a fragile wish, and an inheritance that cannot spoil, rot, or fade. Even better, God’s power safeguards us through faith until the day of final restoration." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Earthly possessions, health, and reputations can fade overnight. But your inheritance in Christ is guarded by God himself. Let that eternal reality give you resilience today.",
    prayer: "Father of our Lord Jesus Christ, thank you for giving me a living hope. Safeguard my faith today and remind me of the imperishable inheritance kept in heaven for me. Amen.",
  },
  'psalm-147-3-5': {
    title: "The God Who Numbers Stars and Binds Wounds",
    reflection: "Psalm 147 pairs two breathtaking truths about God: he numbers the billions of stars and calls each by name, and yet he bends down to bind up the wounds of the brokenhearted. The God whose power is limitless possesses a tenderness that notices every tear. His cosmic greatness does not distance him from human sorrow; it guarantees his ability to heal it." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "If your heart carries secret fractures today, do not imagine you are too small for God to care. The Architect of the galaxies is also your tender Physician.",
    prayer: "Great and mighty Lord, you who name the stars, look upon my brokenness with mercy. Bind up my wounds and restore my heart in your limitless wisdom today. Amen.",
  },
  'rom-8-31-34': {
    title: "If God Is for Us, Who Can Stand Against?",
    reflection: "Paul reaches the zenith of his theological argument with courtroom clarity: if God is for us, every accuser is silenced. God demonstrated his radical commitment by giving his own Son for our sake; he will not withhold the grace needed for daily survival. Christ died, rose, and now continually intercedes for us at the right hand of the Father. There is no condemnation for those who belong to Jesus." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When self-doubt or guilt accuses you, remember who has the final verdict. God has justified you in Christ; walk in freedom and quiet confidence today.",
    prayer: "Lord God, thank you that you are for me. Silence the voices of condemnation in my mind, and remind me that Christ intercedes for me this very hour. Amen.",
  },
  'matt-28-18-20': {
    title: "The Sovereign Presence to the End of the Age",
    reflection: "The final words of Matthew’s Gospel ground the Great Commission in Christ’s universal authority and his enduring presence. The disciples were sent into a hostile world with no political power or earthly wealth, but they carried the ultimate promise: I am with you always, even to the end of the age. Our mission is never performed in isolation; the risen King accompanies every faithful step." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Whatever difficult conversation or daunting duty lies ahead, you do not go alone. Christ walks beside you with all authority in heaven and earth.",
    prayer: "Risen Lord Jesus, all authority belongs to you. Thank you for promising to be with me always. Help me live as your faithful disciple today. Amen.",
  },
  'psalm-126-5-6': {
    title: "Sowing in Tears, Reaping in Joy",
    reflection: "Psalm 126 acknowledges that some seasons of life require planting seeds through grief and exhaustion. The farmer who casts precious grain into hard soil while weeping understands the mystery of hope: tears do not destroy the seed. In God’s redemptive economy, the tears shed in faithful service water the ground for a future harvest of uncontainable joy." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "If you are serving or praying through sorrow today, do not lose heart. Your tears are not wasted; God sees them and will bring forth a harvest of joy in his season.",
    prayer: "Lord, when I must sow in tears, sustain my faith. Remind me of your promise that those who weep in faithfulness will reap with shouts of joy. Amen.",
  },
  'john-4-13-14': {
    title: "The Spring Welling Up to Eternal Life",
    reflection: "At Jacob’s well, Jesus revealed the universal human dilemma: the water of this world can only satisfy for an hour before thirst returns. He offered the Samaritan woman something radically new: an internal spring of living water that wells up continually to eternal life. In Christ, the believer is no longer dependent on external circumstances to maintain spiritual vitality; the source resides within." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Stop running to broken cisterns of distraction or human approval to quench your thirst. Drink from Christ in quiet prayer, and let his spring overflow in your life.",
    prayer: "Lord Jesus, give me this living water. Quench my restless desires and let your Spirit well up within me as a fountain of peace and life today. Amen.",
  },
  'rev-22-1-3': {
    title: "The River and the Healing of the Nations",
    reflection: "John’s apocalypse concludes with the ultimate restoration: the river of life flowing from the throne, flanked by the tree of life whose leaves bring healing to the nations. The curse of Genesis is entirely undone; sorrow, sickness, division, and death are vanquished forever. This vision is not escapism; it is the horizon that anchors our daily perseverance, reminding us of the eternal renewal awaiting creation." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When the brokenness of the world feels heavy, lift your eyes to this final destination. Evil and sickness do not have the last word; God’s healing river will wash over all things.",
    prayer: "Sovereign Lord, thank you for the vision of your crystal river and the healing of the nations. Anchor my hope in your promised renewal as I serve you today. Amen.",
  },
  'psalm-25-4-7': {
    title: "Teach Me Your Paths, O Lord",
    reflection: "Psalm 25 is the prayer of an earnest disciple who desires divine direction more than self-will. David asks God to teach him his paths and guide him in truth. He anchors his petition in God’s ancient mercy, asking the Lord to forget the sins of youth and remember him solely through the lens of divine goodness. Humility is the prerequisite for spiritual discernment." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When you are uncertain about what path to choose, pray this psalm. God delights in guiding the humble who genuinely seek his ways rather than their own glory.",
    prayer: "Lord, make known your paths to me today. Guide me by your truth, remember your ancient mercies, and lead me in your righteousness. Amen.",
  },
  'isaiah-40-28-29': {
    title: "The God Who Never Faints",
    reflection: "Isaiah rebukes the spiritual amnesia of exiles who believed God had forgotten them. The Creator of the cosmos does not suffer from fatigue or diminished understanding. While human strength inevitably tires and youthful vigor falters, God remains an inexhaustible reservoir of power, generously distributing strength to those who admit their weakness." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "If you feel physically or emotionally spent today, you do not need to muster false energy. Turn to the Lord who never tires and ask him to supply his sustaining vigor.",
    prayer: "Eternal God, Creator of all things, you never grow weary. Pour out your strength into my tired spirit today and enable me to walk in your power. Amen.",
  },
  'hebrews-10-22-24': {
    title: "Drawing Near with Full Assurance",
    reflection: "The author of Hebrews invites us into the holy of holies through the blood of Jesus. We approach not with cowering fear, but with absolute trust, knowing our conscience has been cleansed. He issues a three-fold exhortation: let us draw near, let us hold fast our confession of hope, and let us stir up one another to love and good deeds." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Do not isolate yourself in your spiritual journey. Encourage someone today, spurring them on toward love, and hold fast to the promise of God who is utterly faithful.",
    prayer: "Lord, I draw near to you with full assurance today. Strengthen my confession of hope and help me encourage those around me toward love and good works. Amen.",
  },
  '1-peter-2-9-10': {
    title: "Called Out of Darkness into Marvelous Light",
    reflection: "Peter confers the ancient titles of Israel upon the diverse, often marginalized followers of Christ. They are a chosen people, a royal priesthood, and God’s special possession. Their purpose is liturgical and missional: to announce the marvelous deeds of the God who called them out of spiritual darkness into his radiant light. Mercy is the bedrock of their collective identity." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "You are not defined by the rejection of the world or the obscurity of your daily routine. You are part of God’s royal priesthood, commissioned to reflect his light today.",
    prayer: "Lord, thank you for calling me out of darkness into your marvelous light. Help me live today with the dignity of your chosen people, proclaiming your praise. Amen.",
  },
  'psalm-116-1-7': {
    title: "Return, My Soul, to Your Rest",
    reflection: "The psalmist recounts an intense deliverance from the cords of death. When all human resources were exhausted, he called upon the name of the Lord and found gracious rescue. His hard-won conclusion is addressed directly to his own anxious heart: return, my soul, to your rest, for the Lord has dealt bountifully with you. God’s past fidelity is the ground of our present peace." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When your thoughts spiral into frantic problem-solving, speak the psalmist’s words to your soul. God has delivered you before; return to his quiet rest today.",
    prayer: "Gracious and righteous Lord, thank you for turning your ear to my voice. Settle my troubled soul and bring me back to your rest, knowing you have been good to me. Amen.",
  },
  'isaiah-49-14-16': {
    title: "Engraved Upon the Palms of His Hands",
    reflection: "Zion laments in exile that God has abandoned and forgotten her. God responds with one of the most tender maternal images in Scripture: even if a nursing mother could forget her infant, God will never forget his people. He reveals that our names are permanently inscribed upon the palms of his hands. Divine love is indelibly pledged to our redemption." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When loneliness makes you feel forgotten by God and man, look at this passage. God’s memory of you is not fragile; you are engraved upon the palms of his hands forever.",
    prayer: "Lord, forgive my fear that you have forgotten me. Thank you for carving my name upon your hands and holding my life in your maternal tenderness today. Amen.",
  },
  'luke-1-46-49': {
    title: "The Song of Holy Lowliness",
    reflection: "Mary’s Magnificat erupts from a young woman of no social standing in an occupied province. Yet her spirit rejoices because God looks upon the lowly rather than the proud. God bypasses imperial palaces to fulfill his ancient promises through humble obedience. In Mary’s song, holiness is revealed not as cold separation, but as revolutionary mercy to the humble." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "You do not need wealth or prestige to be chosen by God. Bring your lowliness, your ordinary routine, and your willing heart to him, and he will do great things through your life.",
    prayer: "My soul magnifies you, Lord, and my spirit rejoices in you, my Savior. Look upon my lowliness and let your holy name be glorified through my life today. Amen.",
  },
  'rom-14-7-9': {
    title: "Whether We Live or Die, We Are the Lord’s",
    reflection: "Paul establishes the ultimate foundation of Christian freedom and unity: we do not belong to ourselves. In a culture of fierce individualism, Paul reminds us that both our living and our dying are held within the lordship of Jesus Christ. Because Christ conquered death, our existence is enveloped in his sovereignty. We are permanently secure because we belong to him." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When you feel overwhelmed by the outcome of events, remember the ultimate reality: whether in triumph or trial, living or dying, you belong to Jesus. That ownership gives lasting dignity and peace.",
    prayer: "Lord Jesus, I belong to you in life and in death. Direct my ambitions today for your glory, and grant me peace in the knowledge that I am yours forever. Amen.",
  },
  'psalm-138-1-3': {
    title: "Strength Increased in the Soul",
    reflection: "David gives thanks with his whole heart, unashamed to proclaim God’s fidelity before rulers and angels. When he called out in distress, God answered, not necessarily by instantly removing the obstacle, but by increasing strength within his soul. Sometimes divine deliverance comes as external rescue; more often, it comes as interior fortitude to endure and triumph." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "If your circumstances have not changed despite fervent prayer, look inward. God may be supplying the quiet, supernatural stamina you need to stand firm today.",
    prayer: "Lord, thank you for your steadfast love and faithfulness. When I call upon you today, increase strength within my soul and grant me resilience to honor you. Amen.",
  },
  'isaiah-32-17-18': {
    title: "The Peaceful Fruit of Righteousness",
    reflection: "Isaiah reveals the deep organic connection between righteousness and peace. True shalom is not merely the absence of war; it is the natural fruit of living in alignment with God’s justice and truth. Where divine righteousness takes root, the result is quietness, confidence, and secure resting places. God promises to shelter his people in peace even when storms shake the surrounding landscape." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "If you desire peace in your home or relationships, cultivate the righteousness of Christ: speak truth gently, practice fairness, and forgive readily. Peace will follow in their wake.",
    prayer: "God of righteousness, produce in my life the quiet fruit of your peace. Let my home be a dwelling of calm, security, and restoration today. Amen.",
  },
  'john-17-20-23': {
    title: "The High Priestly Prayer for You",
    reflection: "On the night before his crucifixion, Jesus prayed specifically for future generations of believers, including us today. His supreme desire is that we might participate in the intimate, unbreakable unity that exists between the Father and the Son. Christ shares his glory with us so that our mutual love may testify to a fractured world that the Father loves us just as he loves his only Son." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "You were on the heart of Jesus in his final hours. In times of loneliness or division, remember that you are prayed for by the Son of God, called to live in holy unity and divine love.",
    prayer: "Lord Jesus, thank you for praying for me before the cross. Unite my heart with your church, and let me live today as one who is deeply loved by the Father. Amen.",
  },
  'psalm-145-17-19': {
    title: "The Lord Is Near to All Who Call in Truth",
    reflection: "David proclaims the justice, mercy, and intimate accessibility of God. The Lord is not distant or aloof; he is near to all who call upon him in truth. Sincerity of heart, not polished eloquence, is what draws divine nearness. God hears the honest cry of those who revere him, fulfilling their deepest longings with his saving presence." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "You do not need complicated religious formulas to reach God today. Cry out to him in honest truth from where you are, and you will find him immediately near.",
    prayer: "Lord, you are just and merciful in all your ways. Thank you for drawing near to me when I call in truth. Hear my prayer and be my savior today. Amen.",
  },
  'psalm-13-5-6': {
    title: "From Lament to Bountiful Praise",
    reflection: "Psalm 13 begins with the agonized cry, 'How long, Lord? Will you forget me forever?' Yet within six short verses, the psalmist’s perspective shifts dramatically. He pivots upon a single resolute choice: 'But I trust in your loving kindness.' Even before his outward circumstances change, faith in God’s steadfast love unlocks rejoicing, turning tears into a song of bountiful deliverance." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "You can begin a day in sorrow and end it in quiet praise. The pivot happens when you choose to trust God’s mercy rather than the bleak forecast of your feelings.",
    prayer: "Lord, when I feel weary of waiting, anchor my heart in your mercy. Turn my mourning into joy, for you have dealt bountifully with my soul. Amen.",
  },
  'psalm-30-11-12': {
    title: "Mourning Transformed into Song",
    reflection: "David recounts the sovereign mercy that turns human sorrow inside out. God does not leave the weeping soul in the dust; he strips away the rough sackcloth of grief and clothes the believer in enduring gladness. This divine reversal is not a superficial cheerfulness that ignores real heartbreak, but a deep redemption that causes our whole being to resound in ceaseless thanksgiving." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "If you carry heavy sorrow or disappointment today, know that mourning is not your permanent residence. God is quietly weaving a garment of praise for you, preparing your heart to sing thanksgiving once more.",
    prayer: "Lord God, turn my grief into quiet gladness. Strip away the weight of despair and clothe me with your salvation, so that my soul may give you unceasing praise. Amen.",
  },
  'hab-3-17-19': {
    title: "Rejoicing When Crops Fail",
    reflection: "Habakkuk stands in a barren landscape where every visible resource has collapsed: no figs, no vines, no cattle in the stalls. Yet right in the teeth of total depletion, the prophet chooses a stubborn, joyful defiance: 'Yet I will rejoice in the Lord.' His confidence rests not on the abundance of the harvest, but on the unshakeable character of his saving God who makes him tread upon heights." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When accounts run low, plans fall apart, or expected results fail to materialize, you can still rejoice. Your primary security has never been your earthly surplus, but the God who supplies strength for every steep incline.",
    prayer: "Sovereign Lord, when outward circumstances falter and resources dry up, let my faith remain unshaken. Be my strength, and make my feet steady upon high places. Amen.",
  },
  'psalm-67-1-2': {
    title: "The Radiance of Divine Favor",
    reflection: "The psalmist borrows the ancient priestly blessing of Aaron, asking that God's countenance shine upon his people. But this request is devoid of selfish hoarding: the blessing is sought so that 'your way may be known on earth.' God pours out mercy upon our lives so that our conduct, kindness, and worship may display his saving power to a watching world." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Every blessing you receive, whether time, insight, material support, or patience, is meant to flow outward. Ask God to shine upon your life today so others may encounter his goodness through your presence.",
    prayer: "Gracious God, cause your face to shine upon me today. Let the blessings you bestow become channels of your mercy to those who walk beside me. Amen.",
  },
  '1-thess-3-12-13': {
    title: "Abounding in Unfeigned Charity",
    reflection: "Paul's prayer for the church at Thessalonica is that their love would not remain stagnant or conditional, but actively increase and overflow. Love is not merely a warm sentiment; it is the spiritual ballast that strengthens human hearts in genuine holiness. When we love generously, our interior life is secured against cynicism and bitterness." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "In an impatient culture where relationships are quickly discarded, choosing to abound in love requires supernatural grace. Ask the Lord to widen the capacity of your heart for difficult colleagues or estranged friends.",
    prayer: "Lord Jesus, enlarge my capacity to love. Uproot self-centeredness and irritation, and strengthen my heart in blameless affection toward all people today. Amen.",
  },
  'nahum-1-7': {
    title: "A Stronghold in the Day of Trouble",
    reflection: "In the midst of a prophecy confronting oppressive empires, Nahum sounds a clear bell of pastoral consolation: 'The Lord is good.' When distress threatens to overwhelm ordinary lives, God does not remain an indifferent spectator. He is a fortified refuge, and he intimately knows every individual who turns to him for shelter." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When modern pressures and unpredictable crises press against you, do not run to fragile substitutes. Step into the fortress of God's presence through quiet prayer, knowing he recognizes your voice.",
    prayer: "Lord, you are truly good, a fortress that cannot be breached. In every hour of distress, remind me to seek shelter beneath your wings, for you know my soul. Amen.",
  },
  'eph-1-3-6': {
    title: "Chosen and Beloved from the Beginning",
    reflection: "Paul opens Ephesians with a soaring hymn of praise celebrating our eternal adoption in Christ. Before the cosmic foundations were laid, God purposed to bestow upon us every spiritual blessing. We are not cosmic accidents or divine afterthoughts; we are beloved children destined to reflect his holiness and bask in the glory of his unearned grace." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When feelings of insignificance or unworthiness attack your peace, remember where your true identity was settled. You were chosen in Christ before time began, held by an adoption that no earthly failure can undo.",
    prayer: "Father of glory, thank you for blessing me with every heavenly gift in Christ. Free me from the hunger for worldly approval, and ground me in your eternal adoption. Amen.",
  },
  'psalm-100-1-5': {
    title: "Entering His Courts with Thanksgiving",
    reflection: "Psalm 100 provides the classic liturgical posture of the believer: exuberant gratitude grounded in the reality of who God is. We belong to him; we are the sheep of his pasture. Because his goodness is eternal and his faithfulness spans all generations, praise is never misplaced. Entering his gates with thanksgiving reorients the weary soul to its true home." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Begin your routine today by enumerating God's enduring mercies rather than your immediate grievances. Thanksgiving is a spiritual practice that instantly shifts your vision from scarcity to divine provision.",
    prayer: "Lord, I enter your presence with sincere thanksgiving. You made me, and you faithfully tend my soul. May my words and actions today bless your holy name. Amen.",
  },
  'psalm-8-1-4': {
    title: "Mindful of the Mortal",
    reflection: "Psalm 8 invites the worshiper to look up into the immense night sky. David marvels at the moon and constellations set into motion by God's hands, then asks the essential human question: what is frail humanity that God should be mindful of us? The astonishing answer of biblical faith is that the Maker of galaxies bends low to bestow honor, breath, and loving care upon dust." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Modern life can make an individual feel like an anonymous statistic lost in a massive digital crowd. Psalm 8 restores healthy perspective: you are small before the majesty of God, yet deeply cherished, known, and entrusted with divine stewardship.",
    prayer: "Lord our God, how majestic is your name in all the earth. When I feel insignificant, remind me of your steadfast gaze upon my life. Amen.",
  },
  'psalm-16-7-9': {
    title: "Unshaken at the Right Hand",
    reflection: "David speaks of an inward steadiness that persists even through dark nights. Setting the Lord continually before the eyes is an intentional discipline of attention. Because God stands at his right hand as advocate and defender, anxiety loses its power to topple the soul. Joy and gladness become the natural atmosphere of a life rooted in divine companionship." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When unexpected disruptions or midnight worries strike, the mind naturally rushes toward worst-case scenarios. Practicing the presence of God means pausing to acknowledge that the sovereign Lord is already present in the room, holding your future securely.",
    prayer: "Lord, give me counsel in the quiet of the night. Keep my eyes fixed upon you so that my heart may rejoice and my body dwell safely. Amen.",
  },
  'psalm-19-7-10': {
    title: "Reviving the Simple Soul",
    reflection: "Psalm 19 celebrates the life-giving sweetness of God's revelation. The commands and decrees of the Lord are not arbitrary restrictions intended to diminish human freedom; they are trustworthy guides that bring health to the spirit, clarity to moral vision, and enduring joy to the humble heart. They are more desirable than refined gold." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "We are bombarded daily with shifting opinions, noisy marketing, and competing advice. God's word provides a clean, dependable bedrock for making decisions, freeing you from the exhaustion of constantly improvising your own moral compass.",
    prayer: "Lord, let your word be sweeter to my taste than honey. Give wisdom to my simplicity and clear vision to my choices today. Amen.",
  },
  'psalm-25-4-5': {
    title: "Patient Paths of Truth",
    reflection: "The prayer of Psalm 25 is marked by an attitude of teachability. The psalmist does not ask God to rubber-stamp his private plans, but asks the Lord to show him the divine paths. Waiting on God all day long is an admission that divine wisdom unfolds according to God's faithful timing rather than our urgent demands." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When facing complex career, family, or personal choices, impatience often tempts us to force outcomes. David models a wiser posture: wait with expectant hope, asking God to illuminate the next faithful step with his truth.",
    prayer: "Make your ways known to me, O Lord. Guide me by your truth and teach me, for you are the God of my salvation in whom I wait. Amen.",
  },
  'psalm-31-1-3': {
    title: "Shelter in the Solid Fortress",
    reflection: "Psalm 31 was prayed in a season of intense vulnerability and slander. David flees from human hostility straight into the sanctuary of God's presence. Calling God his rock and fortress is not poetic exaggeration; it is the desperate, practical declaration that safety is found only in the righteous justice of the Almighty." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When workplace politics, relational betrayals, or public criticism threaten your peace, you do not need to wage a counter-campaign of self-defense. Entrust your reputation to God, who remains your faithful defender and righteous refuge.",
    prayer: "Lord, in you I take refuge; let me never be disappointed. Be my strong rock and fortress, and lead me safely for your name's sake. Amen.",
  },
  'psalm-33-20-22': {
    title: "Waiting for the Shield",
    reflection: "Psalm 33 shifts attention away from military might and human ingenuity toward the quiet sufficiency of God. The soul that waits for the Lord discovers that God is both active help in present difficulty and a defensive shield against future dread. Trusting in his holy name transforms anxious waiting into serene worship." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "We often exhaust ourselves trying to build airtight guarantees around our finances and health. True security begins when we acknowledge human fragility and rest our ultimate confidence in God's unfailing kindness.",
    prayer: "Our soul waits for you, Lord. You are our help and our shield. May your steadfast kindness rest upon us as we place our hope in you. Amen.",
  },
  'psalm-37-23-24': {
    title: "Sustained Through the Stumble",
    reflection: "Psalm 37 offers deep reassurance for imperfect people. The passage does not promise that the righteous person will never trip or face hardship. Rather, it promises that even when they fall, they will not be cast headlong into destruction, because the Lord holds them firmly by the hand." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Failure and mistakes can trigger intense feelings of disqualification and shame. The gospel reminds us that our security does not depend on our flawless balance, but on the unfailing grip of the Father who sustains us through every stumble.",
    prayer: "Father, thank you that you hold my hand. When my footing slips, catch me with your grace and give me the courage to rise again. Amen.",
  },
  'psalm-51-10-12': {
    title: "A Clean Heart Created Anew",
    reflection: "Born out of David's profound repentance, Psalm 51 recognizes that external reformation is never enough. The human heart needs an act of divine creation, the same word used in Genesis for making the universe from nothing. Only God can fashion a pure heart and restore the authentic joy of salvation." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When guilt or broken habits weigh heavily on your conscience, stop trying to fix yourself with sheer willpower. Come openly to God in confession, asking him to create a clean heart and renew a right spirit within your inner life.",
    prayer: "Create in me a clean heart, O God, and renew a right spirit within me. Restore to me the joy of your saving presence. Amen.",
  },
  'psalm-63-1-3': {
    title: "Thirsting in the Wilderness",
    reflection: "Written when David was isolated in the Judean wilderness, Psalm 63 reveals a soul whose deepest hunger is not for physical relief or kingdom restoration, but for God himself. In a dry and weary land where there is no water, David looks toward the sanctuary, declaring that God's steadfast love is sweeter than life itself." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When you find yourself in a spiritual or emotional desert, physical comforts and entertainment cannot satisfy the underlying ache. Recognize your thirst as an invitation to seek God's presence and receive his satisfying love.",
    prayer: "O God, my soul thirsts for you in a dry and weary land. Satisfy my empty places with your love, and let my mouth praise you with joy. Amen.",
  },
  'psalm-66-16-20': {
    title: "A Testimony of Answered Mercy",
    reflection: "Psalm 66 is a communal invitation to celebrate personal deliverance. The psalmist does not keep God's goodness a secret; he calls together all who revere the Lord to hear what God has done. Most precious of all is the realization that God did not turn a deaf ear to his plea or withhold his covenant mercy." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Remembering and recounting God's past faithfulness is a powerful antidote to present cynicism. Take time today to identify one specific prayer God has answered in your life, and let that memory fuel fresh gratitude.",
    prayer: "Blessed be God, who has not rejected my prayer or removed his steadfast mercy from my life. Give me a grateful heart to speak of your deeds. Amen.",
  },
  'psalm-86-11-13': {
    title: "An Undivided Heart",
    reflection: "David recognizes the subtle peril of an inward fracture. A heart pulled in multiple directions by competing loyalties, worldly anxieties, and selfish ambition becomes unstable. He prays for single-minded devotion to revere God's name, celebrating the great love that lifts the soul from the deepest pit." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Multitasking, endless notifications, and scattered goals can leave your spiritual life fragmented and shallow. Praying for an undivided heart helps you focus on what truly matters, walking peacefully in God's truth.",
    prayer: "Teach me your way, Lord, that I may walk in your truth. Give me an undivided heart to revere your holy name and praise you forever. Amen.",
  },
  'psalm-90-1-2': {
    title: "Our Home Through Generations",
    reflection: "Attributed to Moses, Psalm 90 reflects on the vast contrast between the eternal majesty of God and the fleeting span of human life. Before the ancient mountains were brought forth, God was sovereign. For mortal wanderers in the wilderness, the everlasting God himself is our dwelling place and true home." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When careers shift, leases expire, or communities change, we can feel unmoored and adrift. Resting in God's eternal presence reminds us that our true security and home are rooted in him, outlasting all temporal transitions.",
    prayer: "Lord, you have been our dwelling place for all generations. In a world of rapid changes, anchor my heart in your unchanging eternity. Amen.",
  },
  'psalm-92-1-4': {
    title: "Morning Praise and Evening Truth",
    reflection: "Psalm 92 frames the entire day with intentional liturgy: proclaiming God's steadfast love at sunrise and his unwavering faithfulness as darkness falls. Praising God with music and joy is not an emotional indulgence; it is a healthy recalibration of the spirit that produces vitality and gladness." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "How you begin and end your day sets the tone for your emotional and spiritual health. Replacing frantic morning news checks with quiet thanksgiving anchors your perspective in divine provision rather than worldly anxiety.",
    prayer: "It is a good thing to give thanks to you, Lord Most High, and to proclaim your loving kindness in the morning. Fill my work today with quiet joy in your deeds. Amen.",
  },
  'psalm-103-8-12': {
    title: "As High as the Heavens",
    reflection: "Psalm 103 presents one of Scripture's most magnificent portraits of divine mercy. The Lord is patient, slow to anger, and abounding in covenant love. He does not deal with us according to our shortcomings or hold grievances. As far as the eastern horizon is from the western twilight, so far has he removed our transgressions." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Many believers live under a constant, quiet burden of self-condemnation, wondering if God is disappointed in them. Receive the liberating truth of this passage: God's mercy toward you is vast, unearned, and completely sufficient.",
    prayer: "Gracious Father, thank you that your mercy towers over my life as high as the heavens. Free me from shame, and teach me to extend that same grace to others. Amen.",
  },
  'psalm-111-1-4': {
    title: "Praise for Wondrous Works",
    reflection: "Psalm 111 is an acrostic hymn of thoughtful celebration. The psalmist notes that the works of the Lord are pondered by all those who delight in them. God's actions are not haphazard or careless; they reveal his enduring righteousness, his covenant mindfulness, and his gentle compassion toward his people." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "In the rush of productivity, we often treat creation and daily blessings as background noise. Cultivating spiritual attentiveness allows you to see God's fingerprints in small kindnesses, daily bread, and unexpected moments of grace.",
    prayer: "Lord, great are your works, worthy of study and quiet delight. Open my eyes to your gracious deeds and give me a heart that rejoices in your care. Amen.",
  },
  'psalm-119-11-14': {
    title: "Treasuring the Living Promise",
    reflection: "The psalmist treats God's instruction as personal treasure, hiding it within the inner chamber of the heart. Memorizing and meditating on Scripture is not an academic chore; it is an active defense against temptation and a fountain of joy more precious than all material wealth." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "What you store in your heart determines how you respond when sudden pressure arrives. Feeding on Scripture rather than panic builds an internal sanctuary of truth that steadies your emotions in challenging moments.",
    prayer: "Lord, I have hidden your word in my heart. Teach me your statutes, and let me find deeper joy in your testimonies than in any earthly gain. Amen.",
  },
  'psalm-130-5-6': {
    title: "Waiting for the Dawn",
    reflection: "Crying out from the depths of distress, the psalmist fixes his hope upon God's word. The image of night watchmen scanning the horizon for the first rays of dawn captures the longing and absolute certainty of faith. The night may be long and cold, but the morning light will surely arrive." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "If you are currently waiting through an unresolved medical issue, relational tension, or career delay, do not interpret the darkness as divine abandonment. Wait with faithful expectancy; God's dawn will break upon your situation in his good time.",
    prayer: "Lord, my soul waits for you more than watchmen for the morning. Sustain my hope in your word, and bring your gentle light into my shadows. Amen.",
  },
  'psalm-143-8-10': {
    title: "Guidance on Level Ground",
    reflection: "David brings his vulnerability before God at the start of the day. In the midst of opposition, he asks to hear of God's steadfast love at dawn and to be shown the path he should walk. His request is not for worldly success, but for the Holy Spirit to guide him on level, righteous ground." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Life frequently presents confusing crossroads where ethical and relational choices are murky. Beginning your morning by surrendering your agenda to God's Spirit invites divine clarity and prevents missteps caused by pride or fear.",
    prayer: "Cause me to hear your loving kindness in the morning, Lord, for I trust in you. Show me the way in which I should walk, and let your good Spirit lead me on level ground. Amen.",
  },
  'psalm-146-5-8': {
    title: "The God Who Lifts the Bowed Down",
    reflection: "Psalm 146 warns against putting ultimate trust in mortal leaders who cannot save. Instead, it blesses those whose help is the God of Jacob. The Lord is not indifferent to suffering: he executes justice for the oppressed, feeds the hungry, sets prisoners free, and lifts up those who are bent low under heavy burdens." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When systems fail or human promises fall through, our hope remains unshakeable because it rests in the God who cares for the vulnerable. We are invited to join his work by standing with those who carry heavy loads.",
    prayer: "Blessed Lord, you keep truth forever and lift up the bowed down. Be my helper today, and open my eyes to show your compassion to someone in need. Amen.",
  },
  'prov-16-3': {
    title: "Works Committed to the Lord",
    reflection: "Proverbs 16:3 gives a concrete rhythm for vocational life: roll your works upon the Lord, and your plans will be established. This is not a prosperity formula guaranteeing effortless wealth; it is the spiritual posture of offering your daily tasks as worship, trusting God to shape the outcome." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Anxiety at work often stems from believing that the entire weight of success rests on your shoulders alone. Releasing your responsibilities into God's hands before opening your email transforms work from stressful performance into faithful stewardship.",
    prayer: "Lord, I commit all my labor, projects, and conversations into your hands today. Purify my motives, and establish what aligns with your kingdom. Amen.",
  },
  'prov-18-10': {
    title: "Safety in the Strong Tower",
    reflection: "Ancient cities relied on fortified towers as places of ultimate retreat when enemies breached the outer walls. The name of the Lord represents his character, power, and covenant faithfulness. Running into his presence is an immediate spiritual refuge where the righteous find unassailable security." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When sudden panic, distressing news, or relational conflict breaches your composure, you do not have to stand and fight in your own strength. Run to the Lord in prayer; his presence is an impenetrable tower of peace.",
    prayer: "Lord, your name is a strong tower. When fear threatens my peace, draw me into your presence and keep me safe in your care. Amen.",
  },
  'prov-27-17': {
    title: "The Sharpening of Faithful Friendship",
    reflection: "Iron tools require the friction of another piece of iron to remain keen and effective. In the same way, human character is honed through honest, loving relationships. True spiritual companions do not flatter; they speak truth with humility, refining one another for faithful service." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Isolation makes the soul dull and vulnerable to deception. Intentionally investing in deep, honest Christian friendships provides accountability, encouragement, and the sharpening needed to navigate life with wisdom.",
    prayer: "Lord, thank you for companions who sharpen my faith and character. Give me humility to receive loving truth and grace to encourage those around me. Amen.",
  },
  'eccl-3-1-4': {
    title: "Grace for Every Appointed Season",
    reflection: "Ecclesiastes reminds us of the divine rhythm governing mortal life. There is a time for weeping and a time for laughing, a time for planting and a time for harvesting. Resisting the season we are in produces deep frustration, while trusting God's sovereignty allows us to find his grace in both shadow and sunshine." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "If you are in a season of quiet preparation, grief, or waiting, stop comparing your pace to someone else's harvest season. Embrace where God has placed you today, trusting that he makes all things beautiful in his time.",
    prayer: "Sovereign God, you hold the seasons of my life. Free me from the urge to rush your timing, and teach me to walk faithfully in the present day. Amen.",
  },
  'isaiah-25-1-4': {
    title: "A Canopy Against the Storm",
    reflection: "Isaiah's prophetic hymn praises God for fulfilling ancient plans with perfect fidelity. To the impoverished and the needy pressed down by ruthless circumstances, God is a fortress, a dry refuge from the cloudburst, and a sheltering shadow from the blistering desert sun." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Economic pressures, health concerns, and emotional exhaustion can leave you feeling battered by sudden squalls. Remember that God does not abandon the vulnerable; he is your immediate canopy and quiet shelter.",
    prayer: "Lord God, you are a stronghold to the poor and a refuge from the storm. Keep watch over my heart, and quiet my anxieties in your shadow. Amen.",
  },
  'isaiah-40-10-11': {
    title: "Carried Close to the Shepherd's Heart",
    reflection: "Isaiah brings together two seemingly paradoxical truths about God: his sovereign, arm-ruling majesty and his gentle shepherd care. The Almighty who governs the nations bends tenderly to gather the newborn lambs in his arms, carrying them close to his chest and gently guiding the weary." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When life demands more strength than you possess, you do not have to pretend to be heroic. Allow the Good Shepherd to carry your burdens and guide your steps with his gentle, attentive grace.",
    prayer: "Mighty Lord and gentle Shepherd, take me into your arms when my strength fails. Carry me close to your heart, and lead me in peace today. Amen.",
  },
  'isaiah-44-2-4': {
    title: "Streams Poured on Thirsty Ground",
    reflection: "Addressing a frightened, exile-weary people, God speaks words of tender reassurance: Do not fear, for you were formed by my hands from the womb. He promises not just a trickle of relief, but a torrent of water poured out upon dry land, renewing the spirit and causing fresh life to sprout like willows by flowing streams." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When your spiritual life feels barren or a creative project seems completely dry, do not surrender to despair. God is able to release unexpected streams of renewal and wisdom right where you felt most depleted.",
    prayer: "Lord, pour your living Spirit onto the parched places in my life. Bring forth fresh hope and fruitfulness where everything felt dry. Amen.",
  },
  'isaiah-54-17': {
    title: "The Heritage of Divine Vindication",
    reflection: "In this promise to the restored people of God, the Lord declares that no weapon formed against them will achieve ultimate ruin. Every tongue rising in malicious accusation will be refuted, because the vindication of God's servants originates from the Lord himself, not from human courts." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Criticism, unjust gossip, and internal feelings of worthlessness can wound deeply. Rest in the assurance that your ultimate identity and vindication come from Christ alone, whose finished work silences every accuser.",
    prayer: "Lord, thank you that my righteousness and protection come from you. Silence the voices of condemnation, and let me stand secure in your love. Amen.",
  },
  'isaiah-61-1-3': {
    title: "Beauty in Place of Ashes",
    reflection: "This prophetic commission, later claimed by Jesus in Nazareth, outlines the restorative heart of the gospel. The Anointed One is sent to bind up the brokenhearted, proclaim freedom to captives, and comfort all who mourn, placing a crown of beauty where there were ashes and wrapping the soul in a mantle of praise." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Grief, loss, and disappointment can leave life looking like a burnt landscape. The gospel does not ignore your ashes; it promises that Christ is actively redeeming your sorrow and preparing a harvest of enduring joy.",
    prayer: "Lord Jesus, bind up what is wounded in me. Exchange my heaviness for your oil of joy, and let my life become an oak of your righteousness. Amen.",
  },
  'jer-33-2-3': {
    title: "The Invitation to Call",
    reflection: "Spoken while Jeremiah was confined in the court of the guard during the siege of Jerusalem, this verse carries extraordinary weight. The Creator of the earth invites his imprisoned prophet to call upon him, promising to reveal great, hidden things that human ingenuity could never discover alone." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When you feel boxed in by difficult circumstances or lack clear direction, prayer is not a futile gesture. Call upon God with honest simplicity; he hears your voice and delights in opening doors of unexpected insight.",
    prayer: "Lord, Maker of heaven and earth, I call upon you today. Reveal your wisdom to my heart, and guide me through what I cannot understand on my own. Amen.",
  },
  'micah-7-18-19': {
    title: "Mercy That Casts Out Guilt",
    reflection: "Micah concludes his prophecy with wonder: Who is a God like you? Unlike pagan deities that were fickle and vengeful, the God of Israel delights in steadfast mercy. He does not hold onto anger, but treads our sins underfoot and hurls them into the deepest ocean depths, never to be dredged up again." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Old regrets have a way of resurfacing to whisper that you are permanently tarnished. Remember the finality of God's forgiveness: in Christ, your past is buried in the depths of divine love. Walk forward in joyful freedom.",
    prayer: "Merciful God, thank you for delighting in grace and hurling my sins into the sea. Help me live in the clean light of your forgiveness today. Amen.",
  },
  'habakkuk-3-18-19': {
    title: "Exulting on High Places",
    reflection: "Habakkuk looks out at total agricultural catastrophe: barren fig trees, empty vines, failing olives, and desolate stalls. Yet his faith makes a breathtaking pivot: he chooses to rejoice in the Lord and exult in the God of his salvation. God gives him agile, sure-footed strength like a deer traversing rugged mountain cliffs." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "True joy is not the byproduct of optimal economic conditions or easy circumstances. It is a decision to trust God even when external resources dry up, knowing that he will give you the stamina to walk across rough terrain.",
    prayer: "Lord God, you are my strength even when visible comforts fail. Make my feet sure like the deer, and enable me to walk faithfully on high ground. Amen.",
  },
  'zeph-3-14-17': {
    title: "The Lord Sings Over You",
    reflection: "Zephaniah reaches a soaring climax with the revelation of God's personal affection. The Lord has removed judgment and taken up residence in the midst of his people. He is not a stern, distant taskmaster, but a mighty savior who calms our fears with his love and literally rejoices over us with exuberant singing." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "If your concept of God is shaped by fear or suspicion that he is constantly irritated with you, let Zephaniah rewrite that picture. Rest in the tender reality that your heavenly Father delights in you and sings peace over your life.",
    prayer: "Mighty Savior, thank you for quieting my troubled thoughts with your love. Let the joy of your presence be my strength throughout this day. Amen.",
  },
  'matt-18-19-20': {
    title: "The Gathered Presence",
    reflection: "Jesus gives a profound promise to his community: where two or three are gathered together in his name, he is right there in their midst. Christian fellowship is not merely a social gathering; it is the living temple where Christ manifests his power and hears united prayers." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Do not attempt to walk through spiritual battles or difficult decisions in isolation. Reaching out to even one trusted friend in faith to pray in agreement invites the active presence and clarity of Christ into the situation.",
    prayer: "Lord Jesus, thank you for meeting with us when we gather in your name. Unite our hearts in prayer and let your living presence guide our fellowship today. Amen.",
  },
  'mark-10-45': {
    title: "Greatness in Holy Service",
    reflection: "Jesus completely overturns human hierarchies of power and dominance. The Son of Man did not come to demand deference, entitlement, or royal pampering, but to wash feet, serve the broken, and give his life as a ransom for the many. In his kingdom, service is the only mark of true nobility." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "In a culture obsessed with status, influence, and recognition, following Jesus means asking a different question: How can I humbly serve the people around me today? Simple acts of kindness carry immense kingdom weight.",
    prayer: "Lord Jesus, deliver me from pride and the craving for applause. Clothe me with your servant heart, and make me glad to help others today. Amen.",
  },
  'mark-12-29-31': {
    title: "The Great Commandment of Love",
    reflection: "Asked to identify the supreme commandment, Jesus unites the ancient Shema with Levitical compassion. The entire purpose of human existence is to love the one Lord with heart, soul, mind, and strength, and to let that vertical devotion pour outward in practical love for our neighbor." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Spiritual life is simplified when we focus on what matters most. Before entering meetings or facing family duties today, remember your calling: love God with all you have, and treat each person you encounter with dignity and grace.",
    prayer: "Lord God, teach me to love you with my entire being, and give me eyes of compassion to love my neighbor as myself in concrete deeds today. Amen.",
  },
  'luke-10-41-42': {
    title: "Choosing the Good Part",
    reflection: "In the home of Bethany, Martha was distracted by much serving, while Mary sat quietly at the feet of Jesus, listening to his word. Jesus does not condemn hospitality, but gently identifies the source of anxiety: Martha was troubled about many things, while Mary chose the one necessary thing that cannot be stolen." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "It is easy to become so consumed by serving, organizing, and managing tasks that we lose our connection to Christ. Prioritize sitting at the feet of Jesus in stillness before rushing into the demands of your schedule.",
    prayer: "Jesus, quiet the hurried anxiety within my soul. Help me pause to listen to your voice and choose the good part that will never be taken away. Amen.",
  },
  'luke-12-32': {
    title: "The Father's Good Pleasure",
    reflection: "Jesus addresses his disciples as a \"little flock\", acknowledging their vulnerability, small numbers, and natural fears in a threatening world. He silences their anxiety with a glorious truth: the Father takes personal, overflowing pleasure in bestowing upon them his eternal kingdom." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Worry often convinces us that we must claw for our security in a hostile environment. Jesus reassures you that you are not a neglected orphan; you are a cherished child whose Father delights in providing for your deepest needs.",
    prayer: "Loving Father, thank you for silencing my fears with your kindness. Help me trust that you take pleasure in caring for me and providing for my journey. Amen.",
  },
  'luke-18-1-8': {
    title: "Praying and Not Losing Heart",
    reflection: "Jesus tells the parable of the persistent widow to teach that his disciples must pray always and refuse to become discouraged. If even an unjust, hardened judge eventually listens to persistent cries, how much more eagerly will our righteous, loving Father vindicate his chosen children who call out day and night?" + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When answers to important prayers seem delayed, we are often tempted to stop asking. Jesus encourages you to keep knocking with patient faith; your persistence is not annoying to God, it is an expression of deep trust.",
    prayer: "Father, give me the gift of faithful persistence. When weariness tempts me to give up, strengthen my heart to keep praying and trusting your timing. Amen.",
  },
  'john-1-4-5': {
    title: "The Light Darkness Cannot Overcome",
    reflection: "The opening of John's Gospel unveils cosmic hope: in the Word was life, and that life is the radiant light of the human race. The light shines directly into the darkness, and no shadow, evil, or despair has ever possessed the capacity to extinguish or master it." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When cultural confusion or personal sorrow seems overwhelming, remember that darkness has no substance of its own; it is simply the absence of light. Christ's living light in you is victorious and cannot be defeated.",
    prayer: "Lord Jesus, you are the true light that overcomes all darkness. Shine brightly through my thoughts and actions today, dispelling all fear and gloom. Amen.",
  },
  'rom-5-1-5': {
    title: "Hope That Never Disappoints",
    reflection: "Paul outlines the golden chain of Christian assurance: justified by faith, we have peace with God through Christ. Even when trials press in, they produce endurance, endurance produces proven character, and character produces hope. This hope never puts us to shame because God's love has been lavished into our hearts by the Spirit." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Hard seasons are not wasted in God's economy. The difficulties you face today are being shaped by grace into perseverance and deep spiritual resilience. You can rejoice knowing that God's love holds you secure.",
    prayer: "Lord, thank you for peace with you through Christ. In every trial, deepen my endurance and anchor my heart in the hope that never disappoints. Amen.",
  },
  '1-cor-15-58': {
    title: "Labor That Is Never in Vain",
    reflection: "Paul concludes his towering chapter on the resurrection of Christ with an immediate, practical application. Because Christ has conquered death and our future resurrection is assured, we can be steadfast and immovable. Every ordinary duty, prayer, and loving sacrifice offered in the Lord possesses eternal significance." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When your daily work, parenting, or ministry feels repetitive and unnoticed, remember the resurrection. Nothing done in love for Christ is wasted or forgotten; your quiet faithfulness is preserved in his eternal kingdom.",
    prayer: "Risen Lord, make me firm and steadfast in my calling today. Remind me that no small act of love or quiet duty done in your name is ever in vain. Amen.",
  },
  '2-cor-5-18-20': {
    title: "Ambassadors of Reconciling Grace",
    reflection: "The heart of the Christian mission is reconciliation. God did not wait for humanity to make amends; he took the initiative in Christ, reconciling the world to himself without counting our trespasses against us. He now entrusts this gentle message to us, commissioning us as ambassadors of divine peace." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Holding grudges or nursing bitterness poisons the spirit and contradicts our calling. As a recipient of immense mercy, ask God for the humility to extend forgiveness and build bridges of understanding where conflict exists.",
    prayer: "God of grace, thank you for reconciling me to yourself through Christ. Make me a gentle ambassador of your peace and forgiveness to those I meet today. Amen.",
  },
  'eph-3-16-19': {
    title: "Rooted in the Vastness of Love",
    reflection: "Paul kneels in awe, praying that believers would be strengthened with power in the inner self through the Holy Spirit. He asks that we be firmly rooted and grounded in love, given supernatural ability to comprehend the boundless breadth, length, height, and depth of the love of Christ that surpasses mere intellectual knowledge." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When self-doubt or external rejection makes you question your value, meditate on the sheer dimensions of Christ's love. You are not barely tolerated; you are surrounded by an ocean of divine affection that fills you with God's fullness.",
    prayer: "Father of glory, strengthen my inner spirit with your power today. Root my heart deeply in Christ's love, and let its limitless depth quiet all my fears. Amen.",
  },
  'col-3-15-17': {
    title: "The Peace of God as Umpire",
    reflection: "Paul instructs believers to let the peace of God rule in their hearts. The Greek word suggests an umpire arbitrating a contest: when competing thoughts, grievances, or anxieties pull at your attention, Christ's peace is to settle the issue. Accompanied by mutual teaching and continuous thanksgiving, everything is done in his holy name." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Before you make an impulsive decision or fire off a sharp reply, pause and let Christ's peace decide the path. Living with a grateful heart prevents resentment from establishing a foothold in your relationships.",
    prayer: "Prince of Peace, let your stillness govern my heart and mind today. Let the word of Christ dwell in me richly, and fill my lips with gratitude. Amen.",
  },
  '1-thess-5-23-24': {
    title: "Faithful to Complete the Work",
    reflection: "Paul concludes his letter with a benediction of total sanctification. The God of peace desires to keep our entire being, spirit, soul, and body, blameless and sound. The ground of our confidence does not rest on human perfection, but on the character of God: he who calls you is faithful, and he will do it." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Spiritual growth often feels slow, and we can easily become discouraged by our recurring weaknesses. Take heart in God's promise: the work of transforming you into Christ's likeness is carried by his faithfulness, not your anxious striving.",
    prayer: "God of peace, sanctify my spirit, soul, and body today. Thank you for your unfailing promise to complete the good work you have begun in my life. Amen.",
  },
  '2-thess-3-16': {
    title: "Peace at All Times, in All Ways",
    reflection: "In a community unsettled by persecution and apocalyptic anxiety, Paul speaks a blessing of comprehensive peace. He does not pray for a temporary truce or occasional relief, but asks that the Lord of peace himself give peace continually and in every conceivable circumstance through his abiding presence." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Peace is not the absence of external trouble; it is the active presence of a person, the Lord Jesus Christ. No matter what unexpected surprises arrive in your schedule today, his peace walks with you into every room.",
    prayer: "Lord of peace, grant me your deep stillness at all times and in all ways. Be with me throughout this day, and let your presence calm my spirit. Amen.",
  },
  '1-tim-6-11-12': {
    title: "Pursuing the Life That Is Truly Life",
    reflection: "Paul charges his young disciple Timothy to flee the destructive traps of greed and instead follow after righteousness, godliness, faith, love, perseverance, and gentleness. Running the good race of faith means keeping a firm grip on eternal life, honoring the good confession made before many witnesses." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Every day our culture urges us to chase shallow metrics: status, wealth, and applause. Choosing instead to pursue gentleness, integrity, and faith anchors your life in eternal reality and yields deep, lasting contentment.",
    prayer: "Lord, help me flee empty pursuits and chase after righteousness, faith, and love. Give me endurance to fight the good fight and hold fast to eternal life. Amen.",
  },
  '2-tim-4-7-8': {
    title: "Finishing the Course with Joy",
    reflection: "Writing from a Roman prison cell near the end of his earthly life, Paul looks back not with regret, but with quiet triumph. He has fought the good fight, finished the appointed course, and preserved the faith intact. Awaiting him is the crown of righteousness awarded by the righteous Judge to all who love his appearing." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Life is a marathon requiring patient fidelity through ordinary, unheralded days. Focus on being faithful in the small responsibilities before you today, knowing that God honors every step taken in devotion to him.",
    prayer: "Lord, give me strength to run my race with endurance and keep the faith through every challenge. Keep my eyes fixed on your eternal reward. Amen.",
  },
  'heb-4-14-16': {
    title: "Boldness at the Throne of Grace",
    reflection: "The author of Hebrews encourages believers with the sympathetic humanity of Jesus. Because our great high priest was tested in all points as we are, yet without sin, he understands our frailty from within. We do not approach a throne of condemnation, but a throne of grace where we receive mercy and timely help in our hour of need." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "When you feel weak, tempted, or ashamed, the enemy whispers that you should stay away from God until you improve. Hebrews invites the exact opposite: run immediately to the throne of grace, where mercy and understanding await you.",
    prayer: "Lord Jesus, thank you for understanding my weaknesses. I come boldly to your throne of grace today to receive your mercy and find timely help for my soul. Amen.",
  },
  '1-john-3-18-20': {
    title: "Greater Than Our Accusing Hearts",
    reflection: "John urges the church to love not merely in sentiment or speech, but in concrete truth and sacrificial deeds. When our sensitive conscience or internal guilt attempts to condemn us, we can reassure our hearts before God: he is greater than our self-accusations, and his comprehensive knowledge is wrapped in mercy." + '\n\n' + TONE_SUFFIX.balanced,
    relevance: "Many believers are held hostage by an inner critic that constantly accuses them of falling short. When your heart condemns you, anchor yourself in the greater truth of God's love: he knows everything about you, and still loves you in Christ.",
    prayer: "Father, teach me to love others in deed and truth. When my heart condemns me, remind me that you are greater than my heart and that your grace holds me secure. Amen.",
  },
};

function buildFallbackDraft(passage: ScripturePassage, tone: ToneStyle): SermonDraft {
  return {
    title: `Reading ${passage.reference} Slowly`,
    reflection: `No study has been written for ${passage.reference} here yet, so let the passage speak first. Read it once for what is happening. Who is speaking, and to whom? Read it again for what it shows of God. Then read what comes before and after it, because a passage is rarely finished where the quotation ends.\n\n${TONE_SUFFIX[tone]}`,
    relevance: `On the third reading, notice the word or phrase that will not let you go. Stay with it a while. Ask what it corrects, what it comforts, and what one faithful act it asks of you before the day is over.`,
    prayer: `Lord, keep me close to the words actually given here. Show me what is true in them, and shape one faithful response in me today. Amen.`,
  };
}

Object.assign(SERMON_LIBRARY, YEAR_SERMONS);

export function buildGroundedSermon(passage: ScripturePassage, tone: ToneStyle): Sermon {
  const draft = SERMON_LIBRARY[passage.id] ?? buildFallbackDraft(passage, tone);
  let reflection = draft.reflection;
  if (reflection.includes(TONE_SUFFIX.balanced)) {
    if (tone === 'gentle') {
      reflection = reflection.replace(TONE_SUFFIX.balanced, TONE_SUFFIX.gentle);
    } else if (tone === 'traditional') {
      reflection = reflection.replace(TONE_SUFFIX.balanced, TONE_SUFFIX.traditional);
    }
  } else {
    reflection = `${reflection}\n\n${TONE_SUFFIX[tone]}`;
  }

  return {
    id: `sermon-${passage.id}-${tone}`,
    title: tone === 'traditional' ? `Meditation: ${draft.title}` : draft.title,
    passage,
    reflection,
    relevance: draft.relevance,
    prayer: draft.prayer,
    createdAt: new Date().toISOString(),
  };
}

export function getGroundedSermonDrafts(): Record<string, SermonDraft> {
  return SERMON_LIBRARY;
}
