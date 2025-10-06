import { StyleSheet, Text, View, TextProps, StyleProp, TextStyle } from 'react-native'
import { s } from 'react-native-size-matters'
import { AppColors } from '../../styles/colors';
import { AppFonts } from '../../styles/fonts';

interface AppTextProps extends TextProps{
  children: React.ReactNode;
  style?: TextStyle | TextStyle[];
  variant?: 'medium' | 'bold';
}

const AppText = ({ children, style, variant = "medium" }: AppTextProps) => {
  return (
    <Text style={[styles[variant], style]}>
      {children}
    </Text>
  )
}

export default AppText

const styles = StyleSheet.create({
  medium: {
    fontSize: s(16),
    color: AppColors.black,
    fontFamily: AppFonts.Medium
  },
  bold: {
    fontSize: s(18),
    color: AppColors.black,
    fontFamily : AppFonts.Bold
  },
})