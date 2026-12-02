import React from 'react';
import { Input, Button } from 'react-native-elements';
import { View } from 'react-native';
import COLORS from '@constants/colors';
import GlobalStyle from '@styles/global';
import formatKgInput from '@helpers/formatKgInput';

export default function FormReadIncomes(props) {

  const formik = props.formik;

  const handleDecimalInputChange = (name, value) => {
    const formattedValue = formatKgInput(value);
    if (formattedValue !== null) {
      formik.setFieldValue(name, formattedValue);
    }
  };

  const toggleSign = () => {
    const fieldsToToggle = ['primeMeatKg', 'secondMeatKg', 'boneAndSkinKg', 'boneDiscardKg']; // Add all the field names you want to toggle
    fieldsToToggle.forEach((field) => {
      const value = formik.values[field];
      if (value && value !== '0') {
        if (value.startsWith('-')) {
          formik.setFieldValue(field, value.slice(1));
        } else {
          formik.setFieldValue(field, '-' + value);
        }
      }
    });
  };

  return (
    <>
        <Input
            label="Recorte de Primeira"
            onChangeText={(text) => handleDecimalInputChange('primeMeatKg', text)}
            onBlur={formik.handleBlur('primeMeatKg')}
            value={formik.values.primeMeatKg}
            errorMessage={formik.touched.primeMeatKg && formik.errors.primeMeatKg}
            keyboardType="decimal-pad"
            autoCapitalize="none"
            placeholder='informe o valor em KG'
            placeholderTextColor={COLORS.quaternary}
        />
        <Input
            label="Recorte de Segunda"
            onChangeText={(text) => handleDecimalInputChange('secondMeatKg', text)}
            onBlur={formik.handleBlur('secondMeatKg')}
            value={formik.values.secondMeatKg}
            errorMessage={formik.touched.secondMeatKg && formik.errors.secondMeatKg}
            keyboardType="decimal-pad"
            autoCapitalize="none"
            placeholder='informe o valor em KG'
            placeholderTextColor={COLORS.quaternary}
        />
        <Input
            label="Osso e Pelanca"
            onChangeText={(text) => handleDecimalInputChange('boneAndSkinKg', text)}
            onBlur={formik.handleBlur('boneAndSkinKg')}
            value={formik.values.boneAndSkinKg}
            errorMessage={formik.touched.boneAndSkinKg && formik.errors.boneAndSkinKg}
            keyboardType="decimal-pad"
            autoCapitalize="none"
            placeholder='informe o valor em KG'
            placeholderTextColor={COLORS.quaternary}
        />
        <Input
            label="Osso a Descarte"
            onChangeText={(text) => handleDecimalInputChange('boneDiscardKg', text)}
            onBlur={formik.handleBlur('boneDiscardKg')}
            value={formik.values.boneDiscardKg}
            errorMessage={formik.touched.boneDiscardKg && formik.errors.boneDiscardKg}
            keyboardType="decimal-pad"
            autoCapitalize="none"
            placeholder='informe o valor em KG'
            placeholderTextColor={COLORS.quaternary}
        />
        <View style={GlobalStyle.row}>
          <Button
              containerStyle={{marginRight: 15, width: 35}}
              titleStyle={{}}
              buttonStyle={{borderRadius: 10, paddingVertical: 10, backgroundColor: 'red'}}
              title="-"
              onPress={toggleSign}
              disabled={formik.isSubmitting}
              loading={formik.isSubmitting}
          />
          <Button
              containerStyle={{flex: 1}}
              titleStyle={{}}
              buttonStyle={{borderRadius: 10, paddingVertical: 10, backgroundColor: 'green', marginBottom: 15}}
              title="Confirmar"
              onPress={formik.handleSubmit}
              disabled={formik.isSubmitting}
              loading={formik.isSubmitting}
          />
        </View>
    </>
  );
}