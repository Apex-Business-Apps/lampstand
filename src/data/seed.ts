import type { ScripturePassage, Sermon, GuidanceResult, DailyLight, ContentTheme } from '@/types';

export const SEED_PASSAGES: ScripturePassage[] = [
  {
    id: 'john-14-27', book: 'John', chapter: 14, verseStart: 27, verseEnd: 27,
    text: '"Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don’t let your heart be troubled, neither let it be fearful."',
    translation: 'WEB', reference: 'John 14:27',
  },
  {
    id: 'psalm-23-1-4', book: 'Psalms', chapter: 23, verseStart: 1, verseEnd: 4,
    text: '"The LORD is my shepherd; I shall lack nothing. He makes me lie down in green pastures. He leads me beside still waters. He restores my soul. He guides me in the paths of righteousness for his name’s sake. Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me. Your rod and your staff, they comfort me."',
    translation: 'WEB', reference: 'Psalm 23:1-4',
  },
  {
    id: 'matt-11-28-30', book: 'Matthew', chapter: 11, verseStart: 28, verseEnd: 30,
    text: '"Come to me, all you who labor and are heavily burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart; and you will find rest for your souls. For my yoke is easy, and my burden is light."',
    translation: 'WEB', reference: 'Matthew 11:28-30',
  },
  {
    id: 'phil-4-6-7', book: 'Philippians', chapter: 4, verseStart: 6, verseEnd: 7,
    text: '"In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus."',
    translation: 'WEB', reference: 'Philippians 4:6-7',
  },
  {
    id: 'isaiah-41-10', book: 'Isaiah', chapter: 41, verseStart: 10, verseEnd: 10,
    text: '"Don’t you be afraid, for I am with you. Don’t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness."',
    translation: 'WEB', reference: 'Isaiah 41:10',
  },
  {
    id: 'rom-8-28', book: 'Romans', chapter: 8, verseStart: 28, verseEnd: 28,
    text: '"We know that all things work together for good for those who love God, for those who are called according to his purpose."',
    translation: 'WEB', reference: 'Romans 8:28',
  },
  {
    id: 'psalm-46-10', book: 'Psalms', chapter: 46, verseStart: 10, verseEnd: 10,
    text: '"Be still, and know that I am God. I will be exalted among the nations. I will be exalted on the earth."',
    translation: 'WEB', reference: 'Psalm 46:10',
  },
  {
    id: 'jer-29-11', book: 'Jeremiah', chapter: 29, verseStart: 11, verseEnd: 11,
    text: '"‘For I know the thoughts that I think toward you,’ says the LORD, ‘thoughts of peace, and not of evil, to give you hope and a future.’"',
    translation: 'WEB', reference: 'Jeremiah 29:11',
  },
  {
    id: 'psalm-34-18', book: 'Psalms', chapter: 34, verseStart: 18, verseEnd: 18,
    text: '"The LORD is near to those who have a broken heart, and saves those who have a crushed spirit."',
    translation: 'WEB', reference: 'Psalm 34:18',
  },
  {
    id: '1-cor-13-4-7', book: '1 Corinthians', chapter: 13, verseStart: 4, verseEnd: 7,
    text: '"Love is patient and is kind. Love doesn’t envy. Love doesn’t brag, is not proud, doesn’t behave itself inappropriately, doesn’t seek its own way, is not provoked, takes no account of evil; doesn’t rejoice in unrighteousness, but rejoices with the truth; bears all things, believes all things, hopes all things, and endures all things."',
    translation: 'WEB', reference: '1 Corinthians 13:4-7',
  },
  {
    id: 'prov-3-5-6', book: 'Proverbs', chapter: 3, verseStart: 5, verseEnd: 6,
    text: '"Trust in the LORD with all your heart, and don’t lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight."',
    translation: 'WEB', reference: 'Proverbs 3:5-6',
  },
  {
    id: 'matt-5-14-16', book: 'Matthew', chapter: 5, verseStart: 14, verseEnd: 16,
    text: '"You are the light of the world. A city located on a hill can’t be hidden. Neither do you light a lamp and put it under a measuring basket, but on a stand; and it shines to all who are in the house. Even so, let your light shine before men, that they may see your good works and glorify your Father who is in heaven."',
    translation: 'WEB', reference: 'Matthew 5:14-16',
  },
  {
    id: 'lam-3-22-23', book: 'Lamentations', chapter: 3, verseStart: 22, verseEnd: 23,
    text: '"It is because of the LORD’s loving kindnesses that we are not consumed, because his mercies don’t fail. They are new every morning. Great is your faithfulness."', translation: 'WEB', reference: 'Lamentations 3:22-23',
  },
  {
    id: 'isa-40-31', book: 'Isaiah', chapter: 40, verseStart: 31, verseEnd: 31,
    text: '"But those who wait for the LORD will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint."', translation: 'WEB', reference: 'Isaiah 40:31',
  },
  {
    id: 'josh-1-9', book: 'Joshua', chapter: 1, verseStart: 9, verseEnd: 9,
    text: '"Haven’t I commanded you? Be strong and courageous. Don’t be afraid. Don’t be dismayed, for the LORD your God is with you wherever you go."', translation: 'WEB', reference: 'Joshua 1:9',
  },
  {
    id: 'zeph-3-17', book: 'Zephaniah', chapter: 3, verseStart: 17, verseEnd: 17,
    text: '"The LORD, your God, is among you, a mighty one who will save. He will rejoice over you with joy. He will calm you in his love. He will rejoice over you with singing."', translation: 'WEB', reference: 'Zephaniah 3:17',
  },
  {
    id: 'psalm-121-1-2', book: 'Psalms', chapter: 121, verseStart: 1, verseEnd: 2,
    text: '"I will lift up my eyes to the hills. Where does my help come from? My help comes from the LORD, who made heaven and earth."', translation: 'WEB', reference: 'Psalm 121:1-2',
  },
  {
    id: 'rom-12-2', book: 'Romans', chapter: 12, verseStart: 2, verseEnd: 2,
    text: '"Don’t be conformed to this world, but be transformed by the renewing of your mind, so that you may prove what is the good, well-pleasing, and perfect will of God."', translation: 'WEB', reference: 'Romans 12:2',
  },
  {
    id: '2-cor-12-9', book: '2 Corinthians', chapter: 12, verseStart: 9, verseEnd: 9,
    text: '"He has said to me, ‘My grace is sufficient for you, for my power is made perfect in weakness.’ Most gladly therefore I will rather glory in my weaknesses, that the power of Christ may rest on me."', translation: 'WEB', reference: '2 Corinthians 12:9',
  },
  {
    id: 'eph-2-8-9', book: 'Ephesians', chapter: 2, verseStart: 8, verseEnd: 9,
    text: '"For by grace you have been saved through faith, and that not of yourselves; it is the gift of God, not of works, that no one would boast."', translation: 'WEB', reference: 'Ephesians 2:8-9',
  },
  {
    id: 'col-3-12-14', book: 'Colossians', chapter: 3, verseStart: 12, verseEnd: 14,
    text: '"Put on therefore, as God’s chosen ones, holy and beloved, a heart of compassion, kindness, lowliness, humility, and perseverance; bearing with one another, and forgiving each other, if any man has a complaint against any; even as Christ forgave you, so you also do. Above all these things, walk in love, which is the bond of perfection."', translation: 'WEB', reference: 'Colossians 3:12-14',
  },
  {
    id: 'heb-4-15-16', book: 'Hebrews', chapter: 4, verseStart: 15, verseEnd: 16,
    text: '"For we don’t have a high priest who can’t be touched with the feeling of our infirmities, but one who has been in all points tempted like we are, yet without sin. Let’s therefore draw near with boldness to the throne of grace, that we may receive mercy and may find grace for help in time of need."', translation: 'WEB', reference: 'Hebrews 4:15-16',
  },
  {
    id: 'jas-1-2-4', book: 'James', chapter: 1, verseStart: 2, verseEnd: 4,
    text: '"Count it all joy, my brothers, when you fall into various temptations, knowing that the testing of your faith produces endurance. Let endurance have its perfect work, that you may be perfect and complete, lacking in nothing."', translation: 'WEB', reference: 'James 1:2-4',
  },
  {
    id: '1-pet-5-7', book: '1 Peter', chapter: 5, verseStart: 7, verseEnd: 7,
    text: '"Casting all your worries on him, because he cares for you."', translation: 'WEB', reference: '1 Peter 5:7',
  },
  {
    id: '1-john-4-18', book: '1 John', chapter: 4, verseStart: 18, verseEnd: 18,
    text: '"There is no fear in love; but perfect love casts out fear, because fear has punishment. He who fears is not made perfect in love."', translation: 'WEB', reference: '1 John 4:18',
  },
  {
    id: 'rev-21-3-4', book: 'Revelation', chapter: 21, verseStart: 3, verseEnd: 4,
    text: '"I heard a loud voice out of heaven saying, ‘Behold, God’s dwelling is with people; and he will dwell with them, and they will be his people, and God himself will be with them as their God. He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain any more. The first things have passed away.’"', translation: 'WEB', reference: 'Revelation 21:3-4',
  },
  {
    id: 'matt-6-33-34', book: 'Matthew', chapter: 6, verseStart: 33, verseEnd: 34,
    text: '"But seek first God’s Kingdom and his righteousness; and all these things will be given to you as well. Therefore don’t be anxious for tomorrow, for tomorrow will be anxious for itself. Each day’s own evil is sufficient."', translation: 'WEB', reference: 'Matthew 6:33-34',
  },
  {
    id: 'john-16-33', book: 'John', chapter: 16, verseStart: 33, verseEnd: 33,
    text: '"I have told you these things, that in me you may have peace. In the world you have trouble; but cheer up! I have overcome the world."', translation: 'WEB', reference: 'John 16:33',
  },
  {
    id: 'rom-15-13', book: 'Romans', chapter: 15, verseStart: 13, verseEnd: 13,
    text: '"Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope in the power of the Holy Spirit."', translation: 'WEB', reference: 'Romans 15:13',
  },
  {
    id: 'gal-5-22-23', book: 'Galatians', chapter: 5, verseStart: 22, verseEnd: 23,
    text: '"But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control. Against such things there is no law."', translation: 'WEB', reference: 'Galatians 5:22-23',
  },
  {
    id: 'phil-1-6', book: 'Philippians', chapter: 1, verseStart: 6, verseEnd: 6,
    text: '"Being confident of this very thing, that he who began a good work in you will complete it until the day of Jesus Christ."', translation: 'WEB', reference: 'Philippians 1:6',
  },
  {
    id: 'gen-50-20', book: 'Genesis', chapter: 50, verseStart: 20, verseEnd: 20,
    text: '"As for you, you meant evil against me, but God meant it for good, to save many people alive, as is happening today."', translation: 'WEB', reference: 'Genesis 50:20',
  },
  {
    id: 'exod-14-14', book: 'Exodus', chapter: 14, verseStart: 14, verseEnd: 14,
    text: '"The LORD will fight for you, and you shall be still."', translation: 'WEB', reference: 'Exodus 14:14',
  },
  {
    id: '1-kings-19-11-12', book: '1 Kings', chapter: 19, verseStart: 11, verseEnd: 12,
    text: '"He said, ‘Go out and stand on the mountain before the LORD.’ Behold, the LORD passed by, and a great and strong wind tore the mountains and broke in pieces the rocks before the LORD; but the LORD was not in the wind. After the wind there was an earthquake; but the LORD was not in the earthquake. After the earthquake a fire passed; but the LORD was not in the fire. After the fire, there was a still small voice."', translation: 'WEB', reference: '1 Kings 19:11-12',
  },
  {
    id: 'job-38-4', book: 'Job', chapter: 38, verseStart: 4, verseEnd: 4,
    text: '"Where were you when I laid the foundations of the earth? Declare, if you have understanding."', translation: 'WEB', reference: 'Job 38:4',
  },
  {
    id: 'micah-6-8', book: 'Micah', chapter: 6, verseStart: 8, verseEnd: 8,
    text: '"He has shown you, O man, what is good. What does the LORD require of you, but to act justly, to love mercy, and to walk humbly with your God?"', translation: 'WEB', reference: 'Micah 6:8',
  },
  {
    id: 'luke-15-20', book: 'Luke', chapter: 15, verseStart: 20, verseEnd: 20,
    text: '"He arose and came to his father. But while he was still far off, his father saw him and was moved with compassion, and ran, fell on his neck, and kissed him."', translation: 'WEB', reference: 'Luke 15:20',
  },
  {
    id: 'luke-10-33-34', book: 'Luke', chapter: 10, verseStart: 33, verseEnd: 34,
    text: '"But a certain Samaritan, as he traveled, came where he was. When he saw him, he was moved with compassion, came to him, and bound up his wounds, pouring on oil and wine. He set him on his own animal, brought him to an inn, and took care of him."', translation: 'WEB', reference: 'Luke 10:33-34',
  },
  {
    id: 'matt-13-44', book: 'Matthew', chapter: 13, verseStart: 44, verseEnd: 44,
    text: '"Again, the Kingdom of Heaven is like treasure hidden in the field, which a man found and hid. In his joy, he goes and sells all that he has and buys that field."', translation: 'WEB', reference: 'Matthew 13:44',
  },
  {
    id: 'matt-25-40', book: 'Matthew', chapter: 25, verseStart: 40, verseEnd: 40,
    text: '"The King will answer them, ‘Most certainly I tell you, because you did it to one of the least of these my brothers, you did it to me.’"', translation: 'WEB', reference: 'Matthew 25:40',
  },
  {
    id: 'john-1-5', book: 'John', chapter: 1, verseStart: 5, verseEnd: 5,
    text: '"The light shines in the darkness, and the darkness hasn’t overcome it."', translation: 'WEB', reference: 'John 1:5',
  },
  {
    id: 'john-15-5', book: 'John', chapter: 15, verseStart: 5, verseEnd: 5,
    text: '"I am the vine. You are the branches. He who remains in me and I in him bears much fruit, for apart from me you can do nothing."', translation: 'WEB', reference: 'John 15:5',
  },
  {
    id: 'rom-5-8', book: 'Romans', chapter: 5, verseStart: 8, verseEnd: 8,
    text: '"But God commends his own love toward us, in that while we were yet sinners, Christ died for us."', translation: 'WEB', reference: 'Romans 5:8',
  },
  {
    id: 'eph-3-20-21', book: 'Ephesians', chapter: 3, verseStart: 20, verseEnd: 21,
    text: '"Now to him who is able to do exceedingly abundantly above all that we ask or think, according to the power that works in us, to him be the glory in the assembly and in Christ Jesus to all generations, forever and ever. Amen."', translation: 'WEB', reference: 'Ephesians 3:20-21',
  },
  {
    id: '2-cor-4-16-17', book: '2 Corinthians', chapter: 4, verseStart: 16, verseEnd: 17,
    text: '"Therefore we don’t faint, but though our outward person is decaying, yet our inward person is renewed day by day. For our light affliction, which is for the moment, works for us more and more exceedingly an eternal weight of glory"', translation: 'WEB', reference: '2 Corinthians 4:16-17',
  },
  {
    id: 'luke-24-32', book: 'Luke', chapter: 24, verseStart: 32, verseEnd: 32,
    text: '"They said to one another, ‘Weren’t our hearts burning within us while he spoke to us along the way, and while he opened the Scriptures to us?’"', translation: 'WEB', reference: 'Luke 24:32',
  },
  {
    id: 'eccl-3-11', book: 'Ecclesiastes', chapter: 3, verseStart: 11, verseEnd: 11,
    text: '"He has made everything beautiful in its time. He has also set eternity in their hearts, yet so that man can’t find out the work that God has done from the beginning even to the end."', translation: 'WEB', reference: 'Ecclesiastes 3:11',
  },
  {
    id: 'gen-16-13', book: 'Genesis', chapter: 16, verseStart: 13, verseEnd: 13,
    text: '"She called the name of the LORD who spoke to her, ‘You are a God who sees,’ for she said, ‘Have I even stayed alive after seeing him?’"', translation: 'WEB', reference: 'Genesis 16:13',
  },
  {
    id: 'isa-53-3', book: 'Isaiah', chapter: 53, verseStart: 3, verseEnd: 3,
    text: '"He was despised and rejected by men, a man of suffering and acquainted with disease. He was despised as one from whom men hide their face; and we didn’t respect him."', translation: 'WEB', reference: 'Isaiah 53:3',
  },
  {
    id: 'hosea-2-14', book: 'Hosea', chapter: 2, verseStart: 14, verseEnd: 14,
    text: '"Therefore behold, I will allure her, and bring her into the wilderness, and speak tenderly to her."', translation: 'WEB', reference: 'Hosea 2:14',
  },
  {
    id: 'hab-3-17-18', book: 'Habakkuk', chapter: 3, verseStart: 17, verseEnd: 18,
    text: '"For even though the fig tree doesn’t flourish, nor fruit be in the vines, the labor of the olive fails, the fields yield no food, the flocks are cut off from the fold, and there is no herd in the stalls, yet I will rejoice in the LORD. I will be joyful in the God of my salvation!"', translation: 'WEB', reference: 'Habakkuk 3:17-18',
  },
  {
    id: 'mark-9-24', book: 'Mark', chapter: 9, verseStart: 24, verseEnd: 24,
    text: '"Immediately the father of the child cried out with tears, ‘I believe. Help my unbelief!’"', translation: 'WEB', reference: 'Mark 9:24',
  },
  {
    id: 'luke-7-47', book: 'Luke', chapter: 7, verseStart: 47, verseEnd: 47,
    text: '"Therefore I tell you, her sins, which are many, are forgiven, for she loved much. But one to whom little is forgiven, loves little."', translation: 'WEB', reference: 'Luke 7:47',
  },
  {
    id: 'john-11-35', book: 'John', chapter: 11, verseStart: 35, verseEnd: 35,
    text: '"Jesus wept."', translation: 'WEB', reference: 'John 11:35',
  },
  {
    id: 'acts-17-27-28', book: 'Acts', chapter: 17, verseStart: 27, verseEnd: 28,
    text: '"That they should seek the Lord, if perhaps they might reach out for him and find him, though he is not far from each one of us. ‘For in him we live, move, and have our being.’ As some of your own poets have said, ‘For we are also his offspring.’"', translation: 'WEB', reference: 'Acts 17:27-28',
  },
  {
    id: 'rom-8-1', book: 'Romans', chapter: 8, verseStart: 1, verseEnd: 1,
    text: '"There is therefore now no condemnation to those who are in Christ Jesus, who don’t walk according to the flesh, but according to the Spirit."', translation: 'WEB', reference: 'Romans 8:1',
  },
  {
    id: '2-cor-1-3-4', book: '2 Corinthians', chapter: 1, verseStart: 3, verseEnd: 4,
    text: '"Blessed be the God and Father of our Lord Jesus Christ, the Father of mercies and God of all comfort, who comforts us in all our affliction, that we may be able to comfort those who are in any affliction, through the comfort with which we ourselves are comforted by God."', translation: 'WEB', reference: '2 Corinthians 1:3-4',
  },
  {
    id: 'gal-2-20', book: 'Galatians', chapter: 2, verseStart: 20, verseEnd: 20,
    text: '"I have been crucified with Christ, and it is no longer I who live, but Christ lives in me. That life which I now live in the flesh, I live by faith in the Son of God, who loved me and gave himself up for me."', translation: 'WEB', reference: 'Galatians 2:20',
  },
  {
    id: 'phil-2-5-7', book: 'Philippians', chapter: 2, verseStart: 5, verseEnd: 7,
    text: '"Have this in your mind, which was also in Christ Jesus, who, existing in the form of God, didn’t consider equality with God a thing to be grasped, but emptied himself, taking the form of a servant, being made in the likeness of men."', translation: 'WEB', reference: 'Philippians 2:5-7',
  },
  {
    id: 'heb-12-1-2', book: 'Hebrews', chapter: 12, verseStart: 1, verseEnd: 2,
    text: '"Therefore let’s also, seeing we are surrounded by so great a cloud of witnesses, lay aside every weight and the sin which so easily entangles us, and let’s run with perseverance the race that is set before us, looking to Jesus, the author and perfecter of faith, who for the joy that was set before him endured the cross, despising its shame, and has sat down at the right hand of the throne of God."', translation: 'WEB', reference: 'Hebrews 12:1-2',
  },
  {
    id: 'rev-3-20', book: 'Revelation', chapter: 3, verseStart: 20, verseEnd: 20,
    text: '"Behold, I stand at the door and knock. If anyone hears my voice and opens the door, then I will come in to him and will dine with him, and he with me."', translation: 'WEB', reference: 'Revelation 3:20',
  },
  {
    id: 'psalm-130-1-2', book: 'Psalms', chapter: 130, verseStart: 1, verseEnd: 2,
    text: '"Out of the depths I have cried to you, LORD. Lord, hear my voice. Let your ears be attentive to the voice of my petitions."', translation: 'WEB', reference: 'Psalm 130:1-2',
  },
  {
    id: 'isa-43-1-2', book: 'Isaiah', chapter: 43, verseStart: 1, verseEnd: 2,
    text: '"But now the LORD who created you, Jacob, and he who formed you, Israel, says: ‘Don’t be afraid, for I have redeemed you. I have called you by your name. You are mine. When you pass through the waters, I will be with you, and through the rivers, they will not overflow you. When you walk through the fire, you will not be burned, and flame will not scorch you.’"', translation: 'WEB', reference: 'Isaiah 43:1-2',
  },
  {
    id: 'lam-3-19-21', book: 'Lamentations', chapter: 3, verseStart: 19, verseEnd: 21,
    text: '"Remember my affliction and my misery, the wormwood and the bitterness. My soul still remembers them, and is bowed down within me. This I recall to my mind; therefore I have hope."', translation: 'WEB', reference: 'Lamentations 3:19-21',
  },
  {
    id: 'psalm-51-17', book: 'Psalms', chapter: 51, verseStart: 17, verseEnd: 17,
    text: '"The sacrifices of God are a broken spirit. O God, you will not despise a broken and contrite heart."', translation: 'WEB', reference: 'Psalm 51:17',
  },
  {
    id: '2-cor-4-7-9', book: '2 Corinthians', chapter: 4, verseStart: 7, verseEnd: 9,
    text: '"But we have this treasure in clay vessels, that the exceeding greatness of the power may be of God and not from ourselves. We are pressed on every side, yet not crushed; perplexed, yet not to despair; pursued, yet not forsaken; struck down, yet not destroyed"', translation: 'WEB', reference: '2 Corinthians 4:7-9',
  },
  {
    id: 'mark-4-39-40', book: 'Mark', chapter: 4, verseStart: 39, verseEnd: 40,
    text: '"He awoke and rebuked the wind, and said to the sea, ‘Peace! Be still!’ The wind ceased and there was a great calm. He said to them, ‘Why are you so afraid? How is it that you have no faith?’"', translation: 'WEB', reference: 'Mark 4:39-40',
  },
  {
    id: 'john-13-7', book: 'John', chapter: 13, verseStart: 7, verseEnd: 7,
    text: '"Jesus answered him, ‘You don’t know what I am doing now, but you will understand later.’"', translation: 'WEB', reference: 'John 13:7',
  },
  {
    id: 'rom-8-26', book: 'Romans', chapter: 8, verseStart: 26, verseEnd: 26,
    text: '"In the same way, the Spirit also helps our weaknesses, for we don’t know how to pray as we ought. But the Spirit himself makes intercession for us with groanings which can’t be uttered."', translation: 'WEB', reference: 'Romans 8:26',
  },
  {
    id: 'job-13-15', book: 'Job', chapter: 13, verseStart: 15, verseEnd: 15,
    text: '"Behold, he will kill me. I have no hope. Nevertheless, I will maintain my ways before him."', translation: 'WEB', reference: 'Job 13:15',
  },
  {
    id: 'psalm-88-18', book: 'Psalms', chapter: 88, verseStart: 18, verseEnd: 18,
    text: '"You have put lover and friend far from me, and my friends into darkness."', translation: 'WEB', reference: 'Psalm 88:18',
  },
  {
    id: 'matt-26-39', book: 'Matthew', chapter: 26, verseStart: 39, verseEnd: 39,
    text: '"He went forward a little, fell on his face, and prayed, saying, ‘My Father, if it is possible, let this cup pass away from me; nevertheless, not what I desire, but what you desire.’"', translation: 'WEB', reference: 'Matthew 26:39',
  },
  {
    id: 'john-20-27-28', book: 'John', chapter: 20, verseStart: 27, verseEnd: 28,
    text: '"Then he said to Thomas, ‘Reach here your finger, and see my hands. Reach here your hand, and put it into my side. Don’t be unbelieving, but believing.’ Thomas answered him, ‘My Lord and my God!’"', translation: 'WEB', reference: 'John 20:27-28',
  },
  {
    id: 'luke-22-31-32', book: 'Luke', chapter: 22, verseStart: 31, verseEnd: 32,
    text: '"The Lord said, ‘Simon, Simon, behold, Satan asked to have all of you, that he might sift you as wheat, but I prayed for you, that your faith wouldn’t fail. You, when once you have turned again, establish your brothers.’"', translation: 'WEB', reference: 'Luke 22:31-32',
  },
  {
    id: 'psalm-27-13-14', book: 'Psalms', chapter: 27, verseStart: 13, verseEnd: 14,
    text: '"I am still confident of this: I will see the goodness of the LORD in the land of the living. Wait for the LORD. Be strong, and let your heart take courage. Yes, wait for the LORD."', translation: 'WEB', reference: 'Psalm 27:13-14',
  },
  {
    id: 'isa-54-10', book: 'Isaiah', chapter: 54, verseStart: 10, verseEnd: 10,
    text: '"‘For the mountains may depart, and the hills be removed, but my loving kindness will not depart from you, and my covenant of peace will not be removed,’ says the LORD who has mercy on you."', translation: 'WEB', reference: 'Isaiah 54:10',
  },
  {
    id: '1-kings-19-4', book: '1 Kings', chapter: 19, verseStart: 4, verseEnd: 4,
    text: '"But he himself went a day’s journey into the wilderness, and came and sat down under a juniper tree. Then he requested for himself that he might die, and said, ‘It is enough. Now, O LORD, take away my life; for I am not better than my fathers.’"', translation: 'WEB', reference: '1 Kings 19:4',
  },
  {
    id: 'psalm-139-11-12', book: 'Psalms', chapter: 139, verseStart: 11, verseEnd: 12,
    text: '"If I say, ‘Surely the darkness will overwhelm me. The light around me will be night,’ even the darkness doesn’t hide from you, but the night shines as the day. The darkness is like light to you."', translation: 'WEB', reference: 'Psalm 139:11-12',
  },
  {
    id: 'rom-5-3-5', book: 'Romans', chapter: 5, verseStart: 3, verseEnd: 5,
    text: '"Not only this, but we also rejoice in our sufferings, knowing that suffering produces perseverance; and perseverance, proven character; and proven character, hope; and hope doesn’t disappoint us, because God’s love has been poured into our hearts through the Holy Spirit who was given to us."', translation: 'WEB', reference: 'Romans 5:3-5',
  },
  {
    id: 'heb-11-1', book: 'Hebrews', chapter: 11, verseStart: 1, verseEnd: 1,
    text: '"Now faith is assurance of things hoped for, proof of things not seen."', translation: 'WEB', reference: 'Hebrews 11:1',
  },
  {
    id: '2-cor-1-8-9', book: '2 Corinthians', chapter: 1, verseStart: 8, verseEnd: 9,
    text: '"For we don’t desire to have you uninformed, brothers, concerning our affliction which happened to us in Asia: that we were weighed down exceedingly, beyond our power, so much that we despaired even of life. Yes, we ourselves have had the sentence of death within ourselves, that we should not trust in ourselves, but in God who raises the dead"', translation: 'WEB', reference: '2 Corinthians 1:8-9',
  },
  {
    id: 'psalm-139-1-3', book: 'Psalms', chapter: 139, verseStart: 1, verseEnd: 3,
    text: '"LORD, you have searched me, and you know me. You know my sitting down and my rising up. You perceive my thoughts from afar. You search out my path and my lying down, and are acquainted with all my ways."',
    translation: 'WEB', reference: 'Psalm 139:1-3',
  },
  {
    id: 'matt-6-25-27', book: 'Matthew', chapter: 6, verseStart: 25, verseEnd: 27,
    text: '"Therefore I tell you, don’t be anxious for your life: what you will eat, or what you will drink; nor yet for your body, what you will wear. Isn’t life more than food, and the body more than clothing? See the birds of the sky, that they don’t sow, neither do they reap, nor gather into barns. Your heavenly Father feeds them. Aren’t you of much more value than they? Which of you by being anxious, can add one moment to his lifespan?"',
    translation: 'WEB', reference: 'Matthew 6:25-27',
  },
  {
    id: 'phil-2-1-4', book: 'Philippians', chapter: 2, verseStart: 1, verseEnd: 4,
    text: '"If therefore there is any exhortation in Christ, if any consolation of love, if any fellowship of the Spirit, if any tender mercies and compassion, make my joy full by being like-minded, having the same love, being of one accord, of one mind; doing nothing through rivalry or through conceit, but in humility, each counting others better than himself; each of you not just looking to his own things, but each of you also to the things of others."',
    translation: 'WEB', reference: 'Philippians 2:1-4',
  },
  {
    id: 'john-10-11-15', book: 'John', chapter: 10, verseStart: 11, verseEnd: 15,
    text: '"I am the good shepherd. The good shepherd lays down his life for the sheep. He who is a hired hand, and not a shepherd, who doesn’t own the sheep, sees the wolf coming, leaves the sheep, and flees. The wolf snatches the sheep and scatters them. The hired hand flees because he is a hired hand and doesn’t care for the sheep. I am the good shepherd. I know my own, and I’m known by my own; even as the Father knows me, and I know the Father. I lay down my life for the sheep."',
    translation: 'WEB', reference: 'John 10:11-15',
  },
  {
    id: 'eph-6-10-13', book: 'Ephesians', chapter: 6, verseStart: 10, verseEnd: 13,
    text: '"Finally, be strong in the Lord and in the strength of his might. Put on the whole armor of God, that you may be able to stand against the wiles of the devil. For our wrestling is not against flesh and blood, but against the principalities, against the powers, against the world’s rulers of the darkness of this age, and against the spiritual forces of wickedness in the heavenly places. Therefore put on the whole armor of God, that you may be able to withstand in the evil day, and having done all, to stand."',
    translation: 'WEB', reference: 'Ephesians 6:10-13',
  },
  {
    id: 'micah-7-7-8', book: 'Micah', chapter: 7, verseStart: 7, verseEnd: 8,
    text: '"But as for me, I will look to the LORD. I will wait for the God of my salvation. My God will hear me. Don’t rejoice against me, my enemy. When I fall, I will arise. When I sit in darkness, the LORD will be a light to me."',
    translation: 'WEB', reference: 'Micah 7:7-8',
  },
  {
    id: 'psalm-27-1-3', book: 'Psalms', chapter: 27, verseStart: 1, verseEnd: 3,
    text: '"The LORD is my light and my salvation. Whom shall I fear? The LORD is the strength of my life. Of whom shall I be afraid? When evildoers came at me to eat up my flesh, even my adversaries and my foes, they stumbled and fell. Though an army should encamp against me, my heart shall not fear. Though war should rise against me, even then I will be confident."',
    translation: 'WEB', reference: 'Psalm 27:1-3',
  },
  {
    id: 'psalm-19-1-4', book: 'Psalms', chapter: 19, verseStart: 1, verseEnd: 4,
    text: '"The heavens declare the glory of God. The expanse shows his handiwork. Day after day they pour out speech, and night after night they display knowledge. There is no speech nor language where their voice is not heard. Their voice has gone out through all the earth, their words to the end of the world. In them he has set a tent for the sun"',
    translation: 'WEB', reference: 'Psalm 19:1-4',
  },
  {
    id: 'col-1-15-17', book: 'Colossians', chapter: 1, verseStart: 15, verseEnd: 17,
    text: '"He is the image of the invisible God, the firstborn of all creation. For by him all things were created in the heavens and on the earth, visible things and invisible things, whether thrones or dominions or principalities or powers. All things have been created through him and for him. He is before all things, and in him all things are held together."',
    translation: 'WEB', reference: 'Colossians 1:15-17',
  },
  {
    id: 'deut-33-27', book: 'Deuteronomy', chapter: 33, verseStart: 27, verseEnd: 27,
    text: '"The eternal God is your dwelling place. Underneath are the everlasting arms. He thrust out the enemy from before you, and said, ‘Destroy!’"',
    translation: 'WEB', reference: 'Deuteronomy 33:27',
  },
  {
    id: '2-cor-5-17-19', book: '2 Corinthians', chapter: 5, verseStart: 17, verseEnd: 19,
    text: '"Therefore if anyone is in Christ, he is a new creation. The old things have passed away. Behold, all things have become new. But all things are of God, who reconciled us to himself through Jesus Christ, and gave to us the ministry of reconciliation; namely, that God was in Christ reconciling the world to himself, not reckoning to them their trespasses, and having committed to us the word of reconciliation."',
    translation: 'WEB', reference: '2 Corinthians 5:17-19',
  },
  {
    id: 'prov-4-23', book: 'Proverbs', chapter: 4, verseStart: 23, verseEnd: 23,
    text: '"Keep your heart with all diligence, for out of it is the wellspring of life."',
    translation: 'WEB', reference: 'Proverbs 4:23',
  },
  {
    id: 'matt-7-7-8', book: 'Matthew', chapter: 7, verseStart: 7, verseEnd: 8,
    text: '"Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you. For everyone who asks receives. He who seeks finds. To him who knocks it will be opened."',
    translation: 'WEB', reference: 'Matthew 7:7-8',
  },
  {
    id: 'psalm-42-1-3', book: 'Psalms', chapter: 42, verseStart: 1, verseEnd: 3,
    text: '"As the deer pants for the water brooks, so my soul pants after you, God. My soul thirsts for God, for the living God. When shall I come and appear before God? My tears have been my food day and night, while they continually ask me, ‘Where is your God?’"',
    translation: 'WEB', reference: 'Psalm 42:1-3',
  },
  {
    id: 'psalm-84-1-4', book: 'Psalms', chapter: 84, verseStart: 1, verseEnd: 4,
    text: '"How lovely are your dwellings, LORD of Armies! My soul longs, and even faints for the courts of the LORD. My heart and my flesh cry out for the living God. Yes, the sparrow has found a home, and the swallow a nest for herself, where she may have her young, near your altars, LORD of Armies, my King, and my God. Blessed are those who dwell in your house. They are always praising you. Selah."',
    translation: 'WEB', reference: 'Psalm 84:1-4',
  },
  {
    id: 'eph-4-1-3', book: 'Ephesians', chapter: 4, verseStart: 1, verseEnd: 3,
    text: '"I therefore, the prisoner in the Lord, beg you to walk worthily of the calling with which you were called, with all lowliness and humility, with patience, bearing with one another in love, being eager to keep the unity of the Spirit in the bond of peace."',
    translation: 'WEB', reference: 'Ephesians 4:1-3',
  },
  {
    id: 'psalm-37-3-5', book: 'Psalms', chapter: 37, verseStart: 3, verseEnd: 5,
    text: '"Trust in the LORD, and do good. Dwell in the land, and enjoy safe pasture. Also delight yourself in the LORD, and he will give you the desires of your heart. Commit your way to the LORD. Trust also in him, and he will do this"',
    translation: 'WEB', reference: 'Psalm 37:3-5',
  },
  {
    id: 'john-15-9-12', book: 'John', chapter: 15, verseStart: 9, verseEnd: 12,
    text: '"Even as the Father has loved me, I also have loved you. Remain in my love. If you keep my commandments, you will remain in my love, even as I have kept my Father’s commandments and remain in his love. I have spoken these things to you, that my joy may remain in you, and that your joy may be made full. This is my commandment, that you love one another, even as I have loved you."',
    translation: 'WEB', reference: 'John 15:9-12',
  },
  {
    id: 'rom-12-9-13', book: 'Romans', chapter: 12, verseStart: 9, verseEnd: 13,
    text: '"Let love be without hypocrisy. Abhor that which is evil. Cling to that which is good. In love of the brothers be tenderly affectionate to one another; in honor prefer one another, not lagging in diligence, fervent in spirit, serving the Lord, rejoicing in hope, enduring in troubles, continuing steadfastly in prayer, contributing to the needs of the saints, and given to hospitality."',
    translation: 'WEB', reference: 'Romans 12:9-13',
  },
  {
    id: 'matt-18-20', book: 'Matthew', chapter: 18, verseStart: 20, verseEnd: 20,
    text: '"For where two or three are gathered together in my name, there I am in the middle of them."',
    translation: 'WEB', reference: 'Matthew 18:20',
  },
  {
    id: 'phil-3-12-14', book: 'Philippians', chapter: 3, verseStart: 12, verseEnd: 14,
    text: '"Not that I have already obtained, or am already made perfect; but I press on, that I may take hold of that for which also I was taken hold of by Christ Jesus. Brothers, I don’t regard myself as yet having taken hold, but one thing I do: forgetting the things which are behind and stretching forward to the things which are before, I press on toward the goal for the prize of the high calling of God in Christ Jesus."',
    translation: 'WEB', reference: 'Philippians 3:12-14',
  },
  {
    id: 'mark-10-43-45', book: 'Mark', chapter: 10, verseStart: 43, verseEnd: 45,
    text: '"But it shall not be so among you, but whoever wants to become great among you shall be your servant. Whoever of you wants to become first among you shall be bondservant of all. For the Son of Man also came not to be served but to serve, and to give his life as a ransom for many."',
    translation: 'WEB', reference: 'Mark 10:43-45',
  },
  {
    id: 'isaiah-12-2-3', book: 'Isaiah', chapter: 12, verseStart: 2, verseEnd: 3,
    text: '"‘Behold, God is my salvation. I will trust, and will not be afraid; for the LORD, the LORD, is my strength and song; and he has become my salvation.’ Therefore with joy you will draw water out of the wells of salvation."',
    translation: 'WEB', reference: 'Isaiah 12:2-3',
  },
  {
    id: '1-pet-1-3-5', book: '1 Peter', chapter: 1, verseStart: 3, verseEnd: 5,
    text: '"Blessed be the God and Father of our Lord Jesus Christ, who according to his great mercy caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead, to an incorruptible and undefiled inheritance that doesn’t fade away, reserved in Heaven for you, who by the power of God are guarded through faith for a salvation ready to be revealed in the last time."',
    translation: 'WEB', reference: '1 Peter 1:3-5',
  },
  {
    id: 'psalm-147-3-5', book: 'Psalms', chapter: 147, verseStart: 3, verseEnd: 5,
    text: '"He heals the broken in heart, and binds up their wounds. He counts the number of the stars. He calls them all by their names. Great is our Lord, and mighty in power. His understanding is infinite."',
    translation: 'WEB', reference: 'Psalm 147:3-5',
  },
  {
    id: 'rom-8-31-34', book: 'Romans', chapter: 8, verseStart: 31, verseEnd: 34,
    text: '"What then shall we say about these things? If God is for us, who can be against us? He who didn’t spare his own Son, but delivered him up for us all, how would he not also with him freely give us all things? Who could bring a charge against God’s chosen ones? It is God who justifies. Who is he who condemns? It is Christ who died, yes rather, who was raised from the dead, who is at the right hand of God, who also makes intercession for us."',
    translation: 'WEB', reference: 'Romans 8:31-34',
  },
  {
    id: 'matt-28-18-20', book: 'Matthew', chapter: 28, verseStart: 18, verseEnd: 20,
    text: '"Jesus came to them and spoke to them, saying, ‘All authority has been given to me in heaven and on earth. Go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all things that I commanded you. Behold, I am with you always, even to the end of the age.’ Amen."',
    translation: 'WEB', reference: 'Matthew 28:18-20',
  },
  {
    id: 'psalm-126-5-6', book: 'Psalms', chapter: 126, verseStart: 5, verseEnd: 6,
    text: '"Those who sow in tears will reap in joy. He who goes out weeping, carrying seed for sowing, will certainly come again with joy, carrying his sheaves."',
    translation: 'WEB', reference: 'Psalm 126:5-6',
  },
  {
    id: 'john-4-13-14', book: 'John', chapter: 4, verseStart: 13, verseEnd: 14,
    text: '"Jesus answered her, ‘Everyone who drinks of this water will thirst again, but whoever drinks of the water that I will give him will never thirst again; but the water that I will give him will become in him a well of water springing up to eternal life.’"',
    translation: 'WEB', reference: 'John 4:13-14',
  },
  {
    id: 'rev-22-1-3', book: 'Revelation', chapter: 22, verseStart: 1, verseEnd: 3,
    text: '"He showed me a river of water of life, clear as crystal, proceeding out of the throne of God and of the Lamb, in the middle of its street. On this side of the river and on that was the tree of life, bearing twelve kinds of fruits, yielding its fruit every month. The leaves of the tree were for the healing of the nations. There will be no curse any more. The throne of God and of the Lamb will be in it, and his servants will serve him."',
    translation: 'WEB', reference: 'Revelation 22:1-3',
  },
  {
    id: 'psalm-25-4-7', book: 'Psalms', chapter: 25, verseStart: 4, verseEnd: 7,
    text: '"Show me your ways, LORD. Teach me your paths. Guide me in your truth, and teach me, for you are the God of my salvation. I wait for you all day long. LORD, remember your tender mercies and your loving kindness, for they are from old times. Don’t remember the sins of my youth, nor my transgressions. Remember me according to your loving kindness, for your goodness’ sake, LORD."',
    translation: 'WEB', reference: 'Psalm 25:4-7',
  },
  {
    id: 'isaiah-40-28-29', book: 'Isaiah', chapter: 40, verseStart: 28, verseEnd: 29,
    text: '"Haven’t you known? Haven’t you heard? The everlasting God, the LORD, the Creator of the ends of the earth, doesn’t faint. He isn’t weary. His understanding is unsearchable. He gives power to the weak. He increases the strength of him who has no might."',
    translation: 'WEB', reference: 'Isaiah 40:28-29',
  },
  {
    id: 'hebrews-10-22-24', book: 'Hebrews', chapter: 10, verseStart: 22, verseEnd: 24,
    text: '"Let’s draw near with a true heart in fullness of faith, having our hearts sprinkled from an evil conscience and having our body washed with pure water, let’s hold fast the confession of our hope without wavering; for he who promised is faithful. Let’s consider how to provoke one another to love and good works"',
    translation: 'WEB', reference: 'Hebrews 10:22-24',
  },
  {
    id: '1-peter-2-9-10', book: '1 Peter', chapter: 2, verseStart: 9, verseEnd: 10,
    text: '"But you are a chosen race, a royal priesthood, a holy nation, a people for God’s own possession, that you may proclaim the excellence of him who called you out of darkness into his marvelous light. In the past, you were not a people, but now are God’s people, who had not obtained mercy, but now have obtained mercy."',
    translation: 'WEB', reference: '1 Peter 2:9-10',
  },
  {
    id: 'psalm-116-1-7', book: 'Psalms', chapter: 116, verseStart: 1, verseEnd: 7,
    text: '"I love the LORD, because he listens to my voice, and my cries for mercy. Because he has turned his ear to me, therefore I will call on him as long as I live. The cords of death surrounded me, the pains of Sheol got a hold of me. I found trouble and sorrow. Then I called on the LORD’s name: ‘LORD, I beg you, deliver my soul.’ The LORD is gracious and righteous. Yes, our God is merciful. The LORD preserves the simple. I was brought low, and he saved me. Return to your rest, my soul, for the LORD has dealt bountifully with you."',
    translation: 'WEB', reference: 'Psalm 116:1-7',
  },
  {
    id: 'isaiah-49-14-16', book: 'Isaiah', chapter: 49, verseStart: 14, verseEnd: 16,
    text: '"But Zion said, ‘The LORD has forsaken me, and the Lord has forgotten me.’ Can a woman forget her nursing child, that she should not have compassion on the son of her womb? Yes, these may forget, yet I will not forget you! Behold, I have engraved you on the palms of my hands. Your walls are continually before me."',
    translation: 'WEB', reference: 'Isaiah 49:14-16',
  },
  {
    id: 'luke-1-46-49', book: 'Luke', chapter: 1, verseStart: 46, verseEnd: 49,
    text: '"Mary said, ‘My soul magnifies the Lord. My spirit has rejoiced in God my Savior, for he has looked at the humble state of his servant. For behold, from now on, all generations will call me blessed. For he who is mighty has done great things for me. Holy is his name.’"',
    translation: 'WEB', reference: 'Luke 1:46-49',
  },
  {
    id: 'rom-14-7-9', book: 'Romans', chapter: 14, verseStart: 7, verseEnd: 9,
    text: '"For none of us lives to himself, and none dies to himself. For if we live, we live to the Lord. Or if we die, we die to the Lord. If therefore we live or die, we are the Lord’s. For to this end Christ died, rose, and lived again, that he might be Lord of both the dead and the living."',
    translation: 'WEB', reference: 'Romans 14:7-9',
  },
  {
    id: 'psalm-138-1-3', book: 'Psalms', chapter: 138, verseStart: 1, verseEnd: 3,
    text: '"I will give you thanks with my whole heart. Before the gods, I will sing praises to you. I will bow down toward your holy temple, and give thanks to your Name for your loving kindness and for your truth; for you have exalted your Name and your Word above all. In the day that I called, you answered me. You encouraged me with strength in my soul."',
    translation: 'WEB', reference: 'Psalm 138:1-3',
  },
  {
    id: 'isaiah-32-17-18', book: 'Isaiah', chapter: 32, verseStart: 17, verseEnd: 18,
    text: '"The work of righteousness will be peace, and the effect of righteousness, quietness and confidence forever. My people will live in a peaceful habitation, in safe dwellings, and in quiet resting places"',
    translation: 'WEB', reference: 'Isaiah 32:17-18',
  },
  {
    id: 'john-17-20-23', book: 'John', chapter: 17, verseStart: 20, verseEnd: 23,
    text: '"Not for these only do I pray, but for those also who will believe in me through their word, that they may all be one; even as you, Father, are in me, and I in you, that they also may be one in us; that the world may believe that you sent me. The glory which you have given me, I have given to them, that they may be one, even as we are one, I in them, and you in me, that they may be perfected into one, that the world may know that you sent me and loved them, even as you loved me."',
    translation: 'WEB', reference: 'John 17:20-23',
  },
  {
    id: 'psalm-145-17-19', book: 'Psalms', chapter: 145, verseStart: 17, verseEnd: 19,
    text: '"The LORD is righteous in all his ways, and gracious in all his works. The LORD is near to all those who call on him, to all who call on him in truth. He will fulfill the desire of those who fear him. He also will hear their cry, and will save them."',
    translation: 'WEB', reference: 'Psalm 145:17-19',
  },
  {
    id: 'psalm-13-5-6', book: 'Psalms', chapter: 13, verseStart: 5, verseEnd: 6,
    text: '"But I trust in your loving kindness. My heart rejoices in your salvation. I will sing to the LORD, because he has been good to me."',
    translation: 'WEB', reference: 'Psalm 13:5-6',
  },
  {
    id: 'psalm-30-11-12', book: 'Psalms', chapter: 30, verseStart: 11, verseEnd: 12,
    text: '"You have turned my mourning into dancing for me. You have removed my sackcloth, and clothed me with gladness, to the end that my heart may sing praise to you, and not be silent. LORD my God, I will give thanks to you forever!"',
    translation: 'WEB', reference: 'Psalm 30:11-12',
  },
  {
    id: 'hab-3-17-19', book: 'Habakkuk', chapter: 3, verseStart: 17, verseEnd: 19,
    text: '"For even though the fig tree doesn’t flourish, nor fruit be in the vines, the labor of the olive fails, the fields yield no food, the flocks are cut off from the fold, and there is no herd in the stalls, yet I will rejoice in the LORD. I will be joyful in the God of my salvation! GOD, the Lord, is my strength. He makes my feet like deer’s feet, and enables me to go in high places."',
    translation: 'WEB', reference: 'Habakkuk 3:17-19',
  },
  {
    id: 'psalm-67-1-2', book: 'Psalms', chapter: 67, verseStart: 1, verseEnd: 2,
    text: '"May God be merciful to us, bless us, and cause his face to shine on us. Selah. That your way may be known on earth, and your salvation among all nations"',
    translation: 'WEB', reference: 'Psalm 67:1-2',
  },
  {
    id: '1-thess-3-12-13', book: '1 Thessalonians', chapter: 3, verseStart: 12, verseEnd: 13,
    text: '"May the Lord make you to increase and abound in love toward one another and toward all men, even as we also do toward you, to the end he may establish your hearts blameless in holiness before our God and Father at the coming of our Lord Jesus with all his saints."',
    translation: 'WEB', reference: '1 Thessalonians 3:12-13',
  },
  {
    id: 'nahum-1-7', book: 'Nahum', chapter: 1, verseStart: 7, verseEnd: 7,
    text: '"The LORD is good, a stronghold in the day of trouble; and he knows those who take refuge in him."',
    translation: 'WEB', reference: 'Nahum 1:7',
  },
  {
    id: 'eph-1-3-6', book: 'Ephesians', chapter: 1, verseStart: 3, verseEnd: 6,
    text: '"Blessed be the God and Father of our Lord Jesus Christ, who has blessed us with every spiritual blessing in the heavenly places in Christ, even as he chose us in him before the foundation of the world, that we would be holy and without defect before him in love, having predestined us for adoption as children through Jesus Christ to himself, according to the good pleasure of his desire, to the praise of the glory of his grace, by which he freely gave us favor in the Beloved."',
    translation: 'WEB', reference: 'Ephesians 1:3-6',
  },
  {
    id: 'psalm-100-1-5', book: 'Psalms', chapter: 100, verseStart: 1, verseEnd: 5,
    text: '"Shout for joy to the LORD, all you lands! Serve the LORD with gladness. Come before his presence with singing. Know that the LORD, he is God. It is he who has made us, and we are his. We are his people, and the sheep of his pasture. Enter into his gates with thanksgiving, and into his courts with praise. Give thanks to him, and bless his name. For the LORD is good. His loving kindness endures forever, his faithfulness to all generations."',
    translation: 'WEB', reference: 'Psalm 100:1-5',
  },
  {
    id: 'psalm-8-1-4', book: 'Psalms', chapter: 8, verseStart: 1, verseEnd: 4,
    text: '"LORD, our Lord, how majestic is your name in all the earth! You have set your glory above the heavens! From the lips of babes and infants you have established strength, because of your adversaries, that you might silence the enemy and the avenger. When I consider your heavens, the work of your fingers, the moon and the stars, which you have ordained, what is man, that you think of him? What is the son of man, that you care for him?"',
    translation: 'WEB', reference: 'Psalm 8:1-4',
  },
  {
    id: 'psalm-16-7-9', book: 'Psalms', chapter: 16, verseStart: 7, verseEnd: 9,
    text: '"I will bless the LORD, who has given me counsel. Yes, my heart instructs me in the night seasons. I have set the LORD always before me. Because he is at my right hand, I shall not be moved. Therefore my heart is glad, and my tongue rejoices. My body shall also dwell in safety."',
    translation: 'WEB', reference: 'Psalm 16:7-9',
  },
  {
    id: 'psalm-19-7-10', book: 'Psalms', chapter: 19, verseStart: 7, verseEnd: 10,
    text: '"The LORD’s law is perfect, restoring the soul. The LORD’s covenant is sure, making wise the simple. The LORD’s precepts are right, rejoicing the heart. The LORD’s commandment is pure, enlightening the eyes. The fear of the LORD is clean, enduring forever. The LORD’s ordinances are true, and righteous altogether. They are more to be desired than gold, yes, than much fine gold, sweeter also than honey and the extract of the honeycomb."',
    translation: 'WEB', reference: 'Psalm 19:7-10',
  },
  {
    id: 'psalm-25-4-5', book: 'Psalms', chapter: 25, verseStart: 4, verseEnd: 5,
    text: '"Show me your ways, LORD. Teach me your paths. Guide me in your truth, and teach me, for you are the God of my salvation. I wait for you all day long."',
    translation: 'WEB', reference: 'Psalm 25:4-5',
  },
  {
    id: 'psalm-31-1-3', book: 'Psalms', chapter: 31, verseStart: 1, verseEnd: 3,
    text: '"In you, LORD, I take refuge. Let me never be disappointed. Deliver me in your righteousness. Bow down your ear to me. Deliver me speedily. Be to me a strong rock, a house of defense to save me. For you are my rock and my fortress, therefore for your name’s sake lead me and guide me."',
    translation: 'WEB', reference: 'Psalm 31:1-3',
  },
  {
    id: 'psalm-33-20-22', book: 'Psalms', chapter: 33, verseStart: 20, verseEnd: 22,
    text: '"Our soul has waited for the LORD. He is our help and our shield. For our heart rejoices in him, because we have trusted in his holy name. Let your loving kindness be on us, LORD, since we have hoped in you."',
    translation: 'WEB', reference: 'Psalm 33:20-22',
  },
  {
    id: 'psalm-37-23-24', book: 'Psalms', chapter: 37, verseStart: 23, verseEnd: 24,
    text: '"A man’s steps are established by the LORD. He delights in his way. Though he stumble, he shall not fall, for the LORD holds him up with his hand."',
    translation: 'WEB', reference: 'Psalm 37:23-24',
  },
  {
    id: 'psalm-51-10-12', book: 'Psalms', chapter: 51, verseStart: 10, verseEnd: 12,
    text: '"Create in me a clean heart, O God. Renew a right spirit within me. Don’t throw me from your presence, and don’t take your Holy Spirit from me. Restore to me the joy of your salvation. Uphold me with a willing spirit."',
    translation: 'WEB', reference: 'Psalm 51:10-12',
  },
  {
    id: 'psalm-63-1-3', book: 'Psalms', chapter: 63, verseStart: 1, verseEnd: 3,
    text: '"God, you are my God. I will earnestly seek you. My soul thirsts for you. My flesh longs for you, in a dry and weary land, where there is no water. So I have seen you in the sanctuary, watching your power and your glory. Because your loving kindness is better than life, my lips shall praise you."',
    translation: 'WEB', reference: 'Psalm 63:1-3',
  },
  {
    id: 'psalm-66-16-20', book: 'Psalms', chapter: 66, verseStart: 16, verseEnd: 20,
    text: '"Come and hear, all you who fear God. I will declare what he has done for my soul. I cried to him with my mouth. He was extolled with my tongue. If I cherished sin in my heart, the Lord wouldn’t have listened. But most certainly, God has listened. He has heard the voice of my prayer. Blessed be God, who has not turned away my prayer, nor his loving kindness from me."',
    translation: 'WEB', reference: 'Psalm 66:16-20',
  },
  {
    id: 'psalm-86-11-13', book: 'Psalms', chapter: 86, verseStart: 11, verseEnd: 13,
    text: '"Teach me your way, LORD. I will walk in your truth. Make my heart undivided to fear your name. I will praise you, Lord my God, with my whole heart. I will glorify your name forever more. For your loving kindness is great toward me. You have delivered my soul from the lowest Sheol."',
    translation: 'WEB', reference: 'Psalm 86:11-13',
  },
  {
    id: 'psalm-90-1-2', book: 'Psalms', chapter: 90, verseStart: 1, verseEnd: 2,
    text: '"Lord, you have been our dwelling place for all generations. Before the mountains were born, before you had formed the earth and the world, even from everlasting to everlasting, you are God."',
    translation: 'WEB', reference: 'Psalm 90:1-2',
  },
  {
    id: 'psalm-92-1-4', book: 'Psalms', chapter: 92, verseStart: 1, verseEnd: 4,
    text: '"It is a good thing to give thanks to the LORD, to sing praises to your name, Most High, to proclaim your loving kindness in the morning, and your faithfulness every night, with the ten-stringed lute, with the harp, and with the melody of the lyre. For you, LORD, have made me glad through your work. I will triumph in the works of your hands."',
    translation: 'WEB', reference: 'Psalm 92:1-4',
  },
  {
    id: 'psalm-103-8-12', book: 'Psalms', chapter: 103, verseStart: 8, verseEnd: 12,
    text: '"The LORD is merciful and gracious, slow to anger, and abundant in loving kindness. He will not always accuse; neither will he stay angry forever. He has not dealt with us according to our sins, nor repaid us for our iniquities. For as the heavens are high above the earth, so great is his loving kindness toward those who fear him. As far as the east is from the west, so far has he removed our transgressions from us."',
    translation: 'WEB', reference: 'Psalm 103:8-12',
  },
  {
    id: 'psalm-111-1-4', book: 'Psalms', chapter: 111, verseStart: 1, verseEnd: 4,
    text: '"Praise the LORD! I will give thanks to the LORD with my whole heart, in the council of the upright, and in the congregation. The LORD’s works are great, pondered by all those who delight in them. His work is honor and majesty. His righteousness endures forever. He has caused his wonderful works to be remembered. The LORD is gracious and merciful."',
    translation: 'WEB', reference: 'Psalm 111:1-4',
  },
  {
    id: 'psalm-119-11-14', book: 'Psalms', chapter: 119, verseStart: 11, verseEnd: 14,
    text: '"I have hidden your word in my heart, that I might not sin against you. Blessed are you, LORD. Teach me your statutes. With my lips, I have declared all the ordinances of your mouth. I have rejoiced in the way of your testimonies, as much as in all riches."',
    translation: 'WEB', reference: 'Psalm 119:11-14',
  },
  {
    id: 'psalm-130-5-6', book: 'Psalms', chapter: 130, verseStart: 5, verseEnd: 6,
    text: '"I wait for the LORD. My soul waits. I hope in his word. My soul longs for the Lord more than watchmen long for the morning, more than watchmen for the morning."',
    translation: 'WEB', reference: 'Psalm 130:5-6',
  },
  {
    id: 'psalm-143-8-10', book: 'Psalms', chapter: 143, verseStart: 8, verseEnd: 10,
    text: '"Cause me to hear your loving kindness in the morning, for I trust in you. Cause me to know the way in which I should walk, for I lift up my soul to you. Deliver me, LORD, from my enemies. I flee to you to hide me. Teach me to do your will, for you are my God. Your Spirit is good. Lead me in the land of uprightness."',
    translation: 'WEB', reference: 'Psalm 143:8-10',
  },
  {
    id: 'psalm-146-5-8', book: 'Psalms', chapter: 146, verseStart: 5, verseEnd: 8,
    text: '"Happy is he who has the God of Jacob for his help, whose hope is in the LORD, his God, who made heaven and earth, the sea, and all that is in them; who keeps truth forever; who executes justice for the oppressed; who gives food to the hungry. The LORD frees the prisoners. The LORD opens the eyes of the blind. The LORD raises up those who are bowed down. The LORD loves the righteous."',
    translation: 'WEB', reference: 'Psalm 146:5-8',
  },
  {
    id: 'prov-16-3', book: 'Proverbs', chapter: 16, verseStart: 3, verseEnd: 3,
    text: '"Commit your deeds to the LORD, and your plans shall succeed."',
    translation: 'WEB', reference: 'Proverbs 16:3',
  },
  {
    id: 'prov-18-10', book: 'Proverbs', chapter: 18, verseStart: 10, verseEnd: 10,
    text: '"The LORD’s name is a strong tower: the righteous run to him, and are safe."',
    translation: 'WEB', reference: 'Proverbs 18:10',
  },
  {
    id: 'prov-27-17', book: 'Proverbs', chapter: 27, verseStart: 17, verseEnd: 17,
    text: '"Iron sharpens iron; so a man sharpens his friend’s countenance."',
    translation: 'WEB', reference: 'Proverbs 27:17',
  },
  {
    id: 'eccl-3-1-4', book: 'Ecclesiastes', chapter: 3, verseStart: 1, verseEnd: 4,
    text: '"For everything there is a season, and a time for every purpose under heaven: a time to be born, and a time to die; a time to plant, and a time to pluck up that which is planted; a time to kill, and a time to heal; a time to break down, and a time to build up; a time to weep, and a time to laugh; a time to mourn, and a time to dance"',
    translation: 'WEB', reference: 'Ecclesiastes 3:1-4',
  },
  {
    id: 'isaiah-25-1-4', book: 'Isaiah', chapter: 25, verseStart: 1, verseEnd: 4,
    text: '"The LORD, you are my God. I will exalt you! I will praise your name, for you have done wonderful things, things planned long ago, in complete faithfulness and truth. For you have made a city into a heap, a fortified city into a ruin, a palace of strangers to be no city. It will never be built. Therefore a strong people will glorify you. A city of awesome nations will fear you. For you have been a stronghold to the poor, a stronghold to the needy in his distress, a refuge from the storm, a shade from the heat, when the blast of the dreaded ones is like a storm against the wall."',
    translation: 'WEB', reference: 'Isaiah 25:1-4',
  },
  {
    id: 'isaiah-40-10-11', book: 'Isaiah', chapter: 40, verseStart: 10, verseEnd: 11,
    text: '"Behold, the Lord GOD will come as a mighty one, and his arm will rule for him. Behold, his reward is with him, and his recompense before him. He will feed his flock like a shepherd. He will gather the lambs in his arm, and carry them in his bosom. He will gently lead those who have their young."',
    translation: 'WEB', reference: 'Isaiah 40:10-11',
  },
  {
    id: 'isaiah-44-2-4', book: 'Isaiah', chapter: 44, verseStart: 2, verseEnd: 4,
    text: '"This is what the LORD who made you, and formed you from the womb, who will help you says: ‘Don’t be afraid, Jacob my servant; and you, Jeshurun, whom I have chosen. For I will pour water on him who is thirsty, and streams on the dry ground. I will pour my Spirit on your descendants, and my blessing on your offspring; and they will spring up among the grass, as willows by the watercourses.’"',
    translation: 'WEB', reference: 'Isaiah 44:2-4',
  },
  {
    id: 'isaiah-54-17', book: 'Isaiah', chapter: 54, verseStart: 17, verseEnd: 17,
    text: '"‘No weapon that is formed against you will prevail; and you will condemn every tongue that rises against you in judgment. This is the heritage of the LORD’s servants, and their righteousness is of me,’ says the LORD."',
    translation: 'WEB', reference: 'Isaiah 54:17',
  },
  {
    id: 'isaiah-61-1-3', book: 'Isaiah', chapter: 61, verseStart: 1, verseEnd: 3,
    text: '"The Lord GOD’s Spirit is on me, because the LORD has anointed me to preach good news to the humble. He has sent me to bind up the broken hearted, to proclaim liberty to the captives and release to those who are bound, to proclaim the year of the LORD’s favor and the day of vengeance of our God, to comfort all who mourn, to provide for those who mourn in Zion, to give to them a garland for ashes, the oil of joy for mourning, the garment of praise for the spirit of heaviness, that they may be called trees of righteousness, the planting of the LORD, that he may be glorified."',
    translation: 'WEB', reference: 'Isaiah 61:1-3',
  },
  {
    id: 'jer-33-2-3', book: 'Jeremiah', chapter: 33, verseStart: 2, verseEnd: 3,
    text: '"The LORD who does it, the LORD who forms it to establish it, the LORD is his name, says: ‘Call to me, and I will answer you, and will show you great and difficult things, which you don’t know.’"',
    translation: 'WEB', reference: 'Jeremiah 33:2-3',
  },
  {
    id: 'micah-7-18-19', book: 'Micah', chapter: 7, verseStart: 18, verseEnd: 19,
    text: '"Who is a God like you, who pardons iniquity, and passes over the disobedience of the remnant of his heritage? He doesn’t retain his anger forever, because he delights in loving kindness. He will again have compassion on us. He will tread our iniquities under foot. You will cast all their sins into the depths of the sea."',
    translation: 'WEB', reference: 'Micah 7:18-19',
  },
  {
    id: 'habakkuk-3-18-19', book: 'Habakkuk', chapter: 3, verseStart: 18, verseEnd: 19,
    text: '"Yet I will rejoice in the LORD. I will be joyful in the God of my salvation! GOD, the Lord, is my strength. He makes my feet like deer’s feet, and enables me to go in high places."',
    translation: 'WEB', reference: 'Habakkuk 3:18-19',
  },
  {
    id: 'zeph-3-14-17', book: 'Zephaniah', chapter: 3, verseStart: 14, verseEnd: 17,
    text: '"Sing, daughter of Zion! Shout, Israel! Be glad and rejoice with all your heart, daughter of Jerusalem. The LORD has taken away your judgments. He has thrown out your enemy. The King of Israel, the LORD, is among you. You will not be afraid of evil any more. In that day, it will be said to Jerusalem, ‘Don’t be afraid, Zion. Don’t let your hands be weak.’ The LORD, your God, is among you, a mighty one who will save. He will rejoice over you with joy. He will calm you in his love. He will rejoice over you with singing."',
    translation: 'WEB', reference: 'Zephaniah 3:14-17',
  },
  {
    id: 'matt-18-19-20', book: 'Matthew', chapter: 18, verseStart: 19, verseEnd: 20,
    text: '"Again, assuredly I tell you, that if two of you will agree on earth concerning anything that they will ask, it will be done for them by my Father who is in heaven. For where two or three are gathered together in my name, there I am in the middle of them."',
    translation: 'WEB', reference: 'Matthew 18:19-20',
  },
  {
    id: 'mark-10-45', book: 'Mark', chapter: 10, verseStart: 45, verseEnd: 45,
    text: '"For the Son of Man also came not to be served but to serve, and to give his life as a ransom for many."',
    translation: 'WEB', reference: 'Mark 10:45',
  },
  {
    id: 'mark-12-29-31', book: 'Mark', chapter: 12, verseStart: 29, verseEnd: 31,
    text: '"Jesus answered, ‘The greatest is: ‘Hear, Israel, the Lord our God, the Lord is one. You shall love the Lord your God with all your heart, with all your soul, with all your mind, and with all your strength.’ This is the first commandment. The second is like this: ‘You shall love your neighbor as yourself.’ There is no other commandment greater than these.’"',
    translation: 'WEB', reference: 'Mark 12:29-31',
  },
  {
    id: 'luke-10-41-42', book: 'Luke', chapter: 10, verseStart: 41, verseEnd: 42,
    text: '"Jesus answered her, ‘Martha, Martha, you are anxious and troubled about many things, but one thing is needed. Mary has chosen the good part, which will not be taken away from her.’"',
    translation: 'WEB', reference: 'Luke 10:41-42',
  },
  {
    id: 'luke-12-32', book: 'Luke', chapter: 12, verseStart: 32, verseEnd: 32,
    text: '"Don’t be afraid, little flock, for it is your Father’s good pleasure to give you the Kingdom."',
    translation: 'WEB', reference: 'Luke 12:32',
  },
  {
    id: 'luke-18-1-8', book: 'Luke', chapter: 18, verseStart: 1, verseEnd: 8,
    text: '"He also spoke a parable to them that they must always pray and not give up, saying, ‘There was a judge in a certain city who didn’t fear God and didn’t respect man. A widow was in that city, and she often came to him, saying, ‘Defend me from my adversary!’ He wouldn’t for a while; but afterward he said to himself, ‘Though I neither fear God nor respect man, yet because this widow bothers me, I will defend her, or else she will wear me out by her continual coming.’’ The Lord said, ‘Listen to what the unrighteous judge says. Won’t God avenge his chosen ones who are crying out to him day and night, and yet he exercises patience with them? I tell you that he will avenge them quickly. Nevertheless, when the Son of Man comes, will he find faith on the earth?’"',
    translation: 'WEB', reference: 'Luke 18:1-8',
  },
  {
    id: 'john-1-4-5', book: 'John', chapter: 1, verseStart: 4, verseEnd: 5,
    text: '"In him was life, and the life was the light of men. The light shines in the darkness, and the darkness hasn’t overcome it."',
    translation: 'WEB', reference: 'John 1:4-5',
  },
  {
    id: 'rom-5-1-5', book: 'Romans', chapter: 5, verseStart: 1, verseEnd: 5,
    text: '"Being therefore justified by faith, we have peace with God through our Lord Jesus Christ; through whom we also have our access by faith into this grace in which we stand. We rejoice in hope of the glory of God. Not only this, but we also rejoice in our sufferings, knowing that suffering produces perseverance; and perseverance, proven character; and proven character, hope; and hope doesn’t disappoint us, because God’s love has been poured into our hearts through the Holy Spirit who was given to us."',
    translation: 'WEB', reference: 'Romans 5:1-5',
  },
  {
    id: '1-cor-15-58', book: '1 Corinthians', chapter: 15, verseStart: 58, verseEnd: 58,
    text: '"Therefore, my beloved brothers, be steadfast, immovable, always abounding in the Lord’s work, because you know that your labor is not in vain in the Lord."',
    translation: 'WEB', reference: '1 Corinthians 15:58',
  },
  {
    id: '2-cor-5-18-20', book: '2 Corinthians', chapter: 5, verseStart: 18, verseEnd: 20,
    text: '"But all things are of God, who reconciled us to himself through Jesus Christ, and gave to us the ministry of reconciliation; namely, that God was in Christ reconciling the world to himself, not reckoning to them their trespasses, and having committed to us the word of reconciliation. We are therefore ambassadors on behalf of Christ, as though God were entreating by us: we beg you on behalf of Christ, be reconciled to God."',
    translation: 'WEB', reference: '2 Corinthians 5:18-20',
  },
  {
    id: 'eph-3-16-19', book: 'Ephesians', chapter: 3, verseStart: 16, verseEnd: 19,
    text: '"That he would grant you, according to the riches of his glory, that you may be strengthened with power through his Spirit in the inner person, that Christ may dwell in your hearts through faith, to the end that you, being rooted and grounded in love, may be strengthened to comprehend with all the saints what is the width and length and height and depth, and to know Christ’s love which surpasses knowledge, that you may be filled with all the fullness of God."',
    translation: 'WEB', reference: 'Ephesians 3:16-19',
  },
  {
    id: 'col-3-15-17', book: 'Colossians', chapter: 3, verseStart: 15, verseEnd: 17,
    text: '"And let the peace of God rule in your hearts, to which also you were called in one body, and be thankful. Let the word of Christ dwell in you richly; in all wisdom teaching and admonishing one another with psalms, hymns, and spiritual songs, singing with grace in your heart to the Lord. Whatever you do, in word or in deed, do all in the name of the Lord Jesus, giving thanks to God the Father through him."',
    translation: 'WEB', reference: 'Colossians 3:15-17',
  },
  {
    id: '1-thess-5-23-24', book: '1 Thessalonians', chapter: 5, verseStart: 23, verseEnd: 24,
    text: '"May the God of peace himself sanctify you completely. May your whole spirit, soul, and body be preserved blameless at the coming of our Lord Jesus Christ. He who calls you is faithful, who will also do it."',
    translation: 'WEB', reference: '1 Thessalonians 5:23-24',
  },
  {
    id: '2-thess-3-16', book: '2 Thessalonians', chapter: 3, verseStart: 16, verseEnd: 16,
    text: '"Now may the Lord of peace himself give you peace at all times in all ways. The Lord be with you all."',
    translation: 'WEB', reference: '2 Thessalonians 3:16',
  },
  {
    id: '1-tim-6-11-12', book: '1 Timothy', chapter: 6, verseStart: 11, verseEnd: 12,
    text: '"But you, man of God, flee these things, and follow after righteousness, godliness, faith, love, perseverance, and gentleness. Fight the good fight of faith. Take hold of the eternal life to which you were called, and you confessed the good confession in the sight of many witnesses."',
    translation: 'WEB', reference: '1 Timothy 6:11-12',
  },
  {
    id: '2-tim-4-7-8', book: '2 Timothy', chapter: 4, verseStart: 7, verseEnd: 8,
    text: '"I have fought the good fight. I have finished the course. I have kept the faith. From now on, the crown of righteousness is stored up for me, which the Lord, the righteous judge, will give to me on that day; and not to me only, but also to all those who have loved his appearing."',
    translation: 'WEB', reference: '2 Timothy 4:7-8',
  },
  {
    id: 'heb-4-14-16', book: 'Hebrews', chapter: 4, verseStart: 14, verseEnd: 16,
    text: '"Having then a great high priest who has passed through the heavens, Jesus, the Son of God, let’s hold tightly to our confession. For we don’t have a high priest who can’t be touched with the feeling of our infirmities, but one who has been in all points tempted like we are, yet without sin. Let’s therefore draw near with boldness to the throne of grace, that we may receive mercy and may find grace for help in time of need."',
    translation: 'WEB', reference: 'Hebrews 4:14-16',
  },
  {
    id: '1-john-3-18-20', book: '1 John', chapter: 3, verseStart: 18, verseEnd: 20,
    text: '"My little children, let’s not love in word only, or with the tongue only, but in deed and truth. And by this we know that we are of the truth and persuade our hearts before him, because if our heart condemns us, God is greater than our heart, and knows all things."',
    translation: 'WEB', reference: '1 John 3:18-20',
  },
];

export const SEED_SERMONS: Sermon[] = [
  {
    id: 'sermon-john-14-27',
    title: 'The Peace That Stays',
    passage: SEED_PASSAGES[0],
    reflection: "There's a particular kind of peace that the world offers - it's conditional, fleeting, tied to circumstances. Jesus speaks of something altogether different here. A peace that doesn't depend on things going well. A peace that remains even when the ground shifts beneath us.\n\nThis isn't a command to stop feeling troubled. It's an invitation to remember that peace is already present, already given, already yours. You don't have to earn it or achieve it. You simply receive it.",
    relevance: "In a world that moves relentlessly fast, where our attention is pulled in every direction, these words are an anchor. When anxiety rises, when the news overwhelms, when the future feels uncertain - this peace is still offered. Not as an escape from difficulty, but as a steady presence within it.",
    prayer: "Lord, help me receive the peace you offer - not the world's version, but yours. When my heart is troubled, remind me that your peace does not depend on my circumstances. Let me rest in it today. Amen.",
    createdAt: new Date().toISOString(),
  },
];

export const SEED_GUIDANCE_MAP: Record<string, Omit<GuidanceResult, 'id' | 'concern' | 'themes' | 'createdAt'>> = {
  fear: {
    passage: SEED_PASSAGES[4], // Isaiah 41:10
    pastoralFraming: "Fear is one of the most human experiences there is. It doesn't mean you lack faith - it means you're paying attention. A passage to sit with right now is one where God speaks directly to that feeling, not with disappointment, but with reassurance.",
    reflectionQuestions: [
      "What specifically feels uncertain or threatening right now?",
      "Can you recall a time when you felt afraid and found your way through? What carried you?"
    ],
    prayer: "God of comfort, I bring my fear to you - not because I should be ashamed of it, but because I trust you can hold it. Help me find steady ground today. Amen.",
  },
  grief: {
    passage: SEED_PASSAGES[8], // Psalm 34:18
    pastoralFraming: "Grief is not something to rush through or fix. It is the natural response of a heart that loved deeply. You may find light in knowing that scripture speaks of God being especially close in moments like this - not distant, not disappointed, but near.",
    reflectionQuestions: [
      "What do you most need to express or release right now?",
      "Is there a memory you'd like to hold gently today?"
    ],
    prayer: "Lord, you are close to the brokenhearted. Be close to me now. I don't need answers - I need your presence. Amen.",
  },
  loneliness: {
    passage: SEED_PASSAGES[1], // Psalm 23
    pastoralFraming: "Loneliness can feel like a vast, empty space. But here is a scripture many people turn to in moments like this - a psalm that speaks of being led, restored, and accompanied, even in the darkest valley. You are not walking alone, even when it feels that way.",
    reflectionQuestions: [
      "When have you felt most connected to something greater than yourself?",
      "What is one small way you could reach out or open up today?"
    ],
    prayer: "Good Shepherd, walk with me through this loneliness. Help me sense your presence in the quiet. Amen.",
  },
  forgiveness: {
    passage: SEED_PASSAGES[9], // 1 Cor 13:4-7
    pastoralFraming: "Forgiveness is rarely simple and never instant. Whether you're seeking to forgive someone else or yourself, it's a process that unfolds over time. Scripture doesn't demand that you feel forgiveness immediately - it invites you toward it, at your own pace.",
    reflectionQuestions: [
      "Is there something you need to forgive in yourself, or in someone else?",
      "What would it feel like to release even a small part of this weight?"
    ],
    prayer: "Merciful God, soften the places in me that have hardened. Help me move, even slowly, toward the freedom that forgiveness brings. Amen.",
  },
  purpose: {
    passage: SEED_PASSAGES[7], // Jeremiah 29:11
    pastoralFraming: "Feeling uncertain about your direction is more common than you might think. It doesn't mean you've failed or lost your way - sometimes it means you're standing at a threshold. Here is a passage that speaks to God's intentions, even when the path isn't clear yet.",
    reflectionQuestions: [
      "What brings you a sense of meaning, even in small moments?",
      "If you could trust that things are unfolding as they should, how would that change today?"
    ],
    prayer: "Lord, I don't need the whole map - just enough light for the next step. Help me trust your plan, even when I can't see it. Amen.",
  },
  peace: {
    passage: SEED_PASSAGES[6], // Psalm 46:10
    pastoralFraming: "Sometimes the most powerful thing we can do is simply stop. Not to give up, but to let go of the need to control everything. This passage invites you into stillness - not emptiness, but a fullness of presence.",
    reflectionQuestions: [
      "What would it mean for you to 'be still' right now?",
      "What are you holding onto that you might gently set down?"
    ],
    prayer: "God of peace, quiet my restless heart. Help me be still and know that you are here. Amen.",
  },
  gratitude: {
    passage: SEED_PASSAGES[3], // Phil 4:6-7
    pastoralFraming: "Gratitude has a way of shifting our perspective, not by denying what's hard, but by widening our view to include what's also good. This passage weaves thanksgiving right into the act of prayer - they go hand in hand.",
    reflectionQuestions: [
      "What is one thing today, however small, that you can be thankful for?",
      "How might gratitude change the way you approach a current challenge?"
    ],
    prayer: "Generous God, open my eyes to the gifts I've overlooked. Fill my heart with thanksgiving, even amid difficulty. Amen.",
  },
  temptation: {
    passage: SEED_PASSAGES[2], // Matt 11:28-30
    pastoralFraming: "Struggling with temptation doesn't make you a failure - it makes you human. Jesus doesn't stand apart from our struggle; he invites us to bring our burdens, including the ones we're ashamed of, to him. There is no judgment here, only an offer of rest.",
    reflectionQuestions: [
      "What is the deeper need that this temptation is trying to meet?",
      "Who in your life could you trust with this struggle?"
    ],
    prayer: "Lord, I bring my weakness to you without shame. Strengthen me, not through force, but through your gentle presence. Amen.",
  },
  conflict: {
    passage: SEED_PASSAGES[0], // John 14:27
    pastoralFraming: "Conflict stirs up powerful emotions - anger, hurt, the desire to be right. Before acting, you might find it helpful to sit with these words about peace. Not peace as the absence of conflict, but peace as a foundation to stand on while navigating it.",
    reflectionQuestions: [
      "What outcome would truly bring you peace in this situation?",
      "Can you see the other person's hurt, even if you disagree?"
    ],
    prayer: "Prince of Peace, help me approach this conflict with a heart open to understanding. Guide my words and soften my defensiveness. Amen.",
  },
  uncertainty: {
    passage: SEED_PASSAGES[10], // Prov 3:5-6
    pastoralFraming: "Not knowing what comes next can be deeply uncomfortable. But uncertainty isn't the opposite of faith - it may be where faith begins. This passage doesn't promise you'll understand everything; it promises that the path will become clear as you walk it.",
    reflectionQuestions: [
      "What would it look like to trust, even without full clarity?",
      "What is the next small step you can take, even without seeing the whole road?"
    ],
    prayer: "God, I trust you with what I cannot see. Guide my steps and give me courage for the unknown. Amen.",
  },
  anxiety: {
    passage: SEED_PASSAGES[3], // Phil 4:6-7
    pastoralFraming: "Anxiety often turns the mind into a courtroom where every worry gets to argue without interruption. Scripture gives your heart somewhere else to bring the case: not to panic, but directly into the guarding presence of God.",
    reflectionQuestions: [
      "What specific scenario is your mind trying to solve in advance?",
      "What is one concrete reality you can thank God for right in this room?"
    ],
    prayer: "God of peace, take what keeps circling in my thoughts. Guard my heart and mind, and grant me your stillness. Amen.",
  },
  burnout: {
    passage: SEED_PASSAGES[2], // Matt 11:28-30
    pastoralFraming: "Exhaustion is not a spiritual failure; it is the human body and spirit asking for true rest. Jesus does not offer another task list. He offers unhurried companionship and an easy yoke that does not crush you.",
    reflectionQuestions: [
      "Which burden are you carrying that was never actually asked of you?",
      "What would true, guilt-free rest look like for you today?"
    ],
    prayer: "Jesus, I lay down the false expectations that have worn me out. Teach me your gentle pace and restore my soul. Amen.",
  },
  guilt: {
    passage: SEED_PASSAGES[5], // Rom 8:28 / Rom 8:1
    pastoralFraming: "Guilt replays past mistakes as if they were your permanent title. Grace declares that failure does not get the final word over your life. You are invited to step out of self-accusation into redemption.",
    reflectionQuestions: [
      "What mistake are you still holding against yourself that God has already forgiven?",
      "What would it feel like to receive forgiveness without having to earn it back?"
    ],
    prayer: "Lord, forgive my shortcomings and quiet the voice of self-condemnation. Let your mercy be my clean slate today. Amen.",
  },
  betrayal: {
    passage: SEED_PASSAGES[6], // Psalm 46:10
    pastoralFraming: "When trust is broken by someone close, the ground feels unstable. In the upheaval of broken relationships, God remains the unshakeable refuge who sees every hidden wound and stays faithful.",
    reflectionQuestions: [
      "Where has the pain of broken trust made you want to build walls?",
      "Can you bring the raw hurt to God before deciding your next move?"
    ],
    prayer: "Father, heal the places where trust has been wounded. Be my refuge when human promises fail, and guard my heart from bitterness. Amen.",
  },
  waiting: {
    passage: SEED_PASSAGES[13], // Isaiah 40:31
    pastoralFraming: "Waiting is not wasted time; it is the active tethering of the heart to God when the timeline is out of your control. Strength is renewed not by frantic effort, but by waiting in trust.",
    reflectionQuestions: [
      "What outcome are you waiting for, and how is the delay testing your heart?",
      "How might God be forming your character in this holding space?"
    ],
    prayer: "Lord, give me patience to wait for your timing. Renew my strength when I am weary, and help me keep walking faithfully today. Amen.",
  },
  strength: {
    passage: SEED_PASSAGES[4], // Isaiah 41:10
    pastoralFraming: "Strength in the biblical tradition is not self-manufactured bravado; it is the gift of being held by the right hand of God’s righteousness. When your capacity runs dry, God's presence remains abundant.",
    reflectionQuestions: [
      "Where are you trying to be strong in your own power right now?",
      "What would change if you leaned entirely on God's strength today?"
    ],
    prayer: "Lord, I am not as strong as I pretend to be. Be my strength, uphold me, and carry me through today. Amen.",
  },
};

export const SEED_DAILY_LIGHTS: DailyLight[] = [
  {
    id: 'daily-1',
    date: new Date().toISOString().split('T')[0],
    passage: SEED_PASSAGES[11], // Matt 5:14-16
    reflection: "You are the light of the world. Not because of perfection, but because of presence. Today, this passage invites you to simply show up - as you are, where you are - and let your light be visible. Not for recognition, but as a quiet act of love.",
    prayer: "Lord, let my life be a gentle light today - not to impress, but to serve. Help me shine where I'm planted. Amen.",
    theme: 'light',
  },
  {
    id: 'daily-2',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    passage: SEED_PASSAGES[0], // John 14:27
    reflection: "Peace isn't the absence of noise - it's a presence that holds you in the middle of it. Today, you're invited to receive a peace that doesn't depend on everything being okay. It simply is, and it's offered freely.",
    prayer: "Jesus, let your peace settle over me like morning light. Not because everything is resolved, but because you are here. Amen.",
    theme: 'peace',
  },
  {
    id: 'daily-new-0',
    date: new Date(Date.now() - 0).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'psalm-130-1-2')!,
    reflection: 'We often feel that our prayers are invalid if we are depressed, failing, or overwhelmed. We think we need to clean ourselves up before God will listen. This text shatters that requirement. If you are in the depths today, do not waste your energy trying to pretend you are standing on solid ground. Let your plea for mercy be honest. The God of the heights is listening to the depths.',
    prayer: 'Lord, I am crying out to you from the depths. I cannot pull myself out. Hear my voice. Let your ears be attentive to my plea for mercy today. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-1',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'isa-43-1-2')!,
    reflection: 'When disaster strikes, our first conclusion is often that God has abandoned us, because we equate His love with a comfortable life. Isaiah redefines safety. True safety is not the absence of the flood; it is the presence of God in the flood. The invitation today is to stop demanding a life without fire, and to lean entirely on the One who promises to walk through it with you.',
    prayer: 'Father, I am terrified of the waters and the fire in front of me. Anchor my soul in your promise. Remind me that I belong to you, and that you are with me in the flood. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-2',
    date: new Date(Date.now() - 172800000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'lam-3-19-21')!,
    reflection: 'Trauma has a way of hijacking our memory, forcing us to replay our worst moments until they feel like our only reality. Jeremiah offers a survival tactic. When the bitter memories threaten to pull you under, you must actively call to mind the character of God. The practice today is to intercept your spiraling thoughts with deliberate, stubborn remembrance of grace.',
    prayer: 'Lord, my mind is bowing down under the weight of bitter memories. Give me the strength to forcefully call your faithfulness to mind. Let my hope be anchored in your character. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-3',
    date: new Date(Date.now() - 259200000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'psalm-51-17')!,
    reflection: 'When we fail, our instinct is to manage our image, make excuses, or try to balance the scales with good deeds. David stops the cover-up. The most liberating thing you can do when you are crushed by your own failure is to hand the broken pieces directly to God without a PR spin. He does not despise the broken; He heals them.',
    prayer: 'God, I have nothing impressive to offer you today. I bring you the only acceptable sacrifice: a broken and contrite heart. Do not despise my failure. Heal me. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-4',
    date: new Date(Date.now() - 345600000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === '2-cor-4-7-9')!,
    reflection: 'We spend our lives trying to pretend we are titanium vaults, hiding our cracks and our weariness. Paul says the cracks are precisely where the light gets out. You do not have to be unbreakable to carry the glory of God. If you feel like a fragile, crumbling jar of clay today, you are the exact vessel God designed to demonstrate His surviving power.',
    prayer: 'Lord, I feel fragile and easily broken. Forgive my desperate attempts to look strong. Let my cracks display your surpassing power. Hold me together today. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-5',
    date: new Date(Date.now() - 432000000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'mark-4-39-40')!,
    reflection: 'We often interpret God\'s silence during our crises as abandonment. We want Him to wake up and panic with us. But His calm is evidence of His control. The storm in your life is terrifying to you, but it is entirely subject to His voice. The invitation today is to stop demanding that God panic, and instead, rest in the boat with Him.',
    prayer: 'Jesus, the storm around me is loud, and I am terrified that you are asleep. Rebuke the chaos. Give me the faith to trust that a life anchored to you cannot sink. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-6',
    date: new Date(Date.now() - 518400000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'john-13-7')!,
    reflection: 'We are obsessed with the \'why\' of our circumstances. We feel entitled to an explanation before we submit to the process. Jesus asks for the exact opposite. He is doing something in your life right now that makes no sense to you. The challenge is to let Him wash your feet (to let Him work in your heart) without demanding the blueprint first. The understanding will come later.',
    prayer: 'Lord, I am deeply confused by what you are allowing in my life right now. I surrender my demand for an immediate explanation. Help me to trust what you are doing in the dark. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-7',
    date: new Date(Date.now() - 604800000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'rom-8-26')!,
    reflection: 'If you are too exhausted, too grieving, or too confused to pray today, do not add guilt to your burden. You do not need to construct a coherent theological argument to get God\'s attention. Your silence and your tears are already being translated by the Spirit. Rest in the profound comfort that you are being prayed for, even when you cannot pray.',
    prayer: 'Holy Spirit, I have no words left. I do not know what to ask for. Take my confusion and my groaning, and intercede for me according to the will of God. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-8',
    date: new Date(Date.now() - 691200000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'job-13-15')!,
    reflection: 'Faith is often presented as a serene, untroubled disposition. Job proves that true faith can look like a furious, heartbroken argument with the Almighty. You are allowed to be angry. You are allowed to demand answers. But true faith takes its argument directly to God, refusing to walk away. The practice today is to stay in the room with God, even if all you have is tears and questions.',
    prayer: 'Lord, my life feels like a paradox, and I am struggling to understand your hand in my pain. When my own hope has run out, give me the fierce grace to stay before you. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-9',
    date: new Date(Date.now() - 777600000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'psalm-88-18')!,
    reflection: 'If you are in a season of darkness that refuses to lift, the church often makes you feel like a spiritual failure for not \'getting over it.\' Psalm 88 is your defense attorney. You do not have to fake a breakthrough. The fact that you are still crying out to God, even when the only answer is darkness, is an act of profound, stubborn faith.',
    prayer: 'God, the darkness feels absolute, and the isolation is heavy. I have no praise left to offer today. Accept my raw lament as my prayer. Sit with me in the dark. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-10',
    date: new Date(Date.now() - 864000000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'matt-26-39')!,
    reflection: 'We are often taught that if we just have enough faith, God will give us what we want. Gethsemane shatters that theology. Sometimes, the cup does not pass. True faith is not the ability to command God to change our circumstances; it is the agonizing, beautiful surrender to His ultimate purpose, even when it costs us everything.',
    prayer: 'Father, I am begging for this cup of suffering to pass from me. But if it cannot, give me the strength of Christ to say: nevertheless, not my will, but yours be done. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-11',
    date: new Date(Date.now() - 950400000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'john-20-27-28')!,
    reflection: 'We often feel shame over our doubts, believing that God is disgusted by our need for proof. This passage reveals a Savior who moves toward the skeptic. Furthermore, it reminds us that our God knows what it is to be wounded. If you are struggling to believe today, you don\'t need a philosophical argument; you need to look at the scars of the God who suffered for you.',
    prayer: 'Jesus, I am struggling with doubt and I need reassurance. Thank you that you do not despise my questions. Let me see your scars, and let my doubt turn into worship. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-12',
    date: new Date(Date.now() - 1036800000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'luke-22-31-32')!,
    reflection: 'When we undergo intense spiritual or emotional sifting, we assume we are outside of God\'s protection. But the sifting is often permitted to destroy our deadly self-reliance. Your security does not rest on your flawless performance; it rests on the fact that the Son of God is actively praying for you right now. Your failure will not be fatal.',
    prayer: 'Lord, the sifting is intense, and my courage is failing. I take refuge in the fact that you are praying for me. Hold my faith together when I cannot hold it myself. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-13',
    date: new Date(Date.now() - 1123200000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'psalm-27-13-14')!,
    reflection: 'We are a culture that demands immediate resolution. When God delays, we assume He is denying. David challenges us to an active, courageous waiting. The command to \'let your heart take courage\' implies that courage is a choice you make while waiting in the dark. Do not abandon your post today. The goodness of God is coming.',
    prayer: 'God, I am exhausted from waiting, and I am tempted to take control of the situation. Give my heart the courage to stay at my post. Let me see your goodness in the land of the living. Amen.',
    theme: 'peace',
  },
  {
    id: 'daily-new-14',
    date: new Date(Date.now() - 1209600000).toISOString().split('T')[0],
    passage: SEED_PASSAGES.find(p => p.id === 'isa-54-10')!,
    reflection: 'When the structures of our lives (our health, our careers, our relationships) begin to shake and crumble, we feel like we are in freefall. Isaiah offers a tether. The things you thought were permanent may depart, but the steadfast love of God will not. If your mountains are shaking today, shift your weight onto the only promise that survives the earthquake.',
    prayer: 'Father, the foundations of my life feel like they are shaking, and I am terrified. Anchor my soul to your covenant of peace. Remind me that your steadfast love outlasts the mountains. Amen.',
    theme: 'peace',
  },
];

export const SEED_THEMES: ContentTheme[] = [
  { id: 'theme-peace', name: 'Peace', passages: ['John 14:27', 'Psalm 46:10', 'Philippians 4:6-7'], active: true, order: 1 },
  { id: 'theme-courage', name: 'Courage', passages: ['Isaiah 41:10', 'Psalm 23:1-4'], active: true, order: 2 },
  { id: 'theme-rest', name: 'Rest', passages: ['Matthew 11:28-30'], active: true, order: 3 },
  { id: 'theme-purpose', name: 'Purpose', passages: ['Jeremiah 29:11', 'Proverbs 3:5-6'], active: true, order: 4 },
  { id: 'theme-love', name: 'Love', passages: ['1 Corinthians 13:4-7'], active: true, order: 5 },
  { id: 'theme-light', name: 'Light', passages: ['Matthew 5:14-16'], active: true, order: 6 },
];
