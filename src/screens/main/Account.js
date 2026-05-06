import {
  Alert,
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {navigate} from '../../utils/helpers/RootNaivgation';
import {logOutRequest} from '../../redux/reducer/AuthReducer';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import Toast from '../../utils/helpers/Toast';
import {useDispatch, useSelector} from 'react-redux';

import Share from 'react-native-share';
import {slugDataRequest} from '../../redux/reducer/ProfileReducer';

const Account = () => {
  const dispatch = useDispatch();
  const {getUserDetailRes} = useSelector(e => e.ProfileReducer);
  const List = [
    {
      name: 'Notifications',
      nav: 'Notification',
    },
    {
      name: 'Security',
      nav: '',
    },
    {
      name: 'Language',
      nav: '',
    },
    {
      name: 'Invite Friends',
      nav: 'InviteScreen',
    },
    // {
    //   name: 'Clear cache',
    //   nav: '',
    // },
    {
      name: 'Terms & Condition',
      nav: 'SlugPage',
    },
    {
      name: 'Privacy Policy',
      nav: 'SlugPage',
    },
    {
      name: 'Contact Us',
      nav: 'SlugPage',
    },
    {
      name: 'About Us',
      nav: 'SlugPage',
    },
    {
      name: 'Referral Option (Share)',
      nav: 'Refer',
    },
  ];

  const onShare = async () => {
    navigate('Refer');
    // try {
    //   Share.open({
    //     title: 'Orbit Cab',
    //     message:
    //       'Download orbit cab app from https://www.google.com link and use Referral Code 1234656',
    //     // url: storeLink,
    //   })
    //     .then(res => {
    //       console.log(res);
    //     })
    //     .catch(err => {
    //       err && console.log(err);
    //     });
    // } catch (error) {
    //   alert(error.message);
    // }
  };

  const onLogoutPress = () => {
    IsInternetConnected()
      .then(() => {
        dispatch(logOutRequest());
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };
  const onDeleteAccountPress = () => {
    Alert.alert('Delete Account!', 'Are you want to delete your account?', [
      {
        text: 'No',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: () => {
          IsInternetConnected()
            .then(() => {
              dispatch(logOutRequest());
            })
            .catch(() => {
              Toast('Network connection problem');
            });
        },
      },
    ]);
  };
  return (
    <SafeAreaView style={styles.mainCon}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.txtMB}>Account</Text>

        <TouchableOpacity
          onPress={() => navigate('EditAccount')}
          style={{
            ...styles.listCon,
            borderTopWidth: normalize(1),
            borderTopColor: '#EFEFF4',
            marginBottom: normalize(10),
            marginTop: normalize(25),
          }}>
          <View style={styles.fa}>
            <Image
              style={styles.profilePic}
              source={{uri: getUserDetailRes?.profile_picture}}
            />
            <Text
              style={{
                ...styles.txtRB12,
                fontSize: normalize(14),
                width: '70%',
                // backgroundColor: '#FF0',
              }}>
              {/* Larry Davis */}
              {getUserDetailRes?.full_name}
            </Text>
          </View>

          <Image style={styles.arr} source={ICONS.BackIcon} />
        </TouchableOpacity>

        <View>
          {List.map((item, index) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  index == 0 || index == 3
                    ? navigate(item?.nav)
                    : index == 8
                    ? onShare()
                    : index == 4
                    ? dispatch(
                        slugDataRequest({
                          slug: 'terms-condition',
                          header: item?.name,
                        }),
                      )
                    : index == 5
                    ? dispatch(
                        slugDataRequest({
                          slug: 'privacy-policy',
                          header: item?.name,
                        }),
                      )
                    : index == 6
                    ? dispatch(
                        slugDataRequest({
                          slug: 'contact-us',
                          header: item?.name,
                        }),
                      )
                    : index == 7
                    ? dispatch(
                        slugDataRequest({
                          slug: 'about-us',
                          header: item?.name,
                        }),
                      )
                    : console.log('123');
                  ``;
                }}
                style={{
                  ...styles.listCon,
                  marginBottom: index == 3 && normalize(10),
                }}>
                <Text style={styles.txtRB12}>{item?.name}</Text>
                <Image style={styles.arr} source={ICONS.BackIcon} />
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          onPress={() => onLogoutPress()}
          style={{...styles.listCon, justifyContent: 'center'}}>
          <Text style={styles.txtRB12}>Log out</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onDeleteAccountPress()}
          style={{...styles.listCon, justifyContent: 'center'}}>
          <Text style={{...styles.txtRB12, color: COLORS?.red}}>
            Delete Account
          </Text>
        </TouchableOpacity>

        <Text
          style={{
            ...styles.txtRB12,
            marginVertical: normalize(16),
            textAlign: 'center',
          }}>
          Your Referral Code - {getUserDetailRes?.referral_code}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Account;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingTop: normalize(30),
  },
  fa: {flexDirection: 'row', alignItems: 'center'},
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(15),
    color: '#262628',
    textAlign: 'center',
  },
  listCon: {
    backgroundColor: '#F9F9F9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: normalize(18),
    paddingVertical: normalize(9),
    borderBottomWidth: normalize(1),
    borderBottomColor: '#EFEFF4',
  },
  arr: {
    height: normalize(12),
    width: normalize(9),
    resizeMode: 'contain',
    transform: [{rotate: '180deg'}],
    marginLeft: normalize(8),
    tintColor: COLORS.inactiveTab,
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
  },
  profilePic: {
    height: normalize(55),
    width: normalize(55),
    borderRadius: normalize(100),
    marginRight: normalize(10),
  },
});
