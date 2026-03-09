import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useContext, useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MenuProvider } from 'react-native-popup-menu';
import IconButton from './components/ui/IconButton';
import SparkleOverlay from './components/ui/SparkleOverlay';
import { GlobalStyles } from './constants/styles';
import Activity from './screens/Activity';
import CheckListDisplayScreen from './screens/CheckListDisplayScreen';
import CheckListOtherUserDisplayScreen from './screens/CheckListOtherUserDisplayScreen';
import CheckListTaskViewScreen from './screens/CheckListTaskViewScreen';
import UserTabViewScreen from './screens/UserTabViewScreen';
import StandardTaskTabViewScreen from './screens/StandardTaskTabViewScreen';
import CheckListUpdateScreen from './screens/CheckListUpdateScreen';
import CreateCustomTaskScreen from './screens/CreateCustomTaskScreen';
import CustomTaskViewScreen from './screens/CustomTaskViewScreen';
import CreateStandardTasks from './screens/CreateStandardTasks';
import TasksSummaryReport from './screens/TasksSummaryReport';
import AssignUnassignStandardTask from './screens/AssignUnassignStandardTask';
import TestScreen from './screens/TestScreen';
import AccessControl from './screens/AccessControl';
import LoginScreen from './screens/LoginScreen';
import Manage from './screens/Manage';
import ManageAccount from './screens/ManageAccount';
import ManageCustomTasks from './screens/ManageCustomTasks';
import ManageTasks from './screens/ManageTasks';
import ManageTasksRepo from './screens/ManageTasksRepo';
import ManageUser from './screens/ManageUser';
import RecentChecklistsTabView from './screens/RecentChecklistsTabView';
import UserProfileScreen from './screens/UserProfileScreen';
import AuthContextProvider, { AuthContext } from './store/auth-context';
import ChecklistContextProvider from './store/checklist-context';
import { capitalizeFirstLetter, logout } from './util/helper';
import * as Linking from 'expo-linking';
import { useNavigation } from '@react-navigation/native';
import * as Notifications from 'expo-notifications';
import CustomHeaderRight from './util/CustomHeaderRight';
import { getIcon } from './util/icon';
import Constants from 'expo-constants';
import { getAccessControls } from './util/httpAccessControl';
import { ClientStylesProvider } from './store/ClientStylesContext';
import { Dimensions } from 'react-native';
import useCachedProfileImage from './components/hooks/useCachedProfileImage';

// Get screen dimensions
const { width, height } = Dimensions.get('window');

const Stack = createNativeStackNavigator();
const BottomTabs = createBottomTabNavigator();

// Access appName from Constants
const appName = Constants.expoConfig.extra.appName || 'taskflow';

// Define your deep link configuration
const linking = {
  prefixes: [`${appName.toLowerCase()}://`],
  config: {
    screens: {
      CheckListTaskViewScreen: 'report/:reportId/task/:taskCode',
    },
  },
};

function CheckListOverview({ navigation }) {
  const authCtx = useContext(AuthContext);
  const cachedImageUri = useCachedProfileImage();

  const [allowedList, setAllowedList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAccessControls(authCtx.token);
        const accessControlsData = response.data;

        const allowedRoles = [
          ...new Set(
            accessControlsData
              .filter((config) => config.enabled && config.type === 'MANAGE')
              .flatMap((config) => config.allowedUsers),
          ),
        ];

        setAllowedList(allowedRoles);
      } catch (error) {
        console.error('Error fetching access controls:', error);
      }
    };

    fetchData();
  }, [authCtx.token]);

  const isUserAllowed = allowedList.includes(authCtx.user.userRole);

  const iconSource = getIcon(appName);

  return (
    <BottomTabs.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: GlobalStyles.colors.primary700,
        },
        headerTintColor: 'white',
        tabBarStyle: {
          backgroundColor: GlobalStyles.colors.primary700,
        },
        tabBarActiveTintColor: GlobalStyles.colors.accent500,
        tabBarInactiveTintColor: '#f0f0f0',
      }}
    >
      <BottomTabs.Screen
        name="RecentChecklistsTabView"
        options={{
          title:
            authCtx.user !== null
              ? capitalizeFirstLetter(authCtx.user.shortName) + ' Reports'
              : ' ',
          headerShown: true,
          headerTitleAlign: 'center',
          tabBarLabel: 'Recent',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="hourglass" size={size} color={color} />
          ),
          headerRight: () => (
            <CustomHeaderRight authCtx={authCtx} navigation={navigation} />
          ),
          headerLeft: (props) => (
            <Image
              source={
                cachedImageUri
                  ? { uri: cachedImageUri }
                  : require('./assets/profileImagePlaceHolder.png')
              }
              style={{
                width: 40,
                height: 40,
                borderRadius: 100,
                borderWidth: 1,
                marginLeft: 15,
              }}
            />
          ),
        }}
      >
        {() => (
          <SparkleOverlay navigation={navigation}>
            <RecentChecklistsTabView />
          </SparkleOverlay>
        )}
      </BottomTabs.Screen>
      <BottomTabs.Screen
        name="Activity"
        component={Activity}
        options={{
          title: 'Activity',
          headerShown: true,
          headerTitleAlign: 'center',
          tabBarLabel: 'Activity',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="basketball" size={size} color={color} />
          ),
          headerRight: () => (
            <CustomHeaderRight authCtx={authCtx} navigation={navigation} />
          ),
          headerLeft: () => (
            <Image
              source={iconSource}
              style={{
                width: 40,
                height: 40,
                borderRadius: 100,
                borderWidth: 1,
                marginLeft: 15,
              }}
            />
          ),
        }}
      />
      {authCtx.user !== null && isUserAllowed && (
        <BottomTabs.Screen
          name="Manage"
          component={Manage}
          options={{
            title: 'Manage',
            headerShown: true,
            headerTitleAlign: 'center',
            tabBarLabel: 'Manage',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="construct-outline" size={size} color={color} />
            ),
            headerRight: () => (
              <CustomHeaderRight authCtx={authCtx} navigation={navigation} />
            ),
            headerLeft: () => (
              <Image
                source={iconSource}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 100,
                  borderWidth: 1,
                  marginLeft: 15,
                }}
              />
            ),
          }}
        />
      )}
      <BottomTabs.Screen
        name="UserProfileScreen"
        component={UserProfileScreen}
        options={{
          title: 'User Profile',
          headerShown: true,
          headerTitleAlign: 'center',
          tabBarLabel: 'User',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
          headerRight: () => (
            <CustomHeaderRight authCtx={authCtx} navigation={navigation} />
          ),
          headerLeft: () => (
            <Image
              source={iconSource}
              style={{
                width: 40,
                height: 40,
                borderRadius: 100,
                borderWidth: 1,
                marginLeft: 15,
              }}
            />
          ),
        }}
      />
    </BottomTabs.Navigator>
  );
}

function AuthStack() {
  const appName = Constants.expoConfig.extra.appName || 'taskflow';
  const businessTitle = Constants.expoConfig.extra.businessTitle || 'TaskFlow';
  const iconSource = getIcon(appName);

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: GlobalStyles.colors.primary700,
        },
        headerTintColor: 'white',
        contentStyle: { backgroundColor: GlobalStyles.colors.loginBackground },
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{
          headerTitle: () =>
            businessTitle ? (
              <Text style={{ color: 'white', fontSize: 18 }}>
                {businessTitle}
              </Text>
            ) : (
              <Image
                source={iconSource}
                style={{
                  width: width * 0.5,
                  height: height * 0.1,
                  resizeMode: 'contain',
                }}
              />
            ),
          headerTitleAlign: 'center',
          headerLeft: businessTitle
            ? () => (
                <Image
                  source={iconSource}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 100,
                    borderWidth: 1,
                    marginLeft: 15,
                  }}
                />
              )
            : null,
        }}
      />
    </Stack.Navigator>
  );
}

function AuthenticatedStack() {
  const authCtx = useContext(AuthContext);
  const navigation = useNavigation();
  const BACKGROUND_NOTIFICATION_TASK = 'BACKGROUND-NOTIFICATION-TASK';

  const appName = Constants.expoConfig.extra.appName || 'taskflow';

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });

  useEffect(() => {
    // register task to run whenever is received while the app is in the background
    Notifications.registerTaskAsync(BACKGROUND_NOTIFICATION_TASK);

    // listener triggered whenever a notification is received while the app is in the foreground
    const foregroundReceivedNotificationSubscription =
      Notifications.addNotificationReceivedListener((notification) => {
        // console.log(
        //   "addNotificationReceivedListener fore:",
        //   JSON.stringify(notification)
        // );
        // handleNewNotification(notification.request.trigger.remoteMessage);
      });

    const receivedResponseListenerSubscription =
      Notifications.addNotificationResponseReceivedListener((notification) => {
        // console.log(
        //   "addNotificationResponseReceivedListener bck:",
        //   JSON.stringify(notification)
        // );
        const { data, title } = notification.notification.request.content;
        console.log('push notification data:', data);

        if (data.deepLink) {
          // Extract the URL from the notification data
          const url = data.deepLink;

          // Handle the URL
          handleDeepLink({ url, title });
        }
      });

    return () => {
      // cleanup the listener and task registry
      foregroundReceivedNotificationSubscription.remove();
      receivedResponseListenerSubscription.remove();
      Notifications.unregisterTaskAsync(BACKGROUND_NOTIFICATION_TASK);
      console.log('cleanup invoked');
    };
  }, []);

  const getCommonOptions = (
    title,
    authCtx,
    navigation,
    customHeaderRight = true,
  ) => ({
    title,
    headerShown: true,
    headerTitleAlign: 'center',
    tabBarLabel: title,
    headerRight: customHeaderRight
      ? () => <CustomHeaderRight authCtx={authCtx} navigation={navigation} />
      : ({ tintColor }) => (
          <TouchableOpacity
            onPress={() => logout(authCtx)}
            style={{ paddingRight: 20 }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="exit" size={35} color={tintColor} />
          </TouchableOpacity>
        ),
    headerLeft: () => (
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        style={{ marginLeft: 15 }}
      >
        <Ionicons name="arrow-back" size={35} color="white" />
      </TouchableOpacity>
    ),
  });

  const handleDeepLink = (event) => {
    const { url, title } = event;
    console.log('PN url:', url);
    console.log('event:', event);

    const appName = Constants.expoConfig.extra.appName || 'taskflow';

    const regex = new RegExp(
      `${appName}:\\/\\/report\\/([^\\/]+)\\/task\\/([^\\/]+)`,
    );

    const match = regex.exec(url);

    if (match) {
      const reportId = match[1];
      const taskCode = match[2];

      console.log('Report ID:', reportId);
      console.log('Task Code:', taskCode);

      if (reportId) {
        // Navigate to the ViewReport screen
        navigation.navigate('CheckListTaskViewScreen', {
          taskCode: taskCode,
          reportId: reportId,
          title,
        });
      }
    } else {
      console.error('Invalid deep link format');
    }
  };

  return (
    <ChecklistContextProvider>
      {
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: GlobalStyles.colors.primary700,
            },
            headerTintColor: 'white',
            headerTitleAlign: 'center',
          }}
        >
          <Stack.Screen
            name="Overview"
            component={CheckListOverview}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="CheckListDisplayScreen"
            component={CheckListDisplayScreen}
          />
          <Stack.Screen
            name="CheckListOtherUserDisplayScreen"
            component={CheckListOtherUserDisplayScreen}
          />
          <Stack.Screen
            name="CheckListUpdateScreen"
            component={CheckListUpdateScreen}
            options={({ tintColor }) =>
              getCommonOptions('Update Task', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="CheckListTaskViewScreen"
            component={CheckListTaskViewScreen}
            options={{
              title: 'View Task',
              headerRight: ({ tintColor }) => (
                <IconButton
                  icon="exit"
                  color={tintColor}
                  size={35}
                  onPress={() => {
                    logout(authCtx);
                  }}
                />
              ),
            }}
          />
          <Stack.Screen
            name="CreateStandardTasks"
            component={CreateStandardTasks}
            options={({ tintColor }) =>
              getCommonOptions('Create Standard Task', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="StandardTaskTabViewScreen"
            component={StandardTaskTabViewScreen}
            options={({ tintColor }) =>
              getCommonOptions('Manage Standard Task', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="UserTabViewScreen"
            component={UserTabViewScreen}
            options={({ tintColor }) =>
              getCommonOptions('Manage User', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="CreateCustomTask"
            component={CreateCustomTaskScreen}
            options={({ tintColor }) =>
              getCommonOptions('Create Custom Task', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="CustomTaskViewScreen"
            component={CustomTaskViewScreen}
            options={({ tintColor }) =>
              getCommonOptions('View Custom Task', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="AssignUnassignStandardTask"
            component={AssignUnassignStandardTask}
          />
          <Stack.Screen
            name="ManageCustomTasks"
            component={ManageCustomTasks}
            options={({ tintColor }) =>
              getCommonOptions('View Custom Tasks', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="ManageTasks"
            component={ManageTasks}
            options={({ tintColor }) =>
              getCommonOptions('View All Tasks', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="ManageUser"
            component={ManageUser}
            options={({ tintColor }) =>
              getCommonOptions('Manage User', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="ManageTasksRepo"
            component={ManageTasksRepo}
            options={({ tintColor }) =>
              getCommonOptions('Manage Tasks Repo', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="ManageAccount"
            component={ManageAccount}
            options={({ tintColor }) =>
              getCommonOptions('Manage Account', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="TasksSummaryReport"
            component={TasksSummaryReport}
            options={({ tintColor }) =>
              getCommonOptions('Tasks Status', authCtx, navigation, false)
            }
          />
          <Stack.Screen
            name="AccessControl"
            component={AccessControl}
            options={({ tintColor }) =>
              getCommonOptions('Access Control', authCtx, navigation)
            }
          />
          <Stack.Screen
            name="TestScreen"
            component={TestScreen}
            options={({ tintColor }) =>
              getCommonOptions('Test Screen', authCtx, navigation)
            }
            initialParams={{ appName }}
          />
        </Stack.Navigator>
      }
    </ChecklistContextProvider>
  );
}

function Navigation() {
  const authCtx = useContext(AuthContext);

  return (
    <NavigationContainer linking={linking}>
      {!authCtx.isAuthenticated && <AuthStack />}
      {authCtx.isAuthenticated && <AuthenticatedStack />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ClientStylesProvider>
      <MenuProvider>
        <StatusBar style="light" />
        <AuthContextProvider>
          <Navigation />
        </AuthContextProvider>
      </MenuProvider>
    </ClientStylesProvider>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    position: 'absolute',
  },
});
