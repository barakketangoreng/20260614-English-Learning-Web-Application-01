import { MongoClient } from 'mongodb';

// Read directly from the environment variable with NO hardcoded fallback string
const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error("❌ Error: MONGODB_URI environment variable is not defined in Vercel.");
  process.exit(1);
}

const client = new MongoClient(uri);

const exercises = [
  {
    section: "1",
    instruction: "Put the verbs in brackets into the appropriate present tense.",
    questions: [
      { id: "1_1a", text: "“Why [gap] (he/leave)?”", type: "text", answer: "is he leaving" },
      { id: "1_1b", text: "“Because he [gap] (play) football at 6:30 this evening.”", type: "text", answer: "is playing" },
      { id: "1_2", text: "Dancers at the ballet school [gap] (rehearse) for the performance since last November.", type: "text", answer: "have been rehearsing" },
      { id: "1_3a", text: "You [gap] (not/really/think) I'll eat this stew!", type: "text", answer: "don't really think" },
      { id: "1_3b", text: "It [gap] (smell) awful!", type: "text", answer: "smells" },
      { id: "1_5a", text: "“Why [gap] (you/feel) Annie's forehead?”", type: "text", answer: "are you feeling" },
      { id: "1_5b", text: "“I [gap] (think) she's got a temperature.”", type: "text", answer: "think" },
      { id: "1_6", text: "The place looks like a bombshell! What [gap] (do) all day?", type: "text", answer: "have you been doing" },
      { id: "1_7a", text: "Come on John! You [gap] (know) me since high school!", type: "text", answer: "have known" },
      { id: "1_7b", text: "You [gap] (not/really/believe) I would do such a terrible thing.", type: "text", answer: "don't really believe" },
      { id: "1_8", text: "The opposition party [gap] (appear) to be making ground in the opinion polls.", type: "text", answer: "appears" },
      { id: "1_9a", text: "Randall [gap] (kick) the ball into the net", type: "text", answer: "kicks" },
      { id: "1_9b", text: "and it [gap] (be) a goal!", type: "text", answer: "is" }
    ]
  },
  {
    section: "2",
    instruction: "Fill in the blanks with have been to, have been in or have gone to in their correct form.",
    questions: [
      { id: "2_1", text: "Mrs Bates [gap] Cologne. She won't be back for at least three weeks.", type: "text", answer: "has gone to" },
      { id: "2_2", text: "Nick [gap] Wales for three years now, studying for his degree.", type: "text", answer: "has been in" },
      { id: "2_3", text: "Why don't you ask Clare about the tropics? She [gap] Thailand.", type: "text", answer: "has been to" },
      { id: "2_4", text: "He [gap] visit his father. I'm afraid you've just missed him.", type: "text", answer: "has gone to" }
    ]
  },
  {
    section: "3",
    instruction: "Put the verbs in brackets into the Present Simple or Present Continuous.",
    questions: [
      { id: "3_1", text: "Terry Poole is an engineer who [gap] (work) for an international aid organisation.", type: "text", answer: "works" },
      { id: "3_2", text: "Although he normally [gap] (work) in Indonesia,", type: "text", answer: "works" },
      { id: "3_3", text: "at present he [gap] (supervise) a project in Rwanda", type: "text", answer: "is supervising" },
      { id: "3_4", text: "which [gap] (involve) the co-ordination of local people, aid workers and engineers like himself.", type: "text", answer: "involves" },
      { id: "3_5", text: "Although he [gap] (enjoy) the experience,", type: "text", answer: "is enjoying" },
      { id: "3_6", text: "he [gap] (doubt) the project will be finished soon.", type: "text", answer: "doubts" }
    ]
  },
  {
    section: "4",
    instruction: "Put the verbs in brackets into the Present Perfect or Present Perfect Continuous.",
    questions: [
      { id: "4_1", text: "Stonehenge has been the subject of archaeological debate for many years. No one [gap] (yet/explain) satisfactorily why or how it was built...", type: "text", answer: "has yet explained" },
      { id: "4_2", text: "...although teams of experts [gap] (excavate) the site for years...", type: "text", answer: "have been excavating" },
      { id: "4_3", text: "...and a team of American scientists [gap] (recently/start) working in the area with sophisticated new equipment.", type: "text", answer: "have recently started" },
      { id: "4_4", text: "Popular theories [gap] (suggest) that Stonehenge was built as a temple,", type: "text", answer: "have suggested" },
      { id: "4_5", text: "but no one [gap] (manage) to work out how the stones were transported there.", type: "text", answer: "has managed" },
      { id: "4_6", text: "A group of students from Bangor University [gap] (discuss) the possibility of re-enacting the journey from Wales...", type: "text", answer: "have discussed" },
      { id: "4_7", text: "...where such stones are to be found, overland to Stonehenge, and sponsors [gap] (come) forward with offers of financial assistance.", type: "text", answer: "have come" },
      { id: "4_8", text: "The British Museum [gap] (also/announce) a forthcoming exhibition of artefacts from the Stonehenge period,", type: "text", answer: "has also announced" },
      { id: "4_9", text: "which they [gap] (gather) over the last five years from all over Northern Europe.", type: "text", answer: "have gathered" }
    ]
  }
];

async function run() {
  try {
    await client.connect();
    const database = client.db('english_learning');
    const collection = database.collection('exercises');
    
    // Clear old data and insert fresh copies safely
    await collection.deleteMany({});
    const result = await collection.insertMany(exercises);
    console.log(`✅ Success! ${result.insertedCount} exercise sections successfully seeded.`);
  } catch (error) {
    console.error("❌ Database seeding failed:", error);
  } finally {
    await client.close();
  }
}

run().catch(console.dir);
