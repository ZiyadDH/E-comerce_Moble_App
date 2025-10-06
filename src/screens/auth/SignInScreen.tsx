import { StyleSheet, Text, View , Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import AppSaveView from '../../components/views/AppSafeView'
import { sharedPaddingHorizontal } from '../../styles/sharedStyles'
import { IMAGES } from '../../constants/images-paths'
import { s, vs } from 'react-native-size-matters'
import AppText from '../../components/texts/AppText'
import AppButton from '../../components/buttons/AppButton'
import { AppColors } from '../../styles/colors'
import { useNavigation } from '@react-navigation/native'
import AppTextInputController from "../../components/inputs/AppTextInputController";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useDispatch } from "react-redux";
import { setUserData } from "../../store/reducers/userSlice";
import { useTranslation } from 'react-i18next'
import { Ionicons } from '@expo/vector-icons'
import { SheetManager } from 'react-native-actions-sheet'
import { Platform } from 'react-native'
import LanguageBottomSheet from '../../components/language/LanguageBottomSheet'

const SignInScreen = () => {
  const { t } = useTranslation()

  // 2- Créer le schema à l'intérieur du composant pour avoir accès à t()
  const schema = yup
    .object({
      email: yup
        .string()
        .email(t("invalidEmail"))
        .required(t("emailRequired")),
      password: yup
        .string()
        .required(t("passwordRequired"))
        .min(6, t("passwordMinLength")),
    })
    .required();

  // 3- Define the type
  type FormData = yup.InferType<typeof schema>;

  // 4- init the useForm hook
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const navigation = useNavigation();
  const dispatch = useDispatch()

  const onLoginPress = async (data: FormData) => {
    console.log(data);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      )
      navigation.navigate("MainAppBottomTabs")
      console.log(JSON.stringify(userCredential, null, 3));

      const userDataObj = {
        uid: userCredential.user.uid
      }

      dispatch(setUserData(userDataObj))
    } catch (error: any) {
      let errorMessage = ""
      console.log(error.code)
      if (error.code === "auth/user-not-found") {
        errorMessage = t("userNotFound")
      } else if ( error.code === "auth/invalid-credential" ) {
        errorMessage = t("wrongCredentials")
      } else {
        errorMessage = t("signInError")
      }

      showMessage({
        type: "danger",
        message: errorMessage
      })
    }
  };

  const handleLanguageChange = () => {
    SheetManager.show("LANG_SHEET")
  }

  return (
    <AppSaveView style={styles.container}>
      
      {/* Bouton de changement de langue en haut à droite */}
      <TouchableOpacity 
        style={styles.languageButton}
        onPress={handleLanguageChange}
      >
        <Ionicons name="language" size={s(24)} color={AppColors.primary} />
      </TouchableOpacity>

      <Image source={IMAGES.appLogo} style={styles.logo} />

      <AppTextInputController<FormData>
        control={control}
        name="email"
        placeholder={t("email")}
        keyboardType="email-address"
      />
      <AppTextInputController<FormData>
        control={control}
        name="password"
        placeholder={t("password")}
        secureTextEntry
      />
      <AppText style={styles.appName}>Smart E-Commerce</AppText>

      <AppButton title={t("signIn")} onPress={handleSubmit(onLoginPress)} />
      <AppButton
        title={t("signUp")}
        style={styles.registerButton}
        textColor={AppColors.primary}
        onPress={() => navigation.navigate("SignUpScreen")}
      />
      <LanguageBottomSheet />
    </AppSaveView>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: sharedPaddingHorizontal,
    paddingTop: vs(20),
  },
  logo: {
    height: s(150),
    width: s(150),
    marginBottom: vs(30),
    marginTop: vs(20),
  },
  appName: {
    fontSize: s(16),
    marginBottom: vs(15),
  },
  registerButton: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    marginTop: vs(15),
    borderColor: AppColors.primary,
  },
  languageButton: {
    position: 'absolute',
    top: vs(20),
    right: s(20),
    padding: s(10),
    borderRadius: s(20),
    backgroundColor: AppColors.white,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
});