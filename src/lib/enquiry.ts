import { daysFromNow, prettyDate } from './dates';

export type EnquiryType = 'order' | 'cake' | 'question';

export interface EnquiryForm {
  name: string;
  email: string;
  phone: string;
  date: string;
  slot: string;
  guests: string;
  message: string;
}

export const emptyForm: EnquiryForm = { name: '', email: '', phone: '', date: '', slot: '', guests: '', message: '' };

export const slots = ['8:00 – 10:00 am', '10:00 am – 12:00 pm', '12:00 – 2:00 pm'];

export type Errors = Partial<Record<keyof EnquiryForm | 'basket', string>>;

interface Context {
  basketEmpty: boolean;
  /** Days of notice the order needs. */
  notice: number;
  now?: Date;
}

export function validate(type: EnquiryType, form: EnquiryForm, { basketEmpty, notice, now }: Context): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = 'Please enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Please enter an email address like name@example.com.';

  if (type !== 'question') {
    const earliest = daysFromNow(notice, now);
    if (!form.date) errors.date = 'Please choose a date.';
    else if (form.date < earliest) errors.date = `We need more notice for this. The earliest date is ${prettyDate(earliest)}.`;
    else if (new Date(`${form.date}T12:00`).getDay() === 1) errors.date = 'We are closed on Mondays. Please choose another day.';
  }
  if (type === 'order') {
    if (basketEmpty) errors.basket = 'Your order is empty. Add something from the menu first.';
    if (!form.slot) errors.slot = 'Please choose a collection time.';
  }
  if (type === 'cake' && !(Number(form.guests) >= 1)) errors.guests = 'Please enter roughly how many guests.';
  if (type !== 'order' && form.message.trim().length < 10) errors.message = 'Please tell us a little more.';
  return errors;
}
