import source from '../../docs/case-study/Unternehmensregister.md?raw';
import { readRegister } from './register.mjs';

export const company = readRegister(source);
export const home = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const companyUrl = home + 'company/';
