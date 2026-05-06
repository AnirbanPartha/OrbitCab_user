import {
  Alert,
  AppState,
  LogBox,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import StackNav from './src/navigators/StackNav';
import {COLORS} from './src/themes/Themes';
import {tokenRequest} from './src/redux/reducer/AuthReducer';
import {useDispatch} from 'react-redux';
import notifee, {
  AndroidImportance,
  EventType,
  AndroidColor,
  AndroidStyle,
} from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import {
  findDriverUpdate,
  getUserDetailRequest,
} from './src/redux/reducer/ProfileReducer';
import constants from './src/utils/helpers/constants';
import {Settings} from 'react-native-fbsdk-next';
LogBox.ignoreLogs(['Warning: ...']);
LogBox.ignoreAllLogs();

const App = () => {
  const dispatch = useDispatch();
  const appState = useRef(AppState.currentState);
  const [appStateVisible, setAppStateVisible] = useState(appState.current);
  getPermission();
  useEffect(() => {
    messaging()
      .getToken()
      .then(device_token => {
        console.log('Device token: ', device_token);
      })
      .catch(err => {
        console.log(err);
      });
    setTimeout(() => {
      dispatch(tokenRequest());
    }, 3000);
  }, []);

  useEffect(() => {
    const subscribe = messaging().onMessage(async remoteMessage => {
      console.log('remoteMessage', remoteMessage);
      if (remoteMessage?.notification?.title == 'Your cab is on the way') {
        dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
      } else if (remoteMessage?.notification?.title == 'Trip Started') {
        dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
      } else if (remoteMessage?.notification?.title == 'Ride Completed') {
        dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
      } else if (remoteMessage?.notification?.title == 'Ride Canceled') {
        dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
      }
      //
      //
      // Get the message body
      // let message_body = remoteMessage.notification.body;

      // // Get the message title
      // let message_title = remoteMessage.notification.title;

      // // Get message image
      // let avatar = remoteMessage.notification.android.imageUrl;

      onDisplayNotification(remoteMessage);
    });

    return subscribe;
  }, []);

  useEffect(() => {
    Settings.setAdvertiserTrackingEnabled(true);
  }, []);

  async function onDisplayNotification(data) {
    // Request permissions (required for iOS)

    //   Create a channel (required for Android)
    const channelId = await notifee.createChannel({
      id: 'important',
      name: 'Important Notifications',
      importance: AndroidImportance.HIGH,
    });

    // Display a notification
    await notifee.displayNotification({
      title: data?.notification.title,
      body: data?.notification.body,
      data: data.data,
      android: {
        channelId,
        importance: AndroidImportance.HIGH,
      },
    });
  }

  // async function notificationListeners() {
  //   const unsubscribe = messaging().onMessage(async remoteMessage => {
  //     console.log('A new FCM message arrived!', remoteMessage);

  //     onDisplayNotification(remoteMessage);
  //     if (remoteMessage?.notification?.title == 'Your cab is on the way') {
  //       dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
  //     } else if (remoteMessage?.notification?.title == 'Trip Started') {
  //       dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
  //     } else if (remoteMessage?.notification?.title == 'Ride Completed') {
  //       dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
  //     }
  //   });

  //   messaging().onNotificationOpenedApp(remoteMessage => {
  //     console.log(
  //       'Notification caused app to open from background state:',
  //       remoteMessage,
  //     );
  //     if (remoteMessage?.notification?.title == 'Your cab is on the way') {
  //       dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
  //     } else if (remoteMessage?.notification?.title == 'Trip Started') {
  //       dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
  //     }
  //     // dispatch(getNotificationData(remoteMessage.data));

  //     //Notification caused app to open from background state:
  //     // if (!_.isEmpty(remoteMessage.data)) {
  //     //   setTimeout(() => {
  //     //     navigate('Job Datails', {
  //     //       jobsDetails: remoteMessage.data,
  //     //     });
  //     //   }, 1200);
  //     // }

  //     // navigate('Consultation');

  //     // if (!!remoteMessage?.data) {
  //     //     setTimeout(() => {
  //     //         navigate("Profile", { data: remoteMessage?.data })
  //     //     }, 1200);
  //     // }
  //   });

  //   // Check whether an initial notification is available
  //   messaging()
  //     .getInitialNotification()
  //     .then(remoteMessage => {
  //       if (remoteMessage) {
  //         if (remoteMessage?.notification?.title == 'Your cab is on the way') {
  //           dispatch(
  //             findDriverUpdate({data: remoteMessage?.notification?.body}),
  //           );
  //         } else if (remoteMessage?.notification?.title == 'Trip Started') {
  //           dispatch(
  //             findDriverUpdate({data: remoteMessage?.notification?.body}),
  //           );
  //         } else if (remoteMessage?.notification?.title == 'Ride Completed') {
  //           dispatch(
  //             findDriverUpdate({data: remoteMessage?.notification?.body}),
  //           );
  //           dispatch(getUserDetailRequest());
  //         }
  //         //Notification caused app to open from quit state:
  //         // dispatch(getNotificationData(remoteMessage.data));
  //         // setTimeout(() => {
  //         //   navigate('ServiceRequest');
  //         //   // navigate('ProductDetail', {data: remoteMessage?.data});
  //         // }, 4000);
  //         console.log(
  //           'Notification caused app to open from quit state:',
  //           remoteMessage.notification,
  //         );
  //       }
  //     });

  //   return unsubscribe;
  // }

  useEffect(() => {
    const unsubscribe = () => {
      return notifee.onForegroundEvent(({type, detail}) => {
        // if (remoteMessage?.notification?.title == 'Your cab is on the way') {
        //   dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
        // } else if (remoteMessage?.notification?.title == 'Trip Started') {
        //   dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
        // } else if (remoteMessage?.notification?.title == 'Ride Completed') {
        //   dispatch(findDriverUpdate({data: remoteMessage?.notification?.body}));
        // }
      });
    };
    unsubscribe();
  }, []);

  return (
    <>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle={'dark-content'}
        translucent
      />
      {/* <Text>dfdsg</Text> */}
      <StackNav />
    </>
  );
};
async function getPermission() {
  await notifee.requestPermission();
}
if (Text.defaultProps == null) {
  Text.defaultProps = {};
}
if (TextInput.defaultProps == null) {
  TextInput.defaultProps = {};
}
Text.defaultProps.allowFontScaling = false;
TextInput.defaultProps.allowFontScaling = false;
export default App;

const styles = StyleSheet.create({});

// import 'react-native-gesture-handler';
// import React, {useEffect} from 'react';
// import {Text, TextInput} from 'react-native';
// import {useDispatch} from 'react-redux';
// import messaging from '@react-native-firebase/messaging';

// import notifee, {
//   AndroidImportance,
//   EventType,
//   AndroidColor,
//   AndroidStyle,
// } from '@notifee/react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {MODE, TOKEN} from './src/utils/helpers/Constant';
// import Navigation from './src/navigation/Navigation';
// import {navigate} from './src/utils/helpers/RootNavigation';
// import {updateAuthToken} from './src/redux/reducer/AuthReducer';
// function App() {
//   const dispatch = useDispatch();
//   useEffect(() => {
//     getPermission();
//     checkAuthToken();
//     setTimeout(() => {}, 1500);
//   }, []);
//   function isEmpty(item) {
//     if (item == null || item == '' || item == undefined) return true;
//     return false;
//   }
//   const checkAuthToken = async () => {
//     let token = await AsyncStorage.getItem(TOKEN);
//     let mode = await AsyncStorage.getItem(MODE);
//     console.log('TOKEN: ', token);
//     dispatch(
//       updateAuthToken({authToken: isEmpty(token) ? null : token, mode: mode}),
//     );
//   };

//   useEffect(() => {
//     const unsubscribe = () => {
//       return notifee.onForegroundEvent(({type, detail}) => {
//         switch (type) {
//           case EventType.DISMISSED:
//             console.log('DISMISSED', detail);
//             notifee.cancelNotification(detail.notification.id);
//             break;
//           case EventType.PRESS:
//             console.log('PRESSED', detail);
//             console.log('type', type);
//             // navigate('Consultation');
//             // if (!_.isEmpty(detail.notification.data)) {
//             //   navigate('Job Datails', {
//             //     jobsDetails: detail.notification.data,
//             //   });
//             // }
//             break;
//           default:
//             break;
//         }
//       });
//     };
//     unsubscribe();
//   }, []);

//   async function onDisplayNotification(data) {
//     // Request permissions (required for iOS)

//     //   Create a channel (required for Android)
//     const channelId = await notifee.createChannel({
//       id: 'important',
//       name: 'Important Notifications',
//       importance: AndroidImportance.HIGH,
//     });

//     // Display a notification
//     await notifee.displayNotification({
//       title: data?.notification.title,
//       body: data?.notification.body,
//       data: data.data,
//       android: {
//         channelId,
//         importance: AndroidImportance.HIGH,
//       },
//     });
//   }

//   async function notificationListeners() {
//     const unsubscribe = messaging().onMessage(async remoteMessage => {
//       console.log('A new FCM message arrived!', remoteMessage);

//       onDisplayNotification(remoteMessage);
//     });

//     messaging().onNotificationOpenedApp(remoteMessage => {
//       console.log(
//         'Notification caused app to open from background state:',
//         remoteMessage,
//       );
//       // dispatch(getNotificationData(remoteMessage.data));

//       //Notification caused app to open from background state:
//       // if (!_.isEmpty(remoteMessage.data)) {
//       //   setTimeout(() => {
//       //     navigate('Job Datails', {
//       //       jobsDetails: remoteMessage.data,
//       //     });
//       //   }, 1200);
//       // }

//       navigate('Consultation');

//       // if (!!remoteMessage?.data) {
//       //     setTimeout(() => {
//       //         navigate("Profile", { data: remoteMessage?.data })
//       //     }, 1200);
//       // }
//     });

//     // Check whether an initial notification is available
//     messaging()
//       .getInitialNotification()
//       .then(remoteMessage => {
//         if (remoteMessage) {
//           //Notification caused app to open from quit state:
//           dispatch(getNotificationData(remoteMessage.data));
//           // setTimeout(() => {
//           //   navigate('ServiceRequest');
//           //   // navigate('ProductDetail', {data: remoteMessage?.data});
//           // }, 4000);
//           console.log(
//             'Notification caused app to open from quit state:',
//             remoteMessage.notification,
//           );
//         }
//       });

//     return unsubscribe;
//   }

//   useEffect(() => {
//     const subscribe = messaging().onMessage(async remoteMessage => {
//       console.log('remoteMessage', remoteMessage);
//       // Get the message body
//       // let message_body = remoteMessage.notification.body;

//       // // Get the message title
//       // let message_title = remoteMessage.notification.title;

//       // // Get message image
//       // let avatar = remoteMessage.notification.android.imageUrl;

//       onDisplayNotification(remoteMessage);
//     });

//     return subscribe;
//   }, []);
//   return <Navigation />;
// }

// async function getPermission() {
//   await notifee.requestPermission();
// }
// if (Text.defaultProps == null) {
//   Text.defaultProps = {};
// }
// if (TextInput.defaultProps == null) {
//   TextInput.defaultProps = {};
// }
// Text.defaultProps.allowFontScaling = false;
// TextInput.defaultProps.allowFontScaling = false;
// export default App;
