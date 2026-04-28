import fs from "fs"
import axios from "axios";
const FILE = './users/index.json';
const FILE_2 = './sended/index.json';

const readUsers = () => {
  if (!fs.existsSync(FILE)) return [];
  return JSON.parse(fs.readFileSync(FILE, 'utf8'));
};

const readSended = () => {
  if (!fs.existsSync(FILE_2)) return [];
  return JSON.parse(fs.readFileSync(FILE_2, 'utf8'));
};


const addNewToSended = (newUsers) => {
  const existing = readSended();
  const all = [...new Set([...existing, ...newUsers])];
  fs.writeFileSync(FILE_2, JSON.stringify(all, null, 2));
  console.log(`Saved ${newUsers.length} new users.Total: ${all.length}`);
};


const message = `Hey,

At Snoika, we built an engine that makes brands visible in AI search, boosts their sentiment score, and endorsement score. This increases organic search traffic and inbound leads in the era of ChatGPT search.

We have a stand at FU1.`

const GRIP_OUTREACH_AUTH = "9a834a9c-b5ac-4cec-90fb-92f3bbd0fe9b";

const outreach = async (user) => {
  const url = `https://api-prod.grip.events/1/container/9429/thing/user_id/match_manual/yes/to_thing/${user.id}`;
  await axios.post(
    url,
    { message },
    {
      headers: {
        "X-Authorization": GRIP_OUTREACH_AUTH,
        "Content-Type": "application/json",
      },
    }
  );
  addNewToSended([user.id]);
};




const sended = readSended()
const users = readUsers()

for (const user of users) {
  if (sended.includes(user.id)) {
    console.log('already sended');
    continue
  }
  await outreach(user);
  await new Promise((resolve) => setTimeout(resolve, 8000));
}