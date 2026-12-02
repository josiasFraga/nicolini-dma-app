import React, { memo } from 'react';
import { View, Text } from 'react-native';
import { Button, Input } from 'react-native-elements';

import PickerSearchableMercadoriasPadaria from '@components/Forms/Fields/PickerSearchableMercadoriasPadaria';
import COLORS from '@constants/colors';
import formatKgInput from '@helpers/formatKgInput';

/* -------- linha reutilizável (Saída / Entrada) -------- */
const LineItem = memo(({ idx, label, formik }) => {
  const fieldKg = `${idx}.kg`;
  const fieldGood = `${idx}.goodCode`;

  return (
    <View
      style={{
        backgroundColor: '#f7f7f7',
        padding: 15,
        marginTop: idx ? 15 : 0,
        width: '100%',
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#444' }}>
        {label}
      </Text>

      {/* Picker de mercadorias */}
      <PickerSearchableMercadoriasPadaria
        value={formik.values[idx].goodCode}
        setValue={(fn) =>
          formik.setFieldValue(fieldGood, fn(formik.values[idx].goodCode))
        }
      />

      {/* Quantidade em Kg */}
      <Input
        label="Quantidade em Kg"
        value={formik.values[idx].kg}
        onChangeText={(txt) => {
          const formatted = formatKgInput(txt);
          if (formatted !== null) {
            formik.setFieldValue(fieldKg, formatted);
          }
        }}
        onBlur={() => formik.setFieldTouched(fieldKg)}
        errorMessage={formik.touched[idx]?.kg && formik.errors[idx]?.kg}
        keyboardType="decimal-pad"
        placeholder="Informe o valor em Kg"
        placeholderTextColor={COLORS.quaternary}
      />
    </View>
  );
});

/* ---------------- componente principal ---------------- */
export default function FormReadOutcomesIncomes({ formik }) {
  return (
    <>
      <LineItem idx={0} label="Saída" formik={formik} />
      <LineItem idx={1} label="Entrada" formik={formik} />
      <View style={{width: '100%'}}>
        <Button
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
