import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ActionSheet ,{ SheetManager } from 'react-native-actions-sheet'
import AppText from '../texts/AppText'
import AppButton from '../buttons/AppButton'
import { s, vs } from 'react-native-size-matters'
import RadioWithTitle from '../inputs/RadioWithTitle'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import i18n from '../../localization/i18n'
import { languagesArr } from '../../localization/languagesList'
const LanguageBottomSheet = () => {
  const {t} = useTranslation()
  
   const [selectedLang, setSelectedLang] = useState(i18n.language)
      const onLanguagePress = (code: string) => {
    setSelectedLang(code)
  } 

  const handleConfirm = () => {
    SheetManager.hide("LANG_SHEET")
    i18n.changeLanguage(selectedLang)
  }
  return (
    <ActionSheet id='LANG_SHEET'>
      <View style={styles.container}>

      <AppText style={{marginBottom: vs(20), textAlign:"center"}}>{t("ChangeLanguage")}</AppText>

           {
        languagesArr.map((lang) => (
          <RadioWithTitle key={lang.code} title={lang.label} selected={selectedLang === lang.code} onPress={() => onLanguagePress(lang.code)}/>
        ))
      }

      <AppButton title={t("confirm")} onPress={handleConfirm}/>

      </View>
    </ActionSheet>
  )
}

export default LanguageBottomSheet

const styles = StyleSheet.create({
  container:{
    padding: s(16)
  }
})