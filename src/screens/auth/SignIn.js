import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {useNavigation} from '@react-navigation/native';
import {navigate} from '../../utils/helpers/RootNaivgation';
import DeviceInfo from 'react-native-device-info';
import Toast from '../../utils/helpers/Toast';
import {useDispatch, useSelector} from 'react-redux';
import {loginRequest} from '../../redux/reducer/AuthReducer';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import Loader from '../../utils/helpers/Loader';
import messaging from '@react-native-firebase/messaging';
import constants from '../../utils/helpers/constants';
// import {GoogleSignin} from '@react-native-google-signin/google-signin';

const SignIn = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {loading} = useSelector(e => e.AuthReducer);
  const [tab, setTab] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [number, setNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [referal, setReferal] = useState('');
  let EmailReg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
  const [deviceId, setDeviceId] = useState('Click below to get unique Id');

  const getDeviceId = async () => {
    try {
      const mydeviceId = await DeviceInfo.getUniqueId();
      setDeviceId(mydeviceId);
    } catch (error) {
      console.log('err');
    }
  };

  useEffect(() => {
    getDeviceId();
  }, []);

  const Signup = () => {
    if (name.trim('') == '') {
      Toast('Please Enter Your Name');
    } else if (email.trim('') == '') {
      Toast('Please Enter Your Email');
    } else if (EmailReg.test(email) === false) {
      Toast('Please Enter Valid Email');
    } else if (number.trim('') == '') {
      Toast('Please Enter Your Mobile Number');
    } else if (number.length < 10) {
      Toast('Mobile Number should be 10 Digit Number.');
    } else {
      messaging()
        .getToken()
        .then(device_token => {
          let obj = {
            mobile_number: Number(number),
            email: email,
            device_id: deviceId.toString(),
            device_type: Platform.OS,
            type: 'registration',
            first_name: name,
            referral_code: referal,
            device_token: device_token,
          };
          console.log('Device token: ', device_token);
          IsInternetConnected()
            .then(() => {
              dispatch(loginRequest(obj));
              // navigate('OtpVerification', Number(number));
            })
            .catch(() => {
              Toast('Network connection problem');
            });
        })
        .catch(err => {
          console.log(err);
        });
    }
  };

  const Login = () => {
    if (phone == '') {
      Toast('Please Enter Your Mobile Number');
    } else if (phone.length < 10) {
      Toast('Mobile Number should be 10 Digit Number.');
    } else {
      messaging()
        .getToken()
        .then(device_token => {
          let obj = {
            mobile_number: Number(phone),
            device_id: deviceId.toString(),
            device_type: Platform.OS,
            type: 'login',
            device_token: device_token,
          };
          console.log('Device token: ', device_token);
          IsInternetConnected()
            .then(() => {
              dispatch(loginRequest(obj));
              // navigate('OtpVerification', Number(number));
            })
            .catch(() => {
              Toast('Network connection problem');
            });
        })
        .catch(err => {
          console.log(err);
        });

      // IsInternetConnected()
      //   .then(() => {
      //     dispatch(loginRequest(obj));
      //     // navigate('OtpVerification', Number(phone));
      //   })
      //   .catch(() => {
      //     Toast('Network connection problem');
      //   });
    }
  };

  // useEffect(() => {
  //   GoogleSignin.configure({
  //     webClientId:
  //       '882624785038-near2sul3dujj06qlp2cnqmog87st58c.apps.googleusercontent.com',
  //     offlineAccess: true,
  //   });
  // }, []);

  // async function onGoogleButtonPress(user) {
  //   if (user) {
  //     return null;
  //   }

  //   try {
  //     await GoogleSignin.hasPlayServices({
  //       showPlayServicesUpdateDialog: true,
  //     });

  //     const {type, data} = await GoogleSignin.signIn();
  //     if (type === 'success') {
  //       const googleCredential = auth.GoogleAuthProvider.credential(
  //         data.idToken,
  //       );
  //       console.log('googleCredential', googleCredential);
  //       return auth().signInWithCredential(googleCredential);
  //     } else if (type === 'cancelled') {
  //       return;
  //     }
  //   } catch (error) {
  //     console.error('ERROR: ', error);
  //     return error;
  //   }
  // }

  return (
    <SafeAreaView style={styles.container}>
      <Loader visible={loading} />
      <KeyboardAvoidingView style={{flex: 1}}>
        <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
          <Image source={IMAGES.AuthTopImg} style={styles.icon} />
          <View
            style={{
              paddingHorizontal: normalize(30),
              width: '100%',
              marginTop: normalize(-40),
            }}>
            <View style={styles.authcon}>
              <View style={styles.faj}>
                <TouchableOpacity style={styles.tab} onPress={() => setTab(0)}>
                  <Text
                    style={{
                      ...styles.txtm16,
                      color: tab == 0 ? COLORS.black : COLORS.inactiveTab,
                    }}>
                    Sign Up
                  </Text>
                  <View
                    style={{
                      ...styles.indicator,
                      backgroundColor: tab == 0 ? COLORS.red : COLORS.white,
                    }}
                  />
                </TouchableOpacity>

                <TouchableOpacity style={styles.tab} onPress={() => setTab(1)}>
                  <Text
                    style={{
                      ...styles.txtm16,
                      color: tab == 1 ? COLORS.black : COLORS.inactiveTab,
                    }}>
                    Sign In
                  </Text>
                  <View
                    style={{
                      ...styles.indicator,
                      backgroundColor: tab == 1 ? COLORS.red : COLORS.white,
                    }}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.line} />

              {tab == 0 && (
                <>
                  <TextInput
                    placeholder="Enter Full Name"
                    placeholderTextColor={COLORS.inactiveTab}
                    style={styles.einput}
                    value={name}
                    onChangeText={e => setName(e)}
                  />
                  <TextInput
                    placeholder="name@example.com"
                    placeholderTextColor={COLORS.inactiveTab}
                    keyboardType="email-address"
                    style={{...styles.einput, marginTop: normalize(15)}}
                    value={email}
                    onChangeText={e => setEmail(e)}
                  />
                  <TextInput
                    placeholder="Referral Code"
                    placeholderTextColor={COLORS.inactiveTab}
                    keyboardType="default"
                    style={{...styles.einput, marginTop: normalize(15)}}
                    value={referal}
                    onChangeText={e => setReferal(e)}
                  />
                  <View style={styles.mobilecon}>
                    <Image source={ICONS.Flag} style={styles.flagicon} />
                    <View style={styles.triangle} />
                    <View
                      style={{
                        height: '100%',
                        backgroundColor: COLORS.inactive,
                        width: normalize(1),
                      }}
                    />
                    <Text style={styles.txtr12B}>+91</Text>

                    <TextInput
                      placeholder="Mobile Number"
                      placeholderTextColor={COLORS.inactiveTab}
                      style={{...styles.input}}
                      value={number}
                      onChangeText={e =>
                        setNumber(e?.replace(constants?.NUMERIC, ''))
                      }
                      keyboardType="number-pad"
                      maxLength={10}
                    />
                  </View>

                  <TouchableOpacity style={styles.btn} onPress={() => Signup()}>
                    <Text style={styles.btntxt}>Sign Up</Text>
                  </TouchableOpacity>
                </>
              )}

              {tab == 1 && (
                <>
                  <Text style={styles.txtr12}>
                    Login with your phone number
                  </Text>
                  <View style={styles.mobilecon}>
                    <Image source={ICONS.Flag} style={styles.flagicon} />
                    <View style={styles.triangle} />
                    <View
                      style={{
                        height: '100%',
                        backgroundColor: COLORS.inactive,
                        width: normalize(1),
                      }}
                    />
                    <Text style={styles.txtr12B}>+91</Text>

                    <TextInput
                      placeholder="Mobile Number"
                      placeholderTextColor={COLORS.inactiveTab}
                      style={{...styles.input}}
                      value={phone}
                      onChangeText={e =>
                        setPhone(e?.replace(constants?.NUMERIC, ''))
                      }
                      keyboardType="number-pad"
                      maxLength={10}
                    />
                  </View>

                  <TouchableOpacity style={styles.btn} onPress={() => Login()}>
                    <Text style={styles.btntxt}>Next</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>

            {/* <TouchableOpacity
              style={styles.fbbtn}
              onPress={() => onGoogleButtonPress()}>
              <Image source={ICONS.Fb} style={styles.fbicon} />
              <Text style={styles.btntxt}>Connect with Google</Text>
            </TouchableOpacity> */}

            {/* <Text style={{...styles.txtr, marginVertical: normalize(20)}}>
              By clicking start, you agree to our Terms and Conditions
            </Text>
            <Text style={{...styles.txtr, marginVertical: normalize(10)}}>
              Terms and Conditions | Privacy Policy
            </Text> */}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  icon: {
    height: normalize(200),
    width: '100%',
    resizeMode: 'stretch',
    marginTop: normalize(50),
  },
  fbicon: {
    height: normalize(16),
    width: normalize(12),
    tintColor: COLORS.white,
    marginHorizontal: normalize(5),
  },

  txtb: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(20),
    color: COLORS.black,
    marginBottom: normalize(5),
  },
  txtr: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: 'rgba(0, 0, 0, 0.5)',
    textAlign: 'center',
  },
  txtr12B: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    textAlign: 'center',
    marginHorizontal: normalize(8),
  },
  txtr12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: 'rgba(0, 0, 0, 0.5)',
    marginHorizontal: normalize(20),
  },
  txtr13: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(13),
    color: COLORS.black,
    textAlign: 'center',
  },
  langview: {
    height: normalize(24),
    width: normalize(24),
    borderWidth: normalize(1),
    borderRadius: normalize(100),
    borderColor: COLORS.boder,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: normalize(5),
  },
  dot: {
    height: normalize(18),
    width: normalize(18),
    backgroundColor: COLORS.black,
    borderRadius: 100,
  },
  locArrow: {
    height: normalize(18),
    width: normalize(18),
    resizeMode: 'contain',
    marginRight: normalize(10),
  },
  btn: {
    height: normalize(40),
    width: '85%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(20),
  },
  fbbtn: {
    height: normalize(40),
    width: '100%',
    borderRadius: normalize(8),
    backgroundColor: '#2672CB',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(20),
  },
  txtm16: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(16),
    color: COLORS.black,
  },
  indicator: {
    height: normalize(4.5),
    width: normalize(34),
    borderRadius: normalize(2),
    marginTop: normalize(3),
  },
  faj: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tab: {width: '50%', justifyContent: 'center', alignItems: 'center'},
  line: {
    width: '100%',
    backgroundColor: COLORS.inactive,
    height: normalize(1),
    marginTop: normalize(20),
    marginBottom: normalize(30),
  },
  authcon: {
    width: '100%',
    paddingTop: normalize(10),
    paddingBottom: normalize(40),
    backgroundColor: COLORS.white,
    shadowColor: 'rgba(0,0,0,0.5)',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 5.27,
    elevation: 9,
    borderRadius: normalize(8),
  },
  triangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: normalize(5),
    borderRightWidth: normalize(5),
    borderTopWidth: normalize(5),
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: COLORS.black,
    marginHorizontal: normalize(6),
  },
  einput: {
    height: normalize(40),
    borderWidth: normalize(1),
    borderRadius: normalize(8),
    borderColor: COLORS.inactive,
    marginHorizontal: normalize(20),
    paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
  },
  input: {
    height: normalize(40),
    paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    width: '60%',
  },
  flagicon: {
    height: normalize(14),
    width: normalize(20),
    resizeMode: 'contain',
  },
  mobilecon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: normalize(1),
    borderRadius: normalize(8),
    borderColor: COLORS.inactive,
    marginHorizontal: normalize(20),
    paddingHorizontal: normalize(10),
    marginTop: normalize(15),
  },
  btntxt: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(11),
    color: COLORS.white,
  },
});
