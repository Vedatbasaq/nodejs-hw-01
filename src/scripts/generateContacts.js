import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

const generateContacts = async (number) => {
  try {
    const existingContacts = await readContacts();

    const newContacts = [];
    for (let i = 0; i < number; i++) {
      newContacts.push(createFakeContact());
    }

    const allContacts = [...existingContacts, ...newContacts];
    await writeContacts(allContacts);
    console.log(`${number} fake contacts generated and saved to the database.`);
    console.log(`Total contacts: ${allContacts.length}`);
  } catch (error) {
    console.error('Error generating contacts:', error);
  }
};

generateContacts(5);
