import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ComplaintItemProps {
  subject: string;
  description: string;
  status?: 'open' | 'in_progress' | 'closed';
}

const statusLabels = {
  open: 'Open',
  in_progress: 'In Progress',
  closed: 'Closed',
};

const ComplaintItem = ({
  subject,
  description,
  status,
}: ComplaintItemProps) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.titleHeader}>
        <Text style={styles.subjectText}>{subject}</Text>
        {status && (
          <View style={[styles.statusBadge]}>
            <Text style={[styles.statusText, styles[`${status}Status`]]}>
              {statusLabels[status]}
            </Text>
          </View>
        )}
      </View>
      <View>
        <Text style={styles.descText}>{description}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default ComplaintItem;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 6,
    backgroundColor: '#dff2fe',
  },
  subjectText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00a6f4',
  },
  descText: {
    fontSize: 14,
    color: '#45556c',
  },
  statusBadge: {
    padding: 8,
    borderRadius: 4,
  },
  openStatus: {
    color: '#00a63e',
  },
  in_progressStatus: {
    color: '#f0b100',
  },
  closedStatus: {
    color: '#ec003f',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  titleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
