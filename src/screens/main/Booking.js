import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import DraggableBottomSheet from '../../components/DraggableBottomSheet';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import Modal from 'react-native-modal';
import {AvoidSoftInput} from 'react-native-avoid-softinput';
import {useFocusEffect} from '@react-navigation/native';
import {navigate} from '../../utils/helpers/RootNaivgation';
import TextInputItem from '../../components/TextInputItem';
import DraggableBottomSheetTwo from '../../components/DraggableBottomSheetTwo';
import BackButton from '../../components/BackButton';
import Booking1 from './Booking1';

const Booking = () => {
  const [tab, setTab] = useState(0);
  const [select, setSelect] = useState(-1);
  const [isModalVisible, setModalVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (Platform.OS === 'android') {
        AvoidSoftInput.setAdjustNothing();
        AvoidSoftInput.setEnabled(true);
      }
      return () => {
        if (Platform.OS === 'android') {
          AvoidSoftInput.setEnabled(false);
          AvoidSoftInput.setAdjustResize();
        }
      };
    }, []),
  );

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.white}}>
      <ImageBackground
        source={IMAGES.MapTwo}
        style={{height: '105%', width: '100%'}}>
        <BackButton />

        <TouchableOpacity
          style={styles.crntBtn}
          onPress={() => navigate('ReserveTrip')}>
          <Image style={styles.crntIcon} source={ICONS.CurrentLocation} />
        </TouchableOpacity>

        <View style={styles.bottomSheet}>
          <View style={styles.dragHandle} />
          {tab == 0 && (
            <View>
              <View style={{height: normalize(150)}}>
                <FlatList
                  data={Array(5)}
                  showsVerticalScrollIndicator={false}
                  renderItem={({item, index}) => {
                    return (
                      <TouchableOpacity
                        onPress={() => setSelect(index)}
                        style={{
                          ...styles.listCon,
                          backgroundColor:
                            index == select ? COLORS.yellow : COLORS.white,
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                          }}>
                          <Image
                            style={styles.cIcon}
                            source={ICONS.Silhouette}
                          />
                          <View>
                            <Text style={{...styles.txtR}}>Just Go</Text>
                            <Text
                              style={{
                                ...styles.txtR,
                                fontSize: normalize(10),
                                color: COLORS.inactiveTwo,
                              }}>
                              Near by you
                            </Text>
                          </View>
                        </View>
                        <View>
                          <Text style={{...styles.txtR}}>$25.00</Text>
                          <Text
                            style={{
                              ...styles.txtR,
                              fontSize: normalize(10),
                              color: COLORS.inactiveTwo,
                              alignSelf: 'flex-end',
                            }}>
                            2 min
                          </Text>
                        </View>
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>

              <View style={styles.btmCon}>
                <TouchableOpacity
                  style={{
                    ...styles.btn,
                    width: '80%',
                    marginTop: normalize(10),
                  }}
                  onPress={() => setTab(1)}>
                  <Text style={{...styles.txtRB12, color: COLORS.white}}>
                    Book for Guest
                  </Text>
                </TouchableOpacity>
                <Image style={styles.CarIcon} source={ICONS.CarTime} />
              </View>
            </View>
          )}

          {tab == 1 && (
            <View style={{height: Platform.OS == 'ios' ? '85%' : '80%'}}>
              <Text style={styles.txtM}>Confirm pick-up Location</Text>
              <View style={{...styles.line, width: '100%'}} />
              <View style={styles.searchCon}>
                <Text style={styles.txtRB14}>105 William St, Chicago, US</Text>
                <View style={styles.searchBtn}>
                  <Text style={styles.txtRB12}>Search</Text>
                </View>
              </View>
              <View style={{...styles.line, width: '100%'}} />

              <View style={{...styles.faj, paddingHorizontal: normalize(18)}}>
                <TextInput
                  placeholder="Input promo code"
                  placeholderTextColor={COLORS.inactiveTab}
                  style={styles.couponInput}
                />
                <TouchableOpacity style={styles.applyBtn}>
                  <Text style={{...styles.txtRB12, color: COLORS.white}}>
                    Apply
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.payCon}>
                <View style={styles.faj}>
                  <Text style={styles.txtM}>Payment Option</Text>
                  <TouchableOpacity
                    onPress={() => navigate('Payment')}
                    //   onPress={()=>navigate('Payment')}
                    // onPress={()=>navigate('Rating')}
                    style={{flexDirection: 'row', alignItems: 'center'}}>
                    <View>
                      <Image style={styles.CashIcon} source={ICONS.Cash} />
                      <Text style={{...styles.txtRB12}}>Cash</Text>
                    </View>
                    <Image style={styles.dropdown} source={ICONS.BackIcon} />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  style={{
                    ...styles.btn,
                    width: '100%',
                    marginTop: normalize(10),
                  }}
                  onPress={() => navigate('Booking1')}>
                  <Text style={{...styles.txtRB12, color: COLORS.white}}>
                    Confirm Pick-Up
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Booking;

const styles = StyleSheet.create({
  dashLine: {
    height: normalize(45),
    borderWidth: normalize(1),
    borderColor: COLORS.inactiveTab,
    borderStyle: 'dashed',
    width: 0,
  },
  pin: {
    height: normalize(21),
    width: normalize(21),
    resizeMode: 'contain',
  },
  tabCon: {
    backgroundColor: '#E1E1E1',
    height: normalize(45),
    width: '86%',
    alignSelf: 'center',
    borderRadius: normalize(5),
    marginTop: normalize(35),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fa: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: normalize(22),
  },
  txtRG: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.inactiveTab,
  },
  txtRB: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
    width: normalize(220),
    height: normalize(40),
    alignItems: 'center',
  },
  txtR: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
  },
  crossicon: {
    height: normalize(16),
    width: normalize(16),
    resizeMode: 'contain',
    marginLeft: normalize(10),
  },
  line: {
    width: '85%',
    height: 1,
    backgroundColor: COLORS.inactive,
    marginVertical: normalize(5),
  },
  srcCon: {
    height: normalize(25),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBtn: {
    width: '50%',
    height: '100%',
    borderRadius: normalize(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  txtRB14: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(12),
    color: COLORS.black,
    textAlign: 'center',
  },
  crntBtn: {
    alignSelf: 'flex-end',
    position: 'absolute',
    bottom: Dimensions.get('window').height * 0.52,
  },
  crntIcon: {
    height: normalize(47),
    width: normalize(47),
    resizeMode: 'contain',
  },
  CashIcon: {
    height: normalize(18),
    width: normalize(40),
    resizeMode: 'contain',
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
    textAlign: 'center',
  },
  txtBB: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(20),
    color: '#262628',
    textAlign: 'center',
  },
  gifticon: {
    height: normalize(104),
    width: normalize(203),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: normalize(15),
  },
  modalcon: {flex: 1, justifyContent: 'flex-end', alignItems: 'center'},
  viewCon: {
    height: '60%',
    width: Dimensions.get('window').width,
    backgroundColor: COLORS.white,
    bottom: normalize(-20),
    borderTopRightRadius: normalize(16),
    borderTopLeftRadius: normalize(16),
    paddingTop: normalize(20),
  },
  btn: {
    height: normalize(40),
    width: '70%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(5),
  },

  bottomSheet: {
    position: 'absolute',
    width: '100%',
    height: '50%',
    bottom: 0,
    shadowColor: 'rgba(0,0,0,0.9)',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 5.27,
    elevation: 9,
    backgroundColor: 'white',
    borderTopLeftRadius: normalize(16),
    borderTopRightRadius: normalize(16),
  },
  dragHandle: {
    width: normalize(60),
    height: normalize(5),
    backgroundColor: '#9B9B9B',
    borderRadius: normalize(3),
    alignSelf: 'center',
    marginVertical: normalize(13),
  },
  cIcon: {
    height: normalize(25),
    width: normalize(40),
    resizeMode: 'contain',
    marginHorizontal: normalize(10),
  },
  listCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(10),
    alignItems: 'center',
    paddingVertical: normalize(6),
  },
  CarIcon: {
    height: normalize(30),
    width: normalize(30),
    resizeMode: 'contain',
  },
  btmCon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(18),
    marginTop: normalize(5),
  },
  searchCon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: normalize(18),
  },
  searchBtn: {
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(5),
    backgroundColor: COLORS.yellow,
    borderRadius: normalize(23),
  },
  payCon: {
    position: 'absolute',
    bottom: 0,
    borderTopRightRadius: normalize(20),
    borderTopLeftRadius: normalize(20),
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    width: '100%',
    paddingVertical: normalize(5),
    paddingHorizontal: normalize(18),
  },
  dropdown: {
    height: normalize(14),
    width: normalize(10),
    resizeMode: 'contain',
    transform: [{rotate: '180deg'}],
  },
  faj: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  applyBtn: {
    backgroundColor: COLORS.yellow,
    height: normalize(35),
    width: '28%',
    borderRadius: normalize(6),
    justifyContent: 'center',
    alignItems: 'center',
  },
  couponInput: {
    height: normalize(35),
    borderWidth: normalize(1),
    borderRadius: normalize(6),
    width: '68%',
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    paddingHorizontal: normalize(10),
    borderColor: COLORS.black,
  },
});
