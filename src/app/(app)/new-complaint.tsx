import TextField from '@/components/atoms/text-field';
import { TextChangeParams } from '@/domains/input.types';
import useComplaintStore, { Complaint } from '@/hooks/use-complaint-store';
import { Button } from '@react-navigation/elements';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ToastManager, { Toast } from 'toastify-react-native';

const initialForm = {
  subject: '',
  description: '',
};

const NewComplaintScreen = () => {
  const { addComplaint } = useComplaintStore() as {
    addComplaint: (complaint: Omit<Complaint, 'id' | 'status'>) => void;
  };
  const [form, setForm] = useState(initialForm);
  const router = useRouter();

  const handleChange = ({ name, value }: TextChangeParams) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    if (!form.subject || !form.description) {
      Toast.error('Please fill in all fields');
      return;
    }

    setForm(initialForm);
    Toast.success('Complaint submitted successfully');
    addComplaint(form);
    router.replace('/(app)');
  };

  return (
    <View style={styles.container}>
      <TextField
        label="Subject"
        name="subject"
        value={form.subject}
        onChange={handleChange}
      />
      <TextField
        label="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
        isMultiline
      />

      <Button onPress={handleSubmit}>Submit Complaint</Button>
      <ToastManager />
    </View>
  );
};

export default NewComplaintScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 20,
  },
});
