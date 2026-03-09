import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function Manage({ navigation }) {
  const menuItems = [
    { title: 'Manage Tasks', icon: 'list', screen: 'ManageTasks' },
    { title: 'Manage Users', icon: 'people', screen: 'ManageUser' },
    { title: 'Custom Tasks', icon: 'create', screen: 'ManageCustomTasks' },
    { title: 'Tasks Repository', icon: 'folder', screen: 'ManageTasksRepo' },
    { title: 'Account Settings', icon: 'settings', screen: 'ManageAccount' },
    { title: 'Access Control', icon: 'lock-closed', screen: 'AccessControl' },
    { title: 'Tasks Summary', icon: 'bar-chart', screen: 'TasksSummaryReport' },
    { title: 'Test Screen', icon: 'flask', screen: 'TestScreen' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Management</Text>
        <Text style={styles.subtitle}>Administrative tools and settings</Text>
      </View>
      
      <View style={styles.menuGrid}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => navigation.navigate(item.screen)}
          >
            <View style={styles.menuIcon}>
              <Ionicons name={item.icon} size={28} color="#077eed" />
            </View>
            <Text style={styles.menuText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

export default Manage;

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
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    justifyContent: 'space-between',
  },
  menuItem: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  menuIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f7ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  menuText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});