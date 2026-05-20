import ComplaintItem from '@/components/atoms/complaint-item';
import useComplaintStore, { Complaint } from '@/hooks/use-complaint-store';
import { Button } from '@react-navigation/elements';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const ListComplaint = () => {
  const { complaints } = useComplaintStore() as { complaints: Complaint[] };
  const router = useRouter();
  const handleSignOut = () => {
    router.replace('/sign-in');
  };

  const handleNewComplaint = () => {
    router.push('/(app)/new-complaint');
  };
  return (
    <View>
      <Button style={styles.cta} onPress={handleNewComplaint}>
        + New Complaint
      </Button>
      <View style={styles.container}>
        {complaints.map((complaint) => (
          <ComplaintItem
            key={complaint.id}
            subject={complaint.subject}
            description={complaint.description}
            status={complaint.status}
          />
        ))}
      </View>
      <Button style={styles.cta} color="red" onPress={handleSignOut}>
        Sign Out
      </Button>
    </View>
  );
};

export default ListComplaint;

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  cta: {
    margin: 12,
  },
});
