import Papa from 'papaparse';

export interface TranslationRow {
  key: string;
  zh: string;
  en: string;
}

export const loadTranslationsFromCSV = async (): Promise<{zh: any, en: any}> => {
  try {
    const response = await fetch('/locales/translations.csv');
    const csvText = await response.text();
    
    const parsed = Papa.parse<TranslationRow>(csvText, {
      header: true,
      skipEmptyLines: true,
      comments: '#'
    });
    
    const zh: any = {};
    const en: any = {};
    
    parsed.data.forEach((row) => {
      if (row.key && row.key.trim() !== '') {
        // Handle nested keys like "nav.about"
        const keys = row.key.split('.');
        
        // Set zh translation
        let zhCurrent = zh;
        for (let i = 0; i < keys.length - 1; i++) {
          if (!zhCurrent[keys[i]]) zhCurrent[keys[i]] = {};
          zhCurrent = zhCurrent[keys[i]];
        }
        zhCurrent[keys[keys.length - 1]] = row.zh || '';
        
        // Set en translation
        let enCurrent = en;
        for (let i = 0; i < keys.length - 1; i++) {
          if (!enCurrent[keys[i]]) enCurrent[keys[i]] = {};
          enCurrent = enCurrent[keys[i]];
        }
        enCurrent[keys[keys.length - 1]] = row.en || '';
      }
    });
    
    return { zh, en };
  } catch (error) {
    console.error('Error loading translations from CSV:', error);
    return { zh: {}, en: {} };
  }
};