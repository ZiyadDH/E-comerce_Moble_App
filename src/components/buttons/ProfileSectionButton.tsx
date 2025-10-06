import { StyleSheet, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'
import { AppColors } from '../../styles/colors'
import { AppFonts } from '../../styles/fonts'
import { MaterialIcons } from '@expo/vector-icons'
import AppText from '../texts/AppText'

interface ProfileSectionButtonProps {
  onPress: () => void;
  title: string;
}

const ProfileSectionButton: React.FC<ProfileSectionButtonProps> = ({ onPress, title }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.textContainer}>
        <AppText style={styles.textTitle}>{title}</AppText>
      </View>
      
      <MaterialIcons 
        name="arrow-forward-ios" 
        size={s(14)} 
        color={AppColors.medGray}
      />
    </TouchableOpacity>
  );
}

export default ProfileSectionButton

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderBottomColor: AppColors.lightGray,
    borderBottomWidth: 1, 
    paddingBottom: vs(10),
    marginTop: vs(14),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between" // Ajouté pour espacer le texte et l'icône
  },
  textTitle: {
    fontSize: s(16),
    fontFamily: AppFonts.Medium,
    color: AppColors.primary
  },
  textContainer: {
    flex: 5,
    justifyContent: "flex-start",
    alignItems: "flex-start", 
    marginHorizontal: s(0) 
  }
})