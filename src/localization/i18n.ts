import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import en from "./en.json"
import fr from "./fr.json"
import ar from "./ar.json"
import es from "./es.json"
import it from "./it.json"
import hi from "./hi.json"
import ru from "./ru.json"
import zh from "./zh.json"
import AsyncStorage from "@react-native-async-storage/async-storage";

const LANGUAGES = {
  en: { translation: en },
  fr: { translation: fr },
  ar: { translation: ar },
  es: { translation: es },
  it: { translation: it },
  hi: { translation: hi },
  ru: { translation: ru },
  zh: { translation: zh }
}

// Configuration du détecteur de langue
const languageDetector = {
  type: 'languageDetector' as const,
  async: true,
  init: () => {},
  detect: async (callback: (lang: string) => void) => {
    try {
      const savedLanguage = await AsyncStorage.getItem('LANGUAGE')
      if (savedLanguage) {
        return callback(savedLanguage)
      }
      // Fallback à l'anglais si aucune langue n'est sauvegardée
      return callback('en')
    } catch (error) {
      console.log('Error reading language', error)
      callback('en')
    }
  },
  cacheUserLanguage: async (language: string) => {
    try {
      await AsyncStorage.setItem('LANGUAGE', language)
    } catch (error) {
      console.log('Error saving language', error)
    }
  }
}

i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    resources: LANGUAGES,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    }
  })

// Pour changer la langue manuellement
export const changeLanguage = async (language: string) => {
  await i18n.changeLanguage(language)
}

export default i18n; 