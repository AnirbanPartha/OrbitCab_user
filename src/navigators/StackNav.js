import React from 'react';
import {DarkTheme, NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {navigationRef} from '../utils/helpers/RootNaivgation';
import {COLORS} from '../themes/Themes';
import SplashScreen from '../screens/auth/SplashScreen';
import {useDispatch, useSelector} from 'react-redux';
import Onboarding from '../screens/auth/Onboarding';
import SelectLanguage from '../screens/auth/SelectLanguage';
import CurrentLocation from '../screens/auth/CurrentLocation';
import SignIn from '../screens/auth/SignIn';
import OtpVerification from '../screens/auth/OtpVerification';
import BottomTab from './BottomTab';
import Notification from '../screens/main/Notification';
import EditAccount from '../screens/main/EditAccount';
import ContactInvite from '../screens/main/ContactInvite';
import InviteScreen from '../screens/main/InviteScreen';
import ReserveTrip from '../screens/main/ReserveTrip';
import Booking from '../screens/main/Booking';
import Payment from '../screens/main/Payment';
import Rating from '../screens/main/Rating';
import Tip from '../screens/main/Tip';
import Booking1 from '../screens/main/Booking1';
import Booking2 from '../screens/main/Booking2';
import Chat from '../screens/main/Chat';
import SearchAddress from '../screens/main/SearchAddress';
import SlugPage from '../screens/main/SlugPage';
import SavedPlaces from '../screens/main/SavedPlaces';
import AddNewPlace from '../screens/main/AddNewPlace';
import EditNewPlace from '../screens/main/EditNewPlace';
import AdminChat from '../screens/main/AdminChat';
import Refer from '../screens/main/Refer';
import {SafeAreaView} from 'react-native-safe-area-context';
const Stack = createStackNavigator();

export default function StackNav() {
  const {token, isLoading} = useSelector(state => state.AuthReducer);

  // const horizontalAnimation = {
  //   gestureDirection: 'horizontal',
  //   detachPreviousScreen: false,
  //   cardStyleInterpolator: ({current, layouts}) => {
  //     return {
  //       cardStyle: {
  //         backgroundColor: 'transparent',
  //         transform: [
  //           {
  //             translateX: current.progress.interpolate({
  //               inputRange: [0, 1],
  //               outputRange: [layouts.screen.width, 0],
  //             }),
  //           },
  //         ],
  //       },
  //     };
  //   },
  // };
  const Screens =
    token == null
      ? {
          Onboarding: Onboarding,
          SelectLanguage: SelectLanguage,
          CurrentLocation: CurrentLocation,
          SignIn: SignIn,
          OtpVerification: OtpVerification,
        }
      : {
          BottomTab: BottomTab,
          SearchAddress: SearchAddress,
          SavedPlaces: SavedPlaces,
          AddNewPlace: AddNewPlace,
          EditNewPlace: EditNewPlace,
          Notification: Notification,
          EditAccount: EditAccount,
          ContactInvite: ContactInvite,
          InviteScreen: InviteScreen,
          ReserveTrip: ReserveTrip,
          Booking: Booking,
          Booking1: Booking1,
          Booking2: Booking2,
          Payment: Payment,
          Rating: Rating,
          Tip: Tip,
          Chat: Chat,
          SlugPage: SlugPage,
          AdminChat: AdminChat,
          Refer: Refer,
        };

  if (isLoading) {
    return (
      <NavigationContainer>
        <SplashScreen />
      </NavigationContainer>
    );
  } else {
    return (
      <SafeAreaView style={{flex: 1}}>
        <NavigationContainer ref={navigationRef}>
          <Stack.Navigator
          // screenOptions={horizontalAnimation}
          >
            {Object.entries({
              ...Screens,
            }).map(([name, component], index) => {
              return (
                <Stack.Screen
                  key={index}
                  options={{headerShown: false, gestureEnabled: false}}
                  name={name}
                  component={component}
                />
              );
            })}
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    );
  }
}
