import { StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import AppText from '../texts/AppText';
import { s, vs } from 'react-native-size-matters';
import { AppColors } from '../../styles/colors';
import { taxes , shippingFees } from '../../constants/constants';
import { useTranslation } from 'react-i18next'

interface ITotalsView {
  itemsPrice: number;
  orderTotal: number;
}

const TotalsView: FC<ITotalsView> = ({ itemsPrice, orderTotal }) => {
  const { t } = useTranslation()

  return (
    <View>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>{t("itemsPrice")}:</AppText>
        <AppText style={styles.textPrice}>$ {itemsPrice}</AppText>
      </View>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>{t("taxes")}:</AppText>
        <AppText style={styles.textPrice}>$ {taxes}</AppText>
      </View>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>{t("shippingFee")}:</AppText>
        <AppText style={styles.textPrice}>$ {shippingFees}</AppText>
      </View>

      <View style={styles.separator} />

      <View style={styles.row}>
        <AppText style={styles.textTitle}>{t("orderTotal")}:</AppText>
        <AppText style={styles.textPrice}>$ {orderTotal}</AppText>
      </View>
    </View>
  );
};

export default TotalsView;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: vs(10),
  },
  textTitle: {
    fontSize: s(16),
    flex: 1,
  },
  textPrice: {
    fontSize: s(16),
    color: AppColors.primary,
  },
  separator: {
    height: 1,
    width: "100%",
    backgroundColor: AppColors.blueGray,
    marginVertical: vs(5),
  },
});