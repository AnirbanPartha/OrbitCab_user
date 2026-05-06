import {
  StyleSheet,
  Text,
  View,
  Image,
  Platform,
  Dimensions,
} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import normalize from '../utils/helpers/normalize';
import Home from '../screens/main/Home';
import Wallet from '../screens/main/Wallet';
import {COLORS, FONTS, ICONS} from '../themes/Themes';
import Activity from '../screens/main/Activity';
import Account from '../screens/main/Account';

const Tab = createBottomTabNavigator();

const BottomTab = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: Platform.OS == 'ios' ? normalize(85) : normalize(70),
          borderTopWidth: normalize(1),
          borderTopColor: '#EFEFEF',
          borderTopRightRadius: normalize(8),
          borderTopLeftRadius: normalize(8),
          paddingTop: normalize(10),
        },
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({color, focused}) => (
            <View
              style={{
                width: Dimensions?.get('window')?.width / 4,
                alignItems: 'center',
              }}>
              <Image
                source={ICONS.Home}
                style={{
                  height: normalize(22),
                  width: normalize(22),
                  resizeMode: 'contain',
                  tintColor: focused ? COLORS.black : COLORS.inactiveTwo,
                }}
              />
              <Text
                style={{
                  fontSize: normalize(10),
                  fontFamily: FONTS.Regular,
                  color: focused ? COLORS.black : COLORS.inactiveTwo,
                  marginTop: normalize(5),
                }}>
                Home
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Wallet"
        component={Wallet}
        options={{
          tabBarIcon: ({color, focused}) => (
            <View
              style={{
                width: Dimensions?.get('window')?.width / 4,
                alignItems: 'center',
              }}>
              <Image
                source={ICONS.Wallet}
                style={{
                  height: normalize(22),
                  width: normalize(22),
                  resizeMode: 'contain',
                  tintColor: focused ? COLORS.black : COLORS.inactiveTwo,
                }}
              />
              <Text
                style={{
                  fontSize: normalize(10),
                  fontFamily: FONTS.Regular,
                  color: focused ? COLORS.black : COLORS.inactiveTwo,
                  marginTop: normalize(5),
                }}>
                Wallet
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Activity"
        component={Activity}
        options={{
          tabBarIcon: ({color, focused}) => (
            <View
              style={{
                width: Dimensions?.get('window')?.width / 4,
                alignItems: 'center',
              }}>
              <Image
                source={ICONS.Activity}
                style={{
                  height: normalize(22),
                  width: normalize(22),
                  resizeMode: 'contain',
                  tintColor: focused ? COLORS.black : COLORS.inactiveTwo,
                }}
              />
              <Text
                style={{
                  fontSize: normalize(10),
                  fontFamily: FONTS.Regular,
                  color: focused ? COLORS.black : COLORS.inactiveTwo,
                  marginTop: normalize(5),
                }}>
                Activity
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Account"
        component={Account}
        options={{
          tabBarIcon: ({color, focused}) => (
            <View
              style={{
                width: Dimensions?.get('window')?.width / 4,
                alignItems: 'center',
              }}>
              <Image
                source={ICONS.Account}
                style={{
                  height: normalize(22),
                  width: normalize(22),
                  resizeMode: 'contain',
                  tintColor: focused ? COLORS.black : COLORS.inactiveTwo,
                }}
              />
              <Text
                style={{
                  fontSize: normalize(10),
                  fontFamily: FONTS.Regular,
                  color: focused ? COLORS.black : COLORS.inactiveTwo,
                  marginTop: normalize(5),
                }}>
                Account
              </Text>
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTab;

const styles = StyleSheet.create({});
