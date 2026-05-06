import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {COLORS, FONTS, ICONS} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import Header from '../../components/Header';
import {navigate} from '../../utils/helpers/RootNaivgation';
import {useSelector} from 'react-redux';
import Share from 'react-native-share';
const InviteScreen = () => {
  const {getUserDetailRes} = useSelector(e => e.ProfileReducer);
  const data = [
    {
      name: 'Avirup roy',
      date: '12th Nov,2023',
      amount: '200',
      type: 'w',
      ID: '5326327362',
    },
    {
      name: 'Me',
      date: '12th Nov,2023',
      amount: '100',
      type: 'c',
      ID: '5326327362',
    },
    {
      name: 'Avirup roy',
      date: '12th Nov,2023',
      amount: '200',
      type: 'w',
      ID: '5326327362',
    },
  ];
  const onShare = async () => {
    try {
      Share.open({
        title: 'Orbit Cab',
        message: `Refer Code ${getUserDetailRes?.referral_code}`,
        // url: storeLink,
      })
        .then(res => {
          console.log(res);
        })
        .catch(err => {
          err && console.log(err);
        });
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <View style={styles.mainCon}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <View style={styles.topCon}>
          <Header title={'Invite Friends'} />

          <Image source={ICONS.OpenGift} style={styles.gifticon} />
          <Text style={styles.txtBB}>Invite Friends</Text>
          <Text style={styles.txtRB10}>
            Share the Referral Code to your {'\n'}friends and eard ₹
            {getUserDetailRes?.referral_price}
          </Text>
        </View>

        <View
          style={{marginTop: normalize(50), marginHorizontal: normalize(18)}}>
          <Text style={{...styles.txtRB12, marginTop: normalize(20)}}>
            Share Your Invite Code
          </Text>

          <View style={styles.codeCon}>
            <Text style={styles.txtBB}>{getUserDetailRes?.referral_code}</Text>
            <Image source={ICONS.Share} style={styles.shareicon} />
          </View>

          <TouchableOpacity
            onPress={() => {
              onShare();
            }}
            style={styles.btn}>
            <Text style={{...styles.txtRB12, color: COLORS.white}}>
              Invite Friends
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default InviteScreen;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  topCon: {
    height: normalize(450),
    width: '100%',
    backgroundColor: COLORS.yellow,
    alignItems: 'center',
    paddingHorizontal: normalize(18),
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(15),
    color: '#262628',
    textAlign: 'center',
  },
  txtBB: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(20),
    color: '#262628',
    textAlign: 'center',
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
  },
  txtRB10: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: '#262628',
    textAlign: 'center',
  },
  fa: {flexDirection: 'row', alignItems: 'center'},
  line: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.inactive,
  },
  listCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: normalize(20),
  },
  namecircle: {
    height: normalize(45),
    width: normalize(45),
    borderRadius: normalize(100),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E8C6EF',
    marginRight: normalize(10),
  },
  btn: {
    height: normalize(40),
    width: '100%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: normalize(40),
  },
  input: {
    width: '70%',
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
  },
  recCon: {
    height: normalize(45),
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: normalize(1),
    borderRadius: normalize(5),
    borderColor: COLORS.black,
    marginTop: normalize(-15),
    backgroundColor: COLORS.white,
    paddingLeft: normalize(5),
  },
  CalendarIcon: {
    height: normalize(24),
    width: normalize(24),
    resizeMode: 'contain',
  },
  amountbtn: {
    width: '23%',
    borderWidth: normalize(1),
    borderColor: COLORS.black,
    borderRadius: normalize(5),
    paddingVertical: normalize(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  btncon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: normalize(20),
  },

  gifticon: {
    height: normalize(280),
    width: normalize(320),
    resizeMode: 'contain',
  },
  shareicon: {
    height: normalize(18),
    width: normalize(14),
    resizeMode: 'contain',
  },
  codeCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: normalize(1),
    borderBottomColor: COLORS.black,
  },
});
