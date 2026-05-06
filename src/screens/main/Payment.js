import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {COLORS, FONTS, ICONS} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {goBack} from '../../utils/helpers/RootNaivgation';
import {useDispatch, useSelector} from 'react-redux';
import {updatePaymentMode} from '../../redux/reducer/ProfileReducer';
import Toast from '../../utils/helpers/Toast';

const Payment = props => {
  const postReducer = useSelector(state => state.ProfileReducer);
  const [chooseOption, setChooseOption] = useState(postReducer?.paymentMode);
  const dispatch = useDispatch();
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: COLORS.white,
        paddingHorizontal: normalize(20),
      }}>
      <TouchableOpacity style={styles.backCon} onPress={() => goBack()}>
        <Image style={styles.dropdown} source={ICONS.CrossIcon} />
      </TouchableOpacity>

      <Text style={styles.txtM}>Payment Option</Text>

      <TouchableOpacity
        style={styles.listCon}
        onPress={() => {
          if (
            Number(props?.route?.params?.amount) <=
            Number(postReducer?.getUserDetailRes?.wallet_total_balance)
          ) {
            setChooseOption('wallet');
            dispatch(
              updatePaymentMode({
                option: 'wallet',
              }),
            );
            goBack();
          } else {
            Toast('You have not enough balance in wallet to make this payment');
          }
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Image style={styles.carIcon} source={ICONS.Wallet} />
          <View>
            <Text
              style={{
                ...styles.txtR,
                marginTop: 0,
                color: '#4B4B4B',
                fontSize: normalize(14),
              }}>
              Orbit Wallet
            </Text>
            <Text
              style={{
                ...styles.txtR,
                marginTop: 0,
                fontSize: normalize(12),
                color: '#4B4B4B',
              }}>
              ₹{postReducer?.getUserDetailRes?.wallet_total_balance}
            </Text>
          </View>
        </View>
        {chooseOption == 'wallet' ? (
          <Image
            source={ICONS?.check}
            style={{
              height: normalize(18),
              width: normalize(18),
              tintColor: COLORS?.yellow,
            }}
            resizeMode="contain"
          />
        ) : null}
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.listCon}
        onPress={() => {
          setChooseOption('cash');
          dispatch(
            updatePaymentMode({
              option: 'cash',
            }),
          );
          goBack();
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginVertical: normalize(10),
          }}>
          <Image style={styles.icon} source={ICONS.Cash} />
          <Text
            style={{
              ...styles.txtR,
              marginTop: 0,
              color: '#4B4B4B',
              fontSize: normalize(14),
            }}>
            Cash{' '}
          </Text>
        </View>
        {chooseOption == 'cash' ? (
          <Image
            source={ICONS?.check}
            style={{
              height: normalize(18),
              width: normalize(18),
              tintColor: COLORS?.yellow,
            }}
            resizeMode="contain"
          />
        ) : null}
      </TouchableOpacity>
      {/* <Image
        style={{...styles.icon1, marginVertical: normalize(10)}}
        source={ICONS.GPay}
      />
      <Image
        style={{...styles.icon1, marginVertical: normalize(10)}}
        source={ICONS.Phonepe}
      /> */}
      <TouchableOpacity
        style={styles.listCon}
        onPress={() => {
          setChooseOption('online');
          dispatch(
            updatePaymentMode({
              option: 'online',
            }),
          );
          goBack();
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginVertical: normalize(10),
          }}>
          <Image style={styles.icon} source={ICONS.Cash} />
          <Text
            style={{
              ...styles.txtR,
              marginTop: 0,
              color: '#4B4B4B',
              fontSize: normalize(14),
            }}>
            Online Payment{' '}
          </Text>
        </View>
        {chooseOption == 'online' ? (
          <Image
            source={ICONS?.check}
            style={{
              height: normalize(18),
              width: normalize(18),
              tintColor: COLORS?.yellow,
            }}
            resizeMode="contain"
          />
        ) : null}
      </TouchableOpacity>
      {/* <Text style={styles.txtR}>Online Payment</Text> */}
    </SafeAreaView>
  );
};

export default Payment;

const styles = StyleSheet.create({
  backCon: {
    height: normalize(40),
    width: normalize(40),
    backgroundColor: COLORS.white,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: normalize(35),
  },
  dropdown: {
    height: normalize(16),
    width: normalize(16),
    resizeMode: 'contain',
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(24),
    color: COLORS.black,
    marginTop: normalize(10),
  },
  txtR: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: COLORS.red,
    marginTop: normalize(10),
  },

  listCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: normalize(6),
  },
  carIcon: {
    height: normalize(30),
    width: normalize(30),
    resizeMode: 'contain',
    marginRight: normalize(10),
    tintColor: '#4B4B4B',
  },
  recharge: {
    height: normalize(30),
    width: normalize(80),
    borderRadius: normalize(23),
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    height: normalize(16),
    width: normalize(30),
    resizeMode: 'contain',
    marginRight: normalize(5),
  },
  icon1: {
    height: normalize(20),
    width: normalize(60),
    resizeMode: 'contain',
    marginRight: normalize(5),
  },
});
