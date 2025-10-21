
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
        imageId: 'gentle-giant-and-pint-sized-bully',
        content: `
          <p class="mb-4">Though a giant - more horse than dog, some say - the Irish Wolfhound, towering over his canine brethren, makes a surprisingly good pet. Hard as it may be to imagine how a hound bred for wolf-hunting, with muscular limbs, a swift turn of pace, the eyesight of an eagle, the stature of a thoroughbred, primed for, and indeed employed in, battle many times for war-hungry Celtic lords of yore, could possibly cut the mustard as a domestic pet, trust me: looks can be deceiving. In fact, despite his size and reputation, the wolfhound is becoming an increasingly popular pet choice for many families up and down the country.</p>
          <p class="mb-4">Why? Well, there is a number of very good reasons. Firstly, the wolfhound is of above-average intelligence, and, therefore, responds very well to obedience training (provided the training is done from an early age, otherwise the animal’s strong prey drive may hinder development in this area). Secondly, he is very good-natured; despite the hound’s reputation as a fierce, battle-hardened animal, he is, in fact, very calm and even-tempered. Thirdly, the Irish Wolfhound is a very social animal and does well with young children. He views himself as a member of the family and so will be fiercely protective of all his ‘siblings’ and will not intentionally let any of them get in harm’s way, though his considerable frame and slight clumsiness can lead to collisions if the little members of the household don’t watch where they are going.</p>
          <p class="mb-4">Though the Irish Wolfhound makes an adequate guard dog, he is, surprisingly perhaps, not terribly strong in this department. The hound tends to be aloof with strangers rather than aggressive towards them, and he may not, at least initially, bark at intruders, therefore scoring low in the watchdog department as well by failing to sound the alarm or alert the other members of the household to danger in good time. If he is provoked, however, or if a member of his ‘pack’ is threatened, his primeval instincts kick in. When that happens, intruders better look out!</p>
          <p class="mb-4">He is a very needy pet and a large enclosed backyard is a must-have for any prospective owner because though he is easily house-trained, it is simply not fair to keep a dog of his size cooped up inside all day. His appetite is huge and this is one of the practicalities to consider before buying a Wolfhound - can you afford him? His large appetite also means that regular exercise is essential in order for him to remain healthy and at a reasonably good weight. Five-minute walks to the corner shop will not do; this animal needs proper exercise and should be taken out for between one and two hours each day. Another practicality, and also a factor that influences cost (the cost of clean-up), is his tendency to shed. Irish Wolfhounds shed a lot of fur and dog hair will likely be deposited all over the house in vast quantities. If all this is bearable and if you still want a cuddly, affectionate giant anyway, then go for it! The Irish Wolfhound will provide you with many years of loyalty and friendship.</p>
          <p class="mb-4">The truth, though, is that not everyone has the space to accommodate such a beast. And, indeed, others would struggle to find the time to devote to this needy creature. The alternative, perhaps, is the comparably tiny little West Highland White Terrier. The Highland and the Wolfhound have one very important thing in common; they are both fantastic with kids. It is here, though, that the similarity ends. The Highland sheds virtually no hair at all, so you won't be cleaning up after him all the time. He also loves to make noise, making him the perfect watchdog and quick to alert you when anything suspicious occurs. His size limits his ability to respond meaningfully to any real threat discovered though. Compared to the Wolfhound, he is a little more of a challenge in the training department, and must be monitored carefully and shown his place in the ‘pack’, otherwise his aggressive streak may come out and take over.</p>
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
          answer: ['Irish Wolfhound', 'Irish Wolfhound', 'Irish Wolfhound', 'Irish Wolfhound', 'West Highland White Terrier'],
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
        imageId: 'scarlet-pimpernel-vatican',
        content: `
          <p class="mb-4">Born in Kiskeam in his mother's native North Cork, Hugh O'Flaherty was brought up in Killarney, where his father was the steward of a local golf club. He was the eldest of four children, and, from an early age, appeared to have a vocation for the priesthood. His fondness for the church was formed in part during his education, which began at Presentation Brothers' School in a local monastery in his home town. He later attended Waterford College, but the priesthood was always going to be his calling, so he applied to Mungret College in Limerick and was accepted into the seminary there. He was posted to Rome as a young seminarian in 1922, the year in which Mussolini came to power. While studying in Rome, he earned a degree in theology and was ordained in 1925 before going on to study there for a further two years, earning his doctorates in divinity, canon law and philosophy.</p>
          <p class="mb-4">O'Flaherty, posted at various times over the next few years in Egypt, Haiti, San Domingo and Czechoslovakia, as well as Palestine, soon proved himself a very able diplomat. His golfing skills were also noted, and he developed a number of high-profile connections in Italy through the world of golf, often playing with the likes of ex-king Alfonso of Spain and Count Ciano, Mussolini's son-in-law. These people were no doubt impressed by the golfing talents of the man, which were, considering he had been playing the game since early childhood and was a natural, by then rather impressive to say the least. O'Flaherty would come to rely on his high profile, as well as his 'high' connections in the coming years as war broke out in Europe and Italy aligned itself with Hitler's Germany and its policy of discriminating against minority groups. His connections would give him the power and influence to make a difference to the lives of thousands of innocent people when the time came, whilst his high profile made the German and Italian authorities slow to move against him.</p>
          <p class="mb-4">In the autumn of 1942, the Germans and Italians started to crack down on prominent figures they viewed as being hostile to their goals. As their policies became more and more extreme, many people started to become alarmed by fascist propaganda. The German and Italian governments were not interested in justice, they were aligned on an ideological level and started to execute their policy of ethnically cleansing Italy of the so-called 'unwanted': Jews, blacks, gypsies and so on. O'Flaherty, on the other hand, having socialised with many prominent Jews throughout his time in Italy, did not adhere to the Nazi ideology, and it was then that he started to act, protecting innocent Jews and other victims of injustice, and keeping them away from the claws of the Italian and German police, whose orders were to ship them to concentration camps.</p>
          <p class="mb-4">O'Flaherty used his old college and indeed his own official residence as hiding places for the people he was trying to protect. As the situation got more and more desperate, and the numbers of people threatened grew, he even turned to using monasteries and convents as hideouts, calling in favours from old friends in these places who, by agreeing to house the 'unwanted', were not just risking a reprimand from the fascists had they been caught but were endangering their own lives by being party to O'Flaherty's campaign. In the summer of 1943, O'Flaherty extended his efforts to include helping escaped British prisoners-of-war and shot-down allied airmen. Calling once again on his contacts, he developed a network of apartments in which to house them until their safe return to Britain could be arranged.</p>
        `,
      },
      questions: [
        {
          id: 'q2-14',
          type: 'MCQs',
          prompt: 'Question 14: This is a placeholder for question 14.',
          options: ['A', 'B', 'C', 'D'],
          answer: 'A',
          rationale: 'Placeholder rationale.'
        },
        {
          id: 'q2-15',
          type: 'MCQs',
          prompt: 'Question 15: This is a placeholder for question 15.',
          options: ['A', 'B', 'C', 'D'],
          answer: 'A',
          rationale: 'Placeholder rationale.'
        },
        {
          id: 'q2-16',
          type: 'MCQs',
          prompt: 'Question 16: This is a placeholder for question 16.',
          options: ['A', 'B', 'C', 'D'],
          answer: 'A',
          rationale: 'Placeholder rationale.'
        }
      ],
    },
    {
      id: 'part-3',
      title: 'Part 3',
      passage: {
        title: 'Reading Passage 3',
        content: '<p>This is where the content for Reading Passage 3 will go. Please provide the text.</p>',
      },
      questions: [
        {
          id: 'q3-1',
          type: 'Fill-in-the-blanks',
          prompt: 'This is a placeholder for a Part 3 ________.',
          answer: 'question',
          rationale: 'Placeholder rationale.'
        }
      ],
    },
  ],
};
