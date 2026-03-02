import { useSelector } from 'react-redux';
import { selectContacts } from '../../redux/contactsSlice';
import { selectNameFilter } from '../../redux/filtersSlice';
import Contact from '../Contact/Contact';
import styles from './ContactList.module.css';

const ContactList = () => {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectNameFilter);

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  if (contacts.length === 0) {
    return <p className={styles.empty}>No contacts yet. Add your first one!</p>;
  }

  if (filtered.length === 0) {
    return <p className={styles.empty}>No contacts match your search.</p>;
  }

  return (
    <ul className={styles.list}>
      {filtered.map(contact => (
        <Contact key={contact.id} contact={contact} />
      ))}
    </ul>
  );
};

export default ContactList;
