

const quranData = {
  lonely: [
    "And Allah knows what you do, and He is All-Aware. (49:18)",
    "Indeed, We are your protector and your protector is the best of protectors. (41:31)",
    "Do not kill the soul which Allah has forbidden except by right. (17:33)",
    "And We have certainly created man in the best of stature. (95:4)",
    "Indeed We are your ally in this life and the hereafter. (41:31)",
    "And We have certainly made the Quran easy to remember, so is there anyone who will be mindful? (54:40)",
    "And it is He who is the One and Only, the Supreme Protector. (42:9)", // Korrigierte Referenz für Protector
    "Indeed your ally is none but Allah, His messenger and those who have believed. (5:55)",
    "Indeed Allah is the best of helpers. (3:150)",
    "Say: Never will we be struck except by what Allah has decreed for us; He is our protector. (9:51)",
    "And Allah is the best of planners. (3:54)",
    "Do not grieve; indeed Allah is with us. (9:40)",
    "Indeed Allah is with those who fear Him and those who are doers of good. (16:128)",
    "And We have certainly created man, and We know what his soul whispers to him, and We are closer to him than his jugular vein. (50:16)"
  ],
  thankful: [
    "If you give charity to the poor, that is better for you. (2:271)", // Korrigiert von 2:267 zu 2:271
    "If you are grateful, I will surely increase your favor upon you. (14:7)",
    "And remember when your Lord proclaimed: 'If you give thanks, I will give you more of My blessings; but if you are ungrateful, verily My punishment is indeed severe.' (14:7)",
    "And We have certainly given you, [O Muhammad], seven of the oft-repeated verses and the great Quran. (15:87)",
    "And whatever you have of favor - it is from Allah. (16:53)",
    "And We made from water every living thing. Then will they not believe? (21:30)",
    "It is He who created for you all of that which is on the earth. (2:29)",
    "So remember Me; I will remember you. And be grateful to Me and do not deny Me. (2:152)",
    "Indeed, Allah is pleased with those who are grateful. (3:144)",
    "We sent Our messengers with clear signs and sent down with them the Book and the balance that the people may maintain [their affairs] in justice. (57:25)",
    "Indeed, Allah is the best of providers. (62:11)", // Korrigiert von 61:11 zu 62:11
    "And they give food in spite of love for it to the needy, the orphan, and the captive. (76:8)",
    "Say: 'In the bounty of Allah and in His mercy - in that let them rejoice; it is better than what they accumulate.' (10:58)",
    "Indeed, your ally is none but Allah, His Messenger, and those who have believed - those who establish prayer and give zakah. (5:55)"
  ],
  anxious: [
    "And whosoever fears Allah, He will make a way for him to get out from every difficulty. (65:2)",
    "Indeed, after hardship there is ease. (94:6)",
    "Indeed, with every difficulty there is relief. (94:7)",
    "Say: 'Never will we be struck except by what Allah has decreed for us; He is our protector.' (9:51)",
    "Those who believed and whose hearts are assured by the remembrance of Allah; unquestionably, by the remembrance of Allah hearts are assured. (13:28)",
    "And We have certainly made the Quran easy to remember, so is there anyone who will be mindful? (54:40)",
    "And those who, when they are angry, forgive. (42:37)",
    "And if you forgive and overlook and pardon, then indeed Allah is Forgiving and Merciful. (64:14)",
    "And He found you lost and guided you. (93:7)",
    "Indeed, your ally is none but Allah, His Messenger and those who have believed. (5:55)",
    "And Allah is the best of planners. (3:54)",
    "Do not grieve; indeed Allah is with us. (9:40)",
    "Indeed, Allah loves those who are patient. (3:146)",
    "Indeed, Allah is with those who fear Him and those who are doers of good. (16:128)",
    "So be patient. Indeed, the promise of Allah is truth. (30:60)"
  ],
  sad: [
    "And they say: 'When is this promise, if you should be among the truthful?' (29:29)",
    "Indeed, Allah does not change the condition of a people until they change what is in themselves. (13:11)",
    "Indeed, your ally is none but Allah, His Messenger and those who have believed. (5:55)",
    "And We already know that your breast is constrained by what they say. (15:97)",
    "No soul knows what it will earn tomorrow. (31:34)",
    "And when My servants ask you concerning Me - indeed I am near. (2:186)",
    "Our Lord, do not impose upon us that which we have not the strength to bear. (2:286)",
    "And when I am ill, it is He who cures me. (26:80)",
    "Indeed, after hardship there is ease. (94:6)",
    "Say: 'Never will we be struck except by what Allah has decreed for us; He is our protector.' (9:51)",
    "We will remove whatever is in their breasts of resentment. (7:43)",
    "Do not grieve; indeed Allah is with us. (9:40)",
    "So truly, where there is hardship, there is also ease. (94:7)"
  ],
  angry: [
    "Repel evil with that which is better; then indeed he, between whom and you is enmity, will become as though he was a devoted friend. (41:34)",
    "And those who, when they are reminded of the verses of their Lord, do not fall upon them deaf and blind. (25:73)",
    "And if you punish, then punish with an equivalent of that with which you were harmed. (16:126)",
    "Indeed, Allah is the best of planners. (3:54)",
    "And whoever repents and does righteousness does indeed turn to Allah with acceptable repentance. (25:71)",
    "Do not grieve; indeed Allah is with us. (9:40)",
    "And speak to people good words and establish prayer and give zakah. (2:83)",
    "And be patient, for indeed Allah is with those who are patient. (8:46)",
    "And the punishment of the Hereafter is greater, if they only knew. (56:62)",
    "Indeed, Allah loves those who act justly. (60:8)",
    "And lower to them the wing of humility out of mercy and say: 'My Lord, have mercy upon them as they brought me up when I was small.' (17:24)",
    "Say: 'My Lord, forgive me and have mercy, and You are the best of the merciful.' (23:118)",
    "Do not let your hatred of a people cause you to act unjustly. Be just; that is nearer to righteousness. (5:8)",
    "And if an evil whisper comes to you from Satan, then seek refuge in Allah. Indeed, He is Hearing and Knowing. (7:200)"
  ],
  happy: [
    "Indeed, Allah is the best of providers. (62:11)",
    "But those who have believed and done righteous deeds - We will admit them to gardens beneath which rivers flow, abiding eternally therein. (4:57)",
    "Indeed, with every difficulty there is relief. (94:6)",
    "Indeed, the reward of the Hereafter is better for those who believe and were righteous. (16:97)",
    "Indeed, Allah is with those who fear Him and those who are doers of good. (16:128)",
    "And We have enjoined upon man care for his parents. (31:14)",
    "And We have certainly made the Quran easy to remember, so is there anyone who will be mindful? (54:40)",
    "Whoever does righteous deeds, whether male or female, while he is a believer - those will enter Paradise. (40:40)",
    "Say: 'In the bounty of Allah and in His mercy - in that let them rejoice; it is better than what they accumulate.' (10:58)",
    "And whosoever fears Allah, He will make a way for him to get out from every difficulty. (65:2)",
    "So truly where there is hardship, there is also ease. (94:7)",
    "For indeed, Allah is with the believers. (8:19)",
    "Indeed, with hardship comes ease. (94:6)"
  ]
};

const emotionButtons = document.querySelectorAll('.buttons button:not(#random-btn)');
const verseText = document.getElementById('verse-text');
const randomBtn = document.getElementById('random-btn');

function getRandomVerse(verseArray){
  const randomIndex = Math.floor(Math.random() * verseArray.length);
  return verseArray[randomIndex];
}

emotionButtons.forEach(button => {
  button.addEventListener('click', function() {
    
    const emotion = this.className; 
    
    
    const emotionKey = emotion.toLowerCase();

    if (quranData[emotionKey]) {
      const selectedVerse = getRandomVerse(quranData[emotionKey]);
      verseText.textContent = selectedVerse;
     
    } else {
      console.log("Keine Verse für diese Emotion gefunden: " + emotionKey);
    }
  });
});


randomBtn.addEventListener('click', function() {
  const allCategories = Object.values(quranData); 
  const allVerses = allCategories.flat(); 

  const randomVerse = getRandomVerse(allVerses); 
  verseText.textContent = randomVerse; 
  verseText.style.color = "#5d4037";
});