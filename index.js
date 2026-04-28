import fs from "fs"
import axios from "axios";
const FILE = './users/index.json';

const readUsers = () => {
  if (!fs.existsSync(FILE)) return [];
  return JSON.parse(fs.readFileSync(FILE, 'utf8'));
};

const addNewUsers = (newUsers) => {
  const existing = readUsers();

  const all = [
    ...new Map(
      [...existing, ...newUsers].map(user => [user.id, user])
    ).values()
  ];

  fs.writeFileSync(FILE, JSON.stringify(all, null, 2));
  console.log(`Saved ${newUsers.length} new users. Total: ${all.length}`);
};

let PAGE = 105


const getByPage = async (page) => {
  try {
    const response = await axios.get(
      "https://api-prod.grip.events/1/container/9429/search/extension/127060",
      {
        params: {
          order: "asc",
          page,
          sort: "group",
        },
        headers: {
          "X-Authorization": "95a430e2-aa0e-47e0-b4f1-2bd03430bba7",
        },
      }
    );

    if (response?.data?.data.length > 0) {
      console.log('page data', response?.data?.data.length);

      console.log('page', page);

      PAGE = PAGE + 1
      addNewUsers(response?.data?.data)
    } else {
      PAGE = null
    }
    return response.data;
  } catch (error) {
    PAGE = null
    console.error("Failed to fetch page:", error.message);
    throw error;
  }
}


while (PAGE) {
  await getByPage(PAGE)
  new Promise((resolve) => {
    setTimeout(() => {
      resolve('')
    }, 25000)
  })
}

