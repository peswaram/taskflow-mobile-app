import { View, Text, StyleSheet, ScrollView } from 'react-native';

function RecentChecklistsTabView() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recent Checklists</Text>
        <Text style={styles.subtitle}>Your recent task reports</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Daily Safety Inspection</Text>
        <Text style={styles.cardDate}>Today, 10:30 AM</Text>
        <Text style={styles.cardStatus}>Completed</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Equipment Maintenance</Text>
        <Text style={styles.cardDate}>Yesterday, 2:15 PM</Text>
        <Text style={styles.cardStatus}>In Progress</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quality Control Check</Text>
        <Text style={styles.cardDate}>Mar 6, 9:45 AM</Text>
        <Text style={styles.cardStatus}>Completed</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Site Safety Audit</Text>
        <Text style={styles.cardDate}>Mar 5, 11:20 AM</Text>
        <Text style={styles.cardStatus}>Pending Review</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Weekly Inventory</Text>
        <Text style={styles.cardDate}>Mar 4, 3:30 PM</Text>
        <Text style={styles.cardStatus}>Completed</Text>
      </View>
    </ScrollView>
  );
}

export default RecentChecklistsTabView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  cardDate: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  cardStatus: {
    fontSize: 14,
    color: '#077eed',
    marginTop: 8,
    fontWeight: '500',
  },
});