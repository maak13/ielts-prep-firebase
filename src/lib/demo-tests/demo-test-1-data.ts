
import type { DemoTest } from './types';

export const demoTest1Data: DemoTest = {
  id: 'demo-1',
  title: 'IELTS Demo Test 1',
  timeLimit: 60, // 20 mins per part
  parts: [
    {
      id: 'part-1',
      title: 'Part 1',
      passage: {
        title: 'A gentle giant and a pint-sized bully',
        content: `
          <p class="mb-4">Though a giant - more horse than dog, some say - the Irish Wolfhound, towering over his canine brethren, makes a surprisingly good pet. Hard as it may be to imagine how a hound bred for wolf-hunting, with muscular limbs, a swift turn of pace, the eyesight of an eagle, the stature of a thoroughbred, primed for, and indeed employed in, battle many times for war-hungry Celtic lords of yore, could possibly cut the mustard as a domestic pet, trust me: looks can be deceiving. In fact, despite his size and reputation, the wolfhound is becoming an increasingly popular pet choice for many families up and down the country.</p>
          <p class="mb-4">Why? Well, there is a number of very good reasons. Firstly, the wolfhound is of above-average intelligence, and, therefore, responds very well to obedience training (provided the training is done from an early age, otherwise the animal’s strong prey drive may hinder development in this area). Secondly, he is very good-natured; despite the hound’s reputation as a fierce, battle-hardened animal, he is, in fact, very calm and even-tempered. Thirdly, the Irish Wolfhound is a very social animal and does well with young children. He views himself as a member of the family and so will be fiercely protective of all his ‘siblings’ and will not intentionally let any of them get in harm’s way, though his considerable frame and slight clumsiness can lead to collisions if the little members of the household don’t watch where they are going.</p>
          <p class="mb-4">Though the Irish Wolfhound makes an adequate guard dog, he is, surprisingly perhaps, not terribly strong in this department. The hound tends to be aloof with strangers rather than aggressive towards them, and he may not, at least initially, bark at intruders, therefore scoring low in the watchdog department as well by failing to sound the alarm or alert the other members of the household to danger in good time. If he is provoked, however, or if a member of his ‘pack’ is threatened, his primeval instincts kick in. When that happens, intruders better look out!</p>
          <p class="mb-4">He is a very needy pet and a large enclosed backyard is a must-have for any prospective owner because though he is easily house-trained, it is simply not fair to keep a dog of his size cooped up inside all day. His appetite is huge and this is one of the practicalities to consider before buying a Wolfhound - can you afford him? His large appetite also means that regular exercise is essential in order for him to remain healthy and at a reasonably good weight. Five-minute walks to the corner shop will not do; this animal needs proper exercise and should be taken out for between one and two hours each day. Another practicality, and also a factor that influences cost (the cost of clean-up), is his tendency to shed. Irish Wolfhounds shed a lot of fur and dog hair will likely be deposited all over the house in vast quantities. If all this is bearable and if you still want a cuddly, affectionate giant anyway, then go for it! The Irish Wolfhound will provide you with many years of loyalty and friendship.</p>
          <p class="mb-4">The truth, though, is that not everyone has the space to accommodate such a beast. And, indeed, others would struggle to find the time to devote to this needy creature. The alternative, perhaps, is the comparably tiny little West Highland White Terrier. The Highland and the Wolfhound have one very important thing in common; they are both fantastic with kids. It is here, though, that the similarity ends. The Highland sheds virtually no hair at all, so you won't be cleaning up after him all the time. He also loves to make noise, making him the perfect watchdog and quick to alert you when anything suspicious occurs. His size limits his ability to respond meaningfully to any real threat discovered though. In almost every way possible, the Highland and the Wolfhound are different characters. The Highland could never be described as placid, and, in fact, is extremely excitable and very energetic. This little fellow suffers from a size complex of sorts, too, which sees him determined to boss those around him and have his way, despite his modest profile. He is not that interested in ‘cuddles’ either, so don’t let his size fool you into suggesting otherwise -this is no toy dog. And he is, in general, not the most affectionate of dogs, being far happier digging up your garden or barking at the neighbour’s cat than lying in the arms of his owner. So, while the Wolfhound is a gentle giant, the West Highland is, well, a little terrier in every sense of the word.</p>
          <p class="mb-4">But while their character may differ, their fondness for exercise does not. The Highland is an intelligent breed and needs stimulation; regular walks are essential. He also has a penchant for water and loves to go swimming. And while he is excellent with older kids, toddlers should not be left alone around the Highland as their size, coupled with their noisiness and hyperactivity, may prompt an aggressive response from the dog.</p>
          <p class="mb-4">Though both breeds have their strengths and weaknesses as pets, overall, either would make an excellent addition to the family. The West Highland will be content enough indoors, provided he gets regular exercise, but the Wolfhound must have an outdoor play area. And that is the one point I must emphasize; don’t buy a Wolfhound unless you have plenty of room.</p>
        `,
      },
      questions: [
        {
          id: 'q1-1-5',
          type: 'MatchingTable',
          prompt: 'Questions 1-5: The reading passage has two sections, one about the Irish Wolfhound and one about the West Highland White Terrier. Choose which dog each of the following statements describes.',
          table: {
            statements: [
              'Is not a very good guard dog.',
              'Is a very energetic dog.',
              'Is a very intelligent dog.',
              'Is a very loyal dog.',
              'Is hard to train.',
            ],
            options: ['Irish Wolfhound', 'West Highland White Terrier'],
          },
          answer: ['Irish Wolfhound', 'West Highland White Terrier', 'Irish Wolfhound', 'Irish Wolfhound', 'West Highland White Terrier'],
          rationale: 'Based on the text descriptions of each dog\'s temperament and characteristics.'
        },
        {
            id: 'q1-6',
            type: 'True/False/Not Given',
            prompt: 'Question 6: Irish Wolfhounds are not good with children.',
            answer: 'False',
            rationale: 'The text states, "the Irish Wolfhound is a very social animal and does well with young children."',
        },
        {
            id: 'q1-7',
            type: 'True/False/Not Given',
            prompt: 'Question 7: The West Highland White Terrier is a quiet dog.',
            answer: 'False',
            rationale: 'The text says the Highland "loves to make noise, making him the perfect watchdog".',
        },
        {
            id: 'q1-8',
            type: 'True/False/Not Given',
            prompt: 'Question 8: The Irish Wolfhound is a bigger dog than the West Highland White Terrier.',
            answer: 'True',
            rationale: 'The text describes the Wolfhound as a "giant" and the Terrier as "comparably tiny".',
        },
        {
            id: 'q1-9',
            type: 'True/False/Not Given',
            prompt: 'Question 9: The West Highland White Terrier is a very clean dog.',
            answer: 'Not Given',
            rationale: 'The text says the Terrier sheds no hair, which reduces cleanup, but does not comment on its overall cleanliness.',
        },
        {
            id: 'q1-10',
            type: 'True/False/Not Given',
            prompt: 'Question 10: The Irish Wolfhound was once used as a fighting dog.',
            answer: 'True',
            rationale: 'The text says it was "employed in, battle many times for war-hungry Celtic lords of yore".',
        },
        {
            id: 'q1-11',
            type: 'Short-answer',
            prompt: 'Question 11: What type of vision does the Wolfhound have?',
            answer: 'Eagle',
            rationale: 'The text states the Wolfhound has "the eyesight of an eagle".'
        },
        {
            id: 'q1-12',
            type: 'Short-answer',
            prompt: 'Question 12: What type of animal does the Wolfhound have a strong drive to prey on?',
            answer: 'Wolf',
            rationale: 'The text describes it as a "hound bred for wolf-hunting". The term "prey drive" refers to this instinct.'
        },
        {
            id: 'q1-13',
            type: 'Short-answer',
            prompt: 'Question 13: What part of the Wolfhound is described as "primeval"?',
            answer: 'Instincts',
            rationale: 'The passage says, "his primeval instincts kick in."'
        }
      ],
    },
    {
      id: 'part-2',
      title: 'Part 2',
      passage: {
        title: 'The Scarlet Pimpernel of the Vatican',
        content: `
          <p class="mb-4">Born in Kiskeam in his mother's native North Cork, Hugh O'Flaherty was brought up in Killarney, where his father was the steward of a local golf club. He was the eldest of four children, and, from an early age, appeared to have a vocation for the priesthood. His fondness for the church was formed in part during his education, which began at Presentation Brothers' School in a local monastery in his home town. He later attended Waterford College, but the priesthood was always going to be his calling, so he applied to Mungret College in Limerick and was accepted into the seminary there. He was posted to Rome as a young seminarian in 1922, the year in which Mussolini came to power. While studying in Rome, he earned a degree in theology and was ordained in 1925 before going on to study there for a further two years, earning his doctorates in divinity, canon law and philosophy.</p>
          <p class="mb-4">O'Flaherty, posted at various times over the next few years in Egypt, Haiti, San Domingo and Czechoslovakia, as well as Palestine, soon proved himself a very able diplomat. His golfing skills were also noted, and he developed a number of high-profile connections in Italy through the world of golf, often playing with the likes of ex-king Alfonso of Spain and Count Ciana, Mussolini's son-in-law. These people were no doubt impressed by the golfing talents of the man, which were, considering he had been playing the game since early childhood and was a natural, by then rather impressive to say the least. O'Flaherty would come to rely on his high profile, as well as his 'high' connections in the coming years as war broke out in Europe and Italy aligned itself with Hitler's Germany and its policy of discriminating against minority groups. His connections would give him the power and influence to make a difference to the lives of thousands of innocent people when the time came, whilst his high profile made the German and Italian authorities slow to move against him.</p>
          <p class="mb-4">In the autumn of 1942, the Germans and Italians started to crack down on prominent figures they viewed as being hostile to their goals. As their policies became more and more extreme, many people started to become alarmed by fascist propaganda. The German and Italian governments were not interested in justice, they were aligned on an ideological level and started to execute their policy of ethnically cleansing Italy of the so-called 'unwanted': Jews, blacks, gypsies and so on. O'Flaherty, on the other hand, having socialised with many prominent Jews throughout his time in Italy, did not adhere to the Nazi ideology, and it was then that he started to act, protecting innocent Jews and other victims of injustice, and keeping them away from the claws of the Italian and German police, whose orders were to ship them to concentration camps.</p>
          <p class="mb-4">O'Flaherty used his old college and indeed his own official residence as hiding places for the people he was trying to protect. As the situation got more and more desperate, and the numbers of people threatened grew, he even turned to using monasteries and convents as hideouts, calling in favours from old friends in these places who, by agreeing to house the 'unwanted', were not just risking a reprimand from the fascists had they been caught but were endangering their own lives by being party to O'Flaherty's campaign. In the summer of 1943, O'Flaherty extended his efforts to include helping escaped British prisoners-of-war and shot-down allied airmen. Calling once again on his contacts, he developed a network of apartments in which to house them until their safe return to Britain could be arranged.</p>
          <p class="mb-4">By the end of the war, over 6,500 Jews and American and British soldiers had O'Flaherty to thank for their escape from the Germans and a nearly certain death. His success in never being identified when on unauthorised rescue missions outside of Vatican City, and in smuggling Jews and allied airmen inside the city led to him being given the nickname the Scarlet Pimpernel of the Vatican, an acknowledgement of how much the master of disguise O'Flaherty had become. After the war, O'Flaherty continued to serve in Rome and received many accolades, including the US Medal of Freedom and the title Commander of the British Empire. The fledgling Jewish state of Israel also recognised O'Flaherty's contribution by proclaiming him Righteous among the Nations.</p>
          <p class="mb-4">In 1960, O'Flaherty retired and went home to Ireland to a town called Cahirsheveen. There he lived for the remainder of his life until he died on the 30th October 1963. His death was mourned throughout the world and the prestigious New York Times carried a front-page tribute in his honour.</p>
          <p class="mb-4">Margaret Mead once said: 'Never doubt that a small group of thoughtful, committed, citizens can change the world. Indeed, it is the only thing that ever has'. O'Flaherty and his loyal group of helpers within the Vatican and without are exactly the kind of people she was referring to. In life, he saved thousands of innocent Romans; in death, he is remembered as a man who bravely stood up to extremism and who was not prepared to turn a blind eye to injustice.</p>
        `,
      },
      questions: [
        {
          id: 'q2-14-18',
          type: 'MatchingTable',
          prompt: 'Questions 14-18: Match the following dates with the correct event.',
          table: {
            statements: [
                'He was ordained.',
                'He was posted to Rome.',
                'He started helping prisoners-of-war and airmen.',
                'He started to protect Jews and other victims of injustice.',
                'He was born.'
            ],
            options: ['1922', '1925', '1942', '1943', 'Not Given'],
          },
          answer: ['1925', '1922', '1943', '1942', 'Not Given'],
          rationale: 'Based on the timeline provided in the passage.'
        },
        {
          id: 'q2-19-26',
          type: 'Fill-in-the-blanks',
          prompt: 'Questions 19-26: Complete the summary below. Choose NO MORE THAN TWO WORDS from the text for each answer.',
          passage: `<p>Hugh O'Flaherty was born in North Cork but grew up in Killarney. He studied at various colleges, including one in (19) __________.</p><p>In 1922, he moved to Rome to continue his studies. After being (20) __________, he stayed on to complete his doctorates.</p><p>He was a very able diplomat and also a talented (21) __________.</p><p>He used his connections to help people when war broke out. In 1942, he started hiding Jews and other 'unwanted' people to protect them from the (22) __________ and German police.</p><p>He used his old college and official residence as (23) __________.</p><p>He also used monasteries and convents. In 1943, he started helping escaped (24) __________ and allied airmen.</p><p>He set up a network of (25) __________ to hide them.</p><p>He was known as the Scarlet Pimpernel of the (26) __________.</p>`,
          answer: ['Limerick', 'ordained', 'golfer', 'Italian', 'hiding places', 'prisoners-of-war', 'apartments', 'Vatican'],
          rationale: 'Each blank is filled with words taken directly from the passage as instructed.'
        }
      ],
    },
    {
      id: 'part-3',
      title: 'Part 3',
      passage: {
        title: 'All you need to know about snow',
        content: `
            <h3 class="font-bold text-lg mb-4">Types of Snowfall</h3>
            <p class="mb-4">Snow is typically the product of weather conditions in which an extratropical cyclone has formed. Extratropical cyclones bring extremely hazardous weather, such as high winds and heavy rain or snow, and are often referred to as windstorms in Europe. The band of precipitation associated with their warm front is often very extensive. When the warm front and cold front collide, snow can result on the poleward side of the precipitation band; that is, on the northern side in the Northern Hemisphere and on the southern side in the Southern Hemisphere.</p>
            <p class="mb-4">Lake-effect snow is another kind of common snowfall. Although the name suggests a particular correspondence of this type of precipitation to lake features, in fact, all narrow bands of water may generate it. Lake-effect snow occurs when the water temperature is considerably higher than the air temperature of a cold front progressing over a large water mass. Warm moist air is then attracted upward at a relatively fast rate, condensing to form vertically oriented clouds. If the temperature difference between the body of water and the air above is significant, say, 13 degrees or more, this can result in heavy and prolonged snowfall.</p>
            <p class="mb-4">Mountainous areas are also prone to experiencing heavy snowfall. Accumulations typically occur on the windward side of the mountain as precipitation is 'squeezed out' of the warm moist air as it is forced to ascend the slopes; the moisture condenses upon contact with the colder air found at higher altitudes and heavy snowfall can then occur if ground conditions are sufficiently cold.</p>
            <h3 class="font-bold text-lg mb-4">How Snow Is Formed</h3>
            <p class="mb-4">Snow crystals, tiny supercooled cloud droplets, form at extremely low temperatures in the atmosphere. Temperatures lower than minus 35 degrees Celsius are required for this supercool moisture to freeze by itself. In warmer clouds, an aerosol particle such as clay or desert dust, or an ice nucleus is needed for the freezing to start.</p>
            <p class="mb-4">Once a droplet of water has frozen, it starts to grow in the supersaturated environment of the cloud. Eventually, due to its size, the cloud will not be able to contain the ice crystal anymore. At this point the ice crystal will fall to the ground and, if it is not melted by warmer air at lower altitudes, it will do so as snow. Although the ice crystals that land on the ground are actually transparent, hollow imperfections in them mean that light is scattered and they often appear white in colour owing to diffuse reflection of the whole spectrum of light.</p>
            <h3 class="font-bold text-lg mb-4">The Snowflake</h3>
            <p class="mb-4">The shape of a snowflake is determined by the atmospheric conditions present at the time of its formation, specifically temperature and humidity. Between 0 and -3 degrees Celsius, thin flat crystals called planar crystals grow. From -3 to 8, the crystals form needles or prisms with pencil-like shapes. The shape then reverts back to plate-like until after 22 degrees Celsius when column-like structures (needles and prisms, etc.) begin to form again. At temperatures of 22 degrees and below, as well as the column-like structures, more complex growth patterns also form.</p>
            <h3 class="font-bold text-lg mb-4">Snowfall in the British Isles</h3>
            <p class="mb-4">Snowfall occurs frequently in the U.K., but the quantities are typically small and it seldom persists for very long. In recent years, a trend towards milder, wetter winters has been developing, though the 2010/11, 2011/12 and 2012/13 winters seem to have bucked the trend and, indeed, represent the longest period of consecutive cold winters for more than 50 years. For its latitude, the British Isles should see far more prolonged cold weather in winter and regular snowfall. However, the Gulf Stream, a mild Atlantic Ocean current, keeps the climate several degrees warmer than regions of similar latitude in other parts of the world. As a consequence, despite the occasional incident of prolonged cold, Britain’s winters are typically not very severe.</p>
            <p class="mb-4">Some parts of the isles see little, if any, snow from year to year. The most snow-prone are the Pennines, the Scottish Highlands, the Welsh Hills and the mountains of Northern Ireland. The Scottish Highlands boasts the isles’ highest peaks and also their only winter ski resorts. For years, unreliable snowfall has threatened to close these resorts, though, having had three consecutive bumper seasons, there is now less pressure on the Scottish ski industry, which, not so long ago, was threatened with going out of existence.</p>
            <p class="mb-4">Long-term weather forecasts for the British Isles are notoriously hard to get right; however, so far, three months before the official start of the meteorological winter in December, forecasters are predicting another winter of record-breaking low temperatures. They point to sunspot and geothermal activity, and changes in the strength of the Gulf Stream as key indicators of the fact that a cold winter is in prospect. Were their predictions to be realised, then this would point to the isles undergoing a subtle climatic change and a return to more severe winters in general.</p>
        `,
      },
      questions: [
        {
          id: 'q3-27-31',
          type: 'MatchingTable',
          prompt: 'Questions 27-31: Match the snowfall types with the correct description.',
          table: {
            statements: [
                'Often referred to as windstorms.',
                'Occur in mountainous areas.',
                'Is generated by narrow bands of water.',
                'Brings high winds and heavy rain.',
                'Occurs when a cold front passes over a large water mass.'
            ],
            options: ['Extratropical Cyclones', 'Lake-effect Snow', 'Mountain-induced Snowfall'],
          },
          answer: ['Extratropical Cyclones', 'Mountain-induced Snowfall', 'Lake-effect Snow', 'Extratropical Cyclones', 'Lake-effect Snow'],
          rationale: 'Based on the descriptions provided in the "Types of Snowfall" section.'
        },
        {
          id: 'q3-32',
          type: 'True/False/Not Given',
          prompt: 'Question 32: Extratropical cyclones are also known as windstorms in Europe.',
          answer: 'True',
          rationale: 'The passage states, "Extratropical cyclones... are often referred to as windstorms in Europe."'
        },
        {
          id: 'q3-33',
          type: 'True/False/Not Given',
          prompt: 'Question 33: Lake-effect snow only happens near lakes.',
          answer: 'False',
          rationale: 'The passage says, "all narrow bands of water may generate it."'
        },
        {
          id: 'q3-34',
          type: 'True/False/Not Given',
          prompt: 'Question 34: Snow crystals are white.',
          answer: 'False',
          rationale: 'The passage explains that ice crystals are actually transparent but appear white due to light scattering.'
        },
        {
          id: 'q3-35',
          type: 'True/False/Not Given',
          prompt: 'Question 35: Snowfall in the U.K. is usually heavy.',
          answer: 'False',
          rationale: 'The passage states, "the quantities are typically small and it seldom persists for very long."'
        },
        {
            id: 'q3-36-40',
            type: 'Fill-in-the-blanks',
            prompt: 'Questions 36-40: Complete the sentences below. Choose NO MORE THAN THREE WORDS from the passage for each answer.',
            passage: `
              <p class="mb-2">The band of precipitation associated with the (36) of an extratropical cyclone is often extensive.</p>
              <p class="mb-2">Warm moist air condenses to form (37) clouds during lake-effect snow.</p>
              <p class="mb-2">For snow crystals to form, an (38) is sometimes needed.</p>
              <p class="mb-2">Ice crystals appear white because of (39) of light.</p>
              <p class="mb-2">Between -3 and -8 degrees Celsius, snowflakes form shapes like (40).</p>
            `,
            answer: ['warm front', 'vertically oriented', 'aerosol particle', 'diffuse reflection', 'needles or prisms'],
            rationale: 'Answers are taken directly from the passage as per the word limit.'
          }
      ],
    },
  ],
};

    