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
  Keyboard,
} from 'react-native';
import React, {useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {useNavigation} from '@react-navigation/native';
import {goBack, navigate} from '../../utils/helpers/RootNaivgation';
import OTPInput from '../../components/OTPInput';
import {useDispatch, useSelector} from 'react-redux';
import Toast from '../../utils/helpers/Toast';
import {
  OTPVerifyRequest,
  resentOtpRequest,
} from '../../redux/reducer/AuthReducer';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import Loader from '../../utils/helpers/Loader';
import messaging from '@react-native-firebase/messaging';
let status;

const OtpVerification = ({route}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [pin, setPin] = useState('');

  const {loading, loginResponse} = useSelector(e => e.AuthReducer);

  const onOtpVerify = () => {
    if (pin?.length != 4) {
      Toast('Please put the proper OTP');
      return;
    }
    messaging()
      .getToken()
      .then(device_token => {
        console.log(route?.params);
        IsInternetConnected()
          .then(() => {
            dispatch(
              OTPVerifyRequest({
                mobile_number: route?.params?.mobile_number,
                verification_code: Number(pin),
                device_type: Platform.OS,
                device_token: device_token,
              }),
            );
          })
          .catch(() => {
            Toast('Network connection problem');
          });
      })
      .catch(err => {
        console.log(err);
      });
  };

  const onResendPress = () => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          resentOtpRequest({
            mobile_number: route?.params?.mobile_number,
            type: 'rider',
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Loader visible={loading} />
      <KeyboardAvoidingView style={{flex: 1}}>
        <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
          <TouchableOpacity onPress={() => goBack()}>
            <Image source={ICONS.BackIcon} style={styles.backicon} />
          </TouchableOpacity>
          <Image source={IMAGES.AuthTopImg} style={styles.icon} />

          <OTPInput
            code={pin}
            setCode={setPin}
            maximumLength={4}
            setIsPinReady={status => {
              if (status) {
                Keyboard.dismiss();
              }
            }}
            style={{marginTop: normalize(30)}}
          />

          <View
            style={{
              paddingHorizontal: normalize(30),
              width: '100%',
            }}>
            <Text style={{...styles.txtr13, marginVertical: normalize(20)}}>
              Enter your OTP code here. {'\n'}Don't get any OTP{' '}
              <Text
                onPress={() => onResendPress()}
                style={{...styles.txtr13, color: COLORS.red}}>
                Resend Now
              </Text>
            </Text>

            <TouchableOpacity style={styles.btn} onPress={() => onOtpVerify()}>
              <Text style={styles.btntxt}>Verify Now</Text>
            </TouchableOpacity>
            {loginResponse?.otp && (
              <Text
                style={{
                  fontSize: normalize(14),
                  color: COLORS.black,
                  fontFamily: FONTS.Regular,
                  textAlign: 'center',
                  marginTop: normalize(20),
                }}>
                OTP- {loginResponse?.otp}
              </Text>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default OtpVerification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  icon: {
    height: normalize(200),
    width: '100%',
    resizeMode: 'stretch',
    marginTop: normalize(10),
  },
  backicon: {
    height: normalize(20),
    width: normalize(12),
    resizeMode: 'stretch',
    marginTop: normalize(30),
    marginLeft: normalize(15),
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

  btntxt: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(11),
    color: COLORS.white,
  },
});
