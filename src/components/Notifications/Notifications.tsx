import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import styles from './Notifications.module.css';

const AUTO_CLOSE_MS = 4000;

export default function Notifications() {
  return (
    <ToastContainer
      position="bottom-right"
      autoClose={AUTO_CLOSE_MS}
      newestOnTop={false}
      closeOnClick
      pauseOnHover
      draggable={false}
      hideProgressBar={false}
      className={styles.container}
      toastClassName={styles.toast}
      progressClassName={styles.progress}
      icon={false}
      limit={3}
    />
  );
}
