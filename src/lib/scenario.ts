import source from '../../docs/case-study/Unternehmensprofil-v0.2.md?raw';
import { company } from './company';
import { readProfile } from './profile.mjs';

export const scenario = readProfile(source, company);
