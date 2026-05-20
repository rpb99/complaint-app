import { TextChangeParams } from '@/domains/input.types';
import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

interface TextFieldProps {
  label: string;
  isMultiline?: boolean;
  name: string;
  value: string;
  onChange: ({ name, value }: TextChangeParams) => void;
  secureTextEntry?: boolean;
}

const TextField = ({
  label = 'Label',
  isMultiline = false,
  name,
  value,
  onChange,
  secureTextEntry = false,
  ...rest
}: TextFieldProps) => {
  const handleChange = (value: string) => {
    onChange({ name, value });
  };

  return (
    <View>
      <Text style={styles.textInput}>{label}</Text>
      <TextInput
        style={styles.input}
        multiline={isMultiline}
        numberOfLines={4}
        onChangeText={handleChange}
        value={value}
        secureTextEntry={secureTextEntry}
        {...rest}
      />
    </View>
  );
};

export default TextField;

const styles = StyleSheet.create({
  textInput: {
    color: 'gray',
    marginBottom: 5,
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 10,
  },
});
