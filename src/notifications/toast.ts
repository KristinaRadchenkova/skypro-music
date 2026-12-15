import { toast } from 'react-toastify';
import type { ToastOptions } from 'react-toastify';

const options: ToastOptions = {
  position: 'bottom-right',
  autoClose: 4000,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: false,
};

export function notifyError(message: string): void {
  toast.error(message, options);
}

export function notifySuccess(message: string): void {
  toast.success(message, options);
}

export function notifyInfo(message: string): void {
  toast.info(message, options);
}
