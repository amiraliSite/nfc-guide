import a from "./sections-a.json";
import b from "./sections-b.json";

export interface Stat {
  v: string;
  u: string;
  l: string;
}

export interface SectionTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface Section {
  num: string;
  id: string;
  title: string;
  lead: string;
  paras: string[];
  bullets: string[];
  stats: Stat[];
  img: string;
  table?: SectionTable;
  tip?: string;
}

export const sections: Section[] = [...(a as Section[]), ...(b as Section[])];

export const AUTHOR = "امیرعلی محمدی";
export const AUTHOR_EN = "Amir Ali Mohammadi";
export const SITE_TITLE = "دانشنامهٔ فناوری NFC";
export const PDF_FILE = "/downloads/NFC-AmirAli-Mohammadi.pdf";
export const PPTX_FILE = "/downloads/NFC-AmirAli-Mohammadi.pptx";
