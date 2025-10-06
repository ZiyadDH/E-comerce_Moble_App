import { Alert, StyleSheet,  View } from 'react-native'
import React from 'react'
import AppSaveView from '../../components/views/AppSafeView'
import { commonStyles } from '../../styles/sharedStyles'
import { s, vs } from 'react-native-size-matters'
import { sharedPaddingHorizontal } from '../../styles/sharedStyles'
import AppButton from '../../components/buttons/AppButton'
import { AppColors } from '../../styles/colors'
import { IS_Android, IS_IOS, shippingFees, taxes } from '../../constants/constants'
import AppTextInputController from "../../components/inputs/AppTextInputController";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup"
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { addDoc, collection, doc } from "firebase/firestore";
import { db } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useNavigation } from "@react-navigation/native";
import { emptyCart } from "../../store/reducers/cartSlice";
import { useTranslation } from 'react-i18next'

const CheckoutScreen = () => {
  const { t } = useTranslation()

  // Déplacer le schema à l'intérieur du composant
  const schema = yup.object({
    fullName: yup
      .string()
      .required(t("fullNameRequired"))
      .min(3, t("fullNameMinLength")),

    phoneNumber: yup
      .string()
      .required(t("phoneNumberRequired"))
      .matches(/^[0-9]+$/, t("phoneNumberDigitsOnly"))
      .min(10, t("phoneNumberMinLength")),

    detailedAddress: yup
      .string()
      .required(t("addressRequired"))
      .min(15, t("addressMinLength"))
  }).required()

  type FormData = yup.InferType<typeof schema>

  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema)
  });
  
  const navigation = useNavigation()
  const dispatch = useDispatch()

  const {userData} = useSelector((state: RootState) => state.userSlice)
  const {items} = useSelector((state: RootState) => state.cartSlice)
  const totalProductsPricesSum = items.reduce((acc, item) => acc + item.sum, 0)
  const totalPrice = totalProductsPricesSum + taxes + shippingFees
  console.log('==================userData================');
  console.log(JSON.stringify(userData, null, 3));
  console.log('====================================');

  const saveOrder = async(formData: FormData) => {

    try {
      
      const orderBody = {
        ...formData,
        items,
        totalProductsPricesSum,
        createdAt: new Date(),
        totalPrice
      }

      const userOrderRef = collection(doc(db, "users", userData.uid), "orders");
      await addDoc(userOrderRef, orderBody)

      const ordersRef = collection(db, "orders")
      await addDoc(ordersRef, orderBody)

      showMessage({type:"success", message: t("orderPlacedSuccessfully")})
      navigation.goBack()
      console.log(formData);

      dispatch(emptyCart())

    } catch (error) {
      console.error("Error saving order:", error)
      showMessage({ type:"danger", message: t("errorHappened")})
    }

  };

  return (
    <AppSaveView>
      <View style={{ paddingHorizontal: sharedPaddingHorizontal }}>
        <View style={styles.inputsContainer}>
          <AppTextInputController
            control={control}
            name={"fullName"}
            placeholder={t("fullName")}
          />
          <AppTextInputController
            control={control}
            name={"phoneNumber"}
            placeholder={t("phoneNumber")}
          />
          <AppTextInputController
            control={control}
            name={"detailedAddress"}
            placeholder={t("detailedAddress")}
          />
        </View>
      </View>

      <View style={styles.bottomButtonContainer}>
        <AppButton title={t("confirm")} onPress={handleSubmit(saveOrder)} />
      </View>
    </AppSaveView>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  inputsContainer: {
    ...commonStyles.shadow,
    padding: s(8),
    borderRadius: s(8),
    backgroundColor: AppColors.white,
    marginTop: IS_IOS ? vs(15) : undefined,
    paddingTop: vs(15),
  },
  bottomButtonContainer: {
    paddingHorizontal: sharedPaddingHorizontal,
    position: "absolute",
    width: "100%",
    bottom: IS_Android ? vs(60) : 0,
    borderTopWidth: 1,
    borderColor: AppColors.lightGray,
    paddingTop: vs(10),
  },
});