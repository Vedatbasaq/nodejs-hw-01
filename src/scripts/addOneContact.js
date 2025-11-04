import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

const addOneContact = async () => {
  try {
    const existingContacts = await readContacts();

    const newContact = createFakeContact();

    const allContacts = [...existingContacts, newContact];

    await writeContacts(allContacts);

    console.log('Successfully added one new contact.');
    console.log(`Total contacts: ${allContacts.length}`);
  } catch (error) {
    console.error('Error adding one contact:', error);
  }
};

addOneContact();
