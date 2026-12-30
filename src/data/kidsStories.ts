import type { ScripturePassage } from '@/types';
import { CONTENT_PASSAGES } from '@/data/contentLibrary';

interface KidsStory {
  passage: ScripturePassage;
  story: string;
  activity: string;
}

const KIDS_NOTES: Array<{ reference: string; story: string; activity: string }> = [
  {
    reference: 'Psalm 23:1-4',
    story: "Imagine someone who cares about you more than anyone, like the best friend and protector you could ever have. That's what this psalm is about. God is like a shepherd who makes sure you have everything you need. When you feel scared or alone, remember: you're never really alone. Someone is always watching over you.",
    activity: "Draw a picture of your favorite safe place. That's where God meets you!",
  },
  {
    reference: 'Matthew 5:14-16',
    story: "Did you know that YOU are like a light? Not a flashlight or a lamp, but a special kind of light that comes from being kind, being brave, and being yourself. When you help someone, share, or smile at a friend, that's your light shining! And the cool thing is, no one can turn your light off except you.",
    activity: "Think of one kind thing you can do today. That's you being a light!",
  },
  {
    reference: 'Matthew 11:28-30',
    story: "Have you ever felt really tired? Not just sleepy, but tired from worrying or trying really hard? Jesus says something beautiful here: 'Come to me, and I will give you rest.' It's like getting the biggest, warmest hug when you need it most. You don't have to be perfect. You just have to show up.",
    activity: "Close your eyes, take three deep breaths, and imagine being wrapped in the warmest blanket ever. That's rest.",
  },
  {
    reference: 'Exodus 3:2-5',
    story: "Moses was looking after sheep on an ordinary day when he saw a bush on fire. The flames were real, but the leaves stayed green! He could have kept walking. Instead he stopped to look, and that's when God spoke. God told him to take off his sandals, because even the dusty ground was special with God there.",
    activity: "Take off your shoes and stand very still for one minute. What do you notice that you usually walk right past?",
  },
  {
    reference: '1 Samuel 3:9-10',
    story: "Samuel was a boy when he heard someone call his name in the night. He jumped up and ran to old Eli, but it wasn't Eli calling. It took a few tries before they both worked it out: it was God! You don't have to be a grown-up for God to talk with you. Samuel just said, 'I'm listening.'",
    activity: "Before bed tonight, sit quietly and say Samuel's words: 'Speak, for your servant hears.' Then listen for a little while.",
  },
  {
    reference: 'John 6:9-11',
    story: "There were thousands of hungry people on a hill, and one boy with a small lunch. Five loaves and two fish. It didn't look like enough for anybody! But he gave it to Jesus anyway, and everyone had plenty to eat. We don't even know the boy's name. We just know he shared what he had.",
    activity: "Share part of a snack with someone today, and let them pick their piece first.",
  },
  {
    reference: 'Mark 10:13-16',
    story: "Some parents brought their children to meet Jesus, but his friends tried to send them away. They thought Jesus was too busy for kids. Jesus was not happy about that! He told them to let the children come, and he picked them up in his arms. Nobody is too small to be important to him.",
    activity: "Is there someone younger who usually gets left out? Ask them to play with you today.",
  },
  {
    reference: 'Luke 19:5-6',
    story: "Zacchaeus was too short to see over the crowd, so he climbed a tree. People didn't like him, because he had taken money that wasn't his. Then Jesus stopped right under the tree, looked up, and called him by name! Jesus wanted to come to his house. After that day, Zacchaeus gave the money back, and more.",
    activity: "Is there something you need to give back or say sorry for? Today is a good day to do it.",
  },
  {
    reference: 'Matthew 13:31-32',
    story: "A mustard seed is so small you could lose it between your fingers. But put it in the ground, wait a long time, and it grows big enough for birds to rest in! Jesus said that God's kingdom grows like that. Small kind things matter, even when no one can see them growing yet.",
    activity: "Plant a seed in a cup of soil and water it a little each day. Watch what happens, and be patient!",
  },
  {
    reference: 'Luke 15:20',
    story: "A son left home, spent all his money, and got into a lot of trouble. He practiced saying sorry the whole way back. But his father saw him coming from far away and RAN to hug him, before he could say a word! That's how Jesus told us God loves us. You can always come home.",
    activity: "Give someone in your family a running hug today. A really big one!",
  },
  {
    reference: 'Mark 4:39-40',
    story: "The wind was howling and the waves were splashing into the boat. The friends of Jesus were terrified, and Jesus was asleep on a pillow! They woke him up, and he told the storm to be still. Then it went quiet. It's okay to tell Jesus when you're scared. He was right there in the boat the whole time.",
    activity: "Shake a jar or bottle of water, then set it down and watch it settle. Take slow breaths until it is still.",
  },
  {
    reference: 'Daniel 3:17-18',
    story: "A king told three friends to bow down to a golden statue, or else! They said no, politely and bravely. They knew God could save them, and they said they would stay true to God no matter what happened. That's what makes them so brave. They did the right thing before they knew how the story would end.",
    activity: "Think of a time when doing the right thing was hard. Tell someone you trust about it.",
  },
];

export const KIDS_STORIES: KidsStory[] = KIDS_NOTES.flatMap(({ reference, ...note }) => {
  const passage = CONTENT_PASSAGES.find((p) => p.reference === reference);
  return passage ? [{ passage, ...note }] : [];
});

export const KIDS_STORY_COUNT = KIDS_NOTES.length;
