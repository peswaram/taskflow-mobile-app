import { View, Text, StyleSheet, ScrollView } from 'react-native';

function Activity() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Activity Feed</Text>
        <Text style={styles.subtitle}>Recent activities and notifications</Text>
      </View>
      
      <View style={styles.activityCard}>
        <Text style={styles.activityTitle}>New Task Assigned</Text>
        <Text style={styles.activityText}>"Daily Safety Inspection" has been assigned to you</Text>
        <Text style={styles.activityTime}>10 minutes ago</Text>
      </View>
      
      <View style={styles.activityCard}>
        <Text style={styles.activityTitle}>Task Completed</Text>
        <Text style={styles.activityText}>You completed "Equipment Maintenance"</Text>
        <Text style={styles.activityTime}>2 hours ago</Text>
      </View>
      
      <View style={styles.activityCard}>
        <Text style={styles.activityTitle}>Reminder</Text>
        <Text style={styles.activityText}>"Weekly Inventory" is due tomorrow</Text>
        <Text style={styles.activityTime}>5 hours ago</Text>
      </View>
      
      <View style={styles.activityCard}>
        <Text style={styles.activityTitle}>Team Update</Text>
        <Text style={styles.activityText}>John Smith completed "Site Safety Audit"</Text>
        <Text style={styles.activityTime}>Yesterday, 3:45 PM</Text>
      </View>
      
      <View style={styles.activityCard}>
        <Text style={styles.activityTitle}>System Notification</Text>
        <Text style={styles.activityText}>New features available in version 1.2.0</Text>
        <Text style={styles.activityTime}>Mar 7, 9:30 AM</Text>
      </View>
    </ScrollView>
  );
}

export default Activity;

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
  activityCard: {
    backgroundColor: 'white',
    padding: 16,
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#077eed',
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  activityText: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    lineHeight: 20,
  },
  activityTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
});