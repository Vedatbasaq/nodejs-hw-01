import { readContacts } from '../utils/readContacts.js';
const getAllContacts = async () => {
  try {
    const contacts = await readContacts();
    console.log('All Contacts:', contacts);
    return contacts;
  } catch (error) {
    console.error('Error getting all contacts:', error);
  }
};

getAllContacts();
