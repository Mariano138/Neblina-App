import { format } from 'date-fns';
import { parseStoredDate } from './dateUtils';

export const FormatDate = (date: string | Date) => format(parseStoredDate(date), 'dd MMM HH:mm');
