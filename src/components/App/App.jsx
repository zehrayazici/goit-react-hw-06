import ContactForm from '../ContactForm/ContactForm';
import ContactList from '../ContactList/ContactList';
import SearchBox from '../SearchBox/SearchBox';
import styles from './App.module.css';

const App = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <p className={styles.subtitle}>Your personal directory</p>
      </div>

      <div className={styles.card}>
        <h2 className={styles.sectionTitle}>Add Contact</h2>
        <ContactForm />
      </div>

      <div className={styles.card}>
        <h2 className={styles.sectionTitle}>Contacts</h2>
        <SearchBox />
        <ContactList />
      </div>
    </div>
  );
};

export default App;
