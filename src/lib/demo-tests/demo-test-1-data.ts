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
          <p class="mb-4">Why? Well, there is a number of very good reasons. Firstly, the wolfhound is of above-average intelligence, and, therefore, responds very well to obedience training (provided the training is done from an early age, otherwise the animal’s strong prey drive may hinder development in this area). Secondly, he is very good-natured; despite the hound’s reputation as a fierce, battle-hardened animal, he is, in fact, very calm and even-tempered. Thirdly, the Irish Wolfhound is a very social animal and does well with young children. He views himself as a member of the family and so will be fiercely protective of all his ‘siblings’ and will not intentionally let any of them get in harm’s way, though his considerable frame and slight clumsiness may occasionally be a cause for concern for the more cautious parent.</p>
          <p class="mb-4">The pint-sized bully I am referring to is, of course, the Chihuahua. Rarely growing taller than 20 centimetres, it is, fair to say, a dog of diminutive stature. But do not be fooled by his size, for the Chihuahua is a dog with a big personality and a reputation for being fearless, proud and something of a rogue. He is also, it must be said, a dog that is fiercely loyal to and protective of his master. In fact, the Chihuahua is so loyal that he is often referred to as a ‘shadow dog’ because he likes to spend every waking moment in his master’s company. He will follow you from room to room, sit on your lap as you watch TV, and even accompany you to the bathroom. Woe betide the person who dares to threaten his master, for the Chihuahua, in his own inimitable way, will make his feelings known, and will not be slow to show his teeth. He may not be able to inflict much damage, but he will certainly make a lot of noise.</p>
        `,
      },
      questions: [
        {
          id: 'q1-1',
          type: 'MatchingTable',
          prompt: 'Questions 1-5: The reading passage has two sections, one about the Irish Wolfhound and one about the Chihuahua. Choose which dog each of the following statements describes.',
          table: {
            statements: [
              'Is a very good guard dog.',
              'Is not always a good choice for families with young children.',
              'Is a very energetic dog.',
              'Is a very intelligent dog.',
              'Is a very loyal dog.',
            ],
            options: ['Irish Wolfhound', 'Chihuahua'],
          },
          answer: ['Chihuahua', 'Irish Wolfhound', 'Irish Wolfhound', 'Irish Wolfhound', 'Chihuahua'],
          rationale: 'Based on the text descriptions of each dog\'s temperament and characteristics.'
        },
        {
          id: 'q1-6',
          type: 'True/False/Not Given',
          prompt: 'Question 6: Irish Wolfhounds are not good with children.',
          answer: 'False',
          rationale: 'The text states, "the Irish Wolfhound is a very social animal and does well with young children."',
        },
      ],
    },
    {
      id: 'part-2',
      title: 'Part 2',
      passage: {
        title: 'Reading Passage 2',
        content: '<p>This is where the content for Reading Passage 2 will go. Please provide the text.</p>',
      },
      questions: [
        {
          id: 'q2-1',
          type: 'MCQs',
          prompt: 'This is a placeholder for a Part 2 question.',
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
