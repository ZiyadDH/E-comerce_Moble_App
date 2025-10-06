import { StyleSheet, Text, View , Image, Alert,TouchableOpacity } from 'react-native'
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
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useDispatch } from "react-redux";
import { setUserData } from "../../store/reducers/userSlice";
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { SheetManager } from 'react-native-actions-sheet'
import { Platform } from 'react-native'

const SignUpScreen = () => {
  const { t } = useTranslation();

  // Déplacer le schema à l'intérieur du composant
  const schema = yup
    .object({
      userName: yup
        .string()
        .required(t("userNameRequired"))
        .min(5, t("userNameMinLength")),
      email: yup.string().email(t("invalidEmail")).required(t("emailRequired")),
      password: yup
        .string()
        .required(t("passwordRequired"))
        .min(6, t("passwordMinLength")),
    })
    .required();

  type FormData = yup.InferType<typeof schema>;

  const { control, handleSubmit } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const navigation = useNavigation();
  const dispatch = useDispatch();

  const onSignUpPress = async (data: FormData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      Alert.alert(t("userCreated"));
      navigation.navigate("MainAppBottomTabs");

      const userDataObj = {
        uid: userCredential.user.uid,
      };

      dispatch(setUserData(userDataObj));
    } catch (error: any) {
      let errorMessage = "";

      if (error.code === "auth/email-already-in-use") {
        errorMessage = t("emailAlreadyInUse");
      } else if (error.code === "auth/invalid-email") {
        errorMessage = t("invalidEmail");
      } else if (error.code === "auth/weak-password") {
        errorMessage = t("weakPassword");
      } else {
        errorMessage = t("signUpError");
      }

      showMessage({
        type: "danger",
        message: errorMessage,
      });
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
        name="userName"
        placeholder={t("userName")}
      />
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
      <AppButton
        title={t("createNewAccount")}
        onPress={handleSubmit(onSignUpPress)}
      />
      <AppButton
        title={t("goToSignIn")}
        style={styles.signInButton}
        textColor={AppColors.primary}
        onPress={() => navigation.navigate("SignInScreen")}
      />
    </AppSaveView>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: sharedPaddingHorizontal,
  },
  logo: {
    height: s(150),
    width: s(150),
    marginBottom: vs(30),
  },
  appName: {
    fontSize: s(16),
    marginBottom: vs(15),
  },
  signInButton: {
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
      })
    },
});