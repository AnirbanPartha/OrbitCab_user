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

const Booking2 = () => {
  const [tab, setTab] = useState(0);
  const [select, setSelect] = useState(-1);
  const [reason, setReason] = useState('');
  const [des, setDes] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);
  const [show, setShow] = useState(false);

  const reasonArr = [
    'Change in plans - no longer need the cab/bike service for the designated time or destination.',

    'Found alternative transportation',

    'The waiting time is too long',

    'Incorrect booking details- wrong pickup / drop location or time.',

    'Dissatisfaction with service',

    'Safety concerns',

    'Other',
  ];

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
        source={IMAGES.MapFour}
        style={{height: '105%', width: '100%'}}>
        <BackButton />

        <DraggableBottomSheetTwo
          childern={
            <View
              style={{
                height: Platform.OS == 'ios' ? '100%' : '80%',
                paddingHorizontal: normalize(18),
              }}>
              <Text style={styles.txtM}>Your Rider is on the way.</Text>
              <View style={styles.faj}>
                <View style={styles.fa}>
                  <Image style={styles.profilePic} source={IMAGES.DemoOne} />

                  <View style={{marginLeft: normalize(10)}}>
                    <Text style={styles.txtM}>Gregory Smith</Text>
                    <View style={styles.fa}>
                      <Image style={styles.star} source={ICONS.activeStar} />
                      <Text style={styles.txtRB10}>4.9</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.fa}>
                  <TouchableOpacity onPress={() => navigate('Chat')}>
                    <Image style={styles.carIcon} source={ICONS.Message} />
                  </TouchableOpacity>
                  <TouchableOpacity>
                    <Image style={styles.carIcon} source={ICONS.Call} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.line} />

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginVertical: normalize(5),
                }}>
                <View style={{width: '25%', alignItems: 'center'}}>
                  <Image style={styles.carIcon} source={ICONS.Silhouette} />
                </View>

                <View style={{width: '25%', alignItems: 'center'}}>
                  <Text style={styles.txtRB10}>DISTANCE</Text>
                  <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                    0.2 km
                  </Text>
                </View>
                <View style={{width: '25%', alignItems: 'center'}}>
                  <Text style={styles.txtRB10}>TIME</Text>
                  <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                    2 min
                  </Text>
                </View>
                <View style={{width: '25%', alignItems: 'center'}}>
                  <Text style={styles.txtRB10}>PRICE</Text>
                  <Text style={{...styles.txtBB, fontSize: normalize(12)}}>
                    $25.00
                  </Text>
                </View>
              </View>

              <View style={styles.faj}>
                <View
                  style={{
                    alignItems: 'center',
                  }}>
                  <Image style={styles.pin} source={ICONS.GreenPin} />
                  <View style={styles.dashLine} />
                  <Image style={styles.pin} source={ICONS.RedPin} />
                </View>

                <View style={{width: '65%'}}>
                  <Text style={styles.txtRG}>7958 Swift Village</Text>

                  <View style={styles.line} />

                  <Text style={styles.txtRG}>105 William St, Chicago, US</Text>
                </View>

                <View
                  style={{
                    backgroundColor: '#F2F2F2',
                    borderRadius: normalize(6),
                    paddingHorizontal: normalize(10),
                    paddingVertical: normalize(4),
                  }}>
                  <Text style={styles.txtRB14}>OTP</Text>
                  <Text style={{...styles.txtRB14, color: COLORS.red}}>
                    7890
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={{
                  ...styles.btn,
                  width: '100%',
                  marginTop: normalize(10),
                }}
                onPress={() => setModalVisible(true)}>
                <Text style={{...styles.txtRB12, color: COLORS.white}}>
                  Cancel Booking
                </Text>
              </TouchableOpacity>
            </View>
          }
        />

        <Modal
          isVisible={isModalVisible}
          onBackdropPress={() => setModalVisible(false)}>
          <View style={styles.modalcon}>
            <View style={styles.modalView}>
              <Text style={{...styles.txtM, marginVertical: normalize(5)}}>
                Select Reason
              </Text>
              <View
                style={{
                  ...styles.input,
                  height: normalize(40),
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <Text
                  numberOfLines={1}
                  style={{
                    ...styles.txtR,
                    color: reason !== '' ? COLORS.black : '#C8C7CC',
                    width: '90%',
                  }}>
                  {reason !== '' ? reason : 'Select Reason'}
                </Text>

                <TouchableOpacity onPress={() => setShow(!show)}>
                  <Image
                    style={{
                      ...styles.drop,
                      transform: [{rotate: show ? '90deg' : '-90deg'}],
                    }}
                    source={ICONS.BackIcon}
                  />
                </TouchableOpacity>
              </View>

              {show && (
                <View style={styles.dropCon}>
                  <FlatList
                    data={reasonArr}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item, index) => index.toString()}
                    ItemSeparatorComponent={<View style={styles.line} />}
                    renderItem={({item, index}) => {
                      return (
                        <TouchableOpacity
                          onPress={() => {
                            setReason(item);
                            setShow(false);
                          }}>
                          <Text
                            style={{
                              fontFamily: FONTS.Regular,
                              fontSize: normalize(13),
                              color: COLORS.black,
                              marginVertical: normalize(5),
                            }}>
                            {item}
                          </Text>
                        </TouchableOpacity>
                      );
                    }}
                  />
                </View>
              )}

              <TextInput
                placeholder="Write your reason"
                placeholderTextColor={'#C8C7CC'}
                multiline={true}
                style={styles.input}
              />

              <View style={styles.btnCon}>
                <TouchableOpacity
                  style={{paddingVertical: normalize(10), width: '49%'}}
                  onPress={() => setModalVisible(false)}>
                  <Text style={{...styles.txtRB14, color: '#C8C7CC'}}>
                    Cancel
                  </Text>
                </TouchableOpacity>
                <View style={styles.vLine} />
                <TouchableOpacity
                  style={{paddingVertical: normalize(10), width: '49%'}}
                  onPress={() => {
                    setModalVisible(false);
                  }}>
                  <Text style={{...styles.txtRB14, color: COLORS.red}}>
                    Submit
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Booking2;

const styles = StyleSheet.create({
  input: {
    height: normalize(120),
    backgroundColor: COLORS.white,
    borderRadius: normalize(8),
    width: '90%',
    marginVertical: normalize(10),
    textAlignVertical: 'top',
    paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(13),
    color: COLORS.black,
    borderWidth: normalize(1),
    borderColor: '#B4B4B4',
  },
  dashLine: {
    height: normalize(15),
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
    // marginHorizontal: normalize(22),
  },
  txtRG: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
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
    width: '100%',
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
  txtRB10: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.inactiveTab,
    marginHorizontal: normalize(5),
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(14),
    color: '#242E42',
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

  modalcon: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  modalView: {
    width: Dimensions.get('window').width * 0.9,
    backgroundColor: COLORS.white,
    borderRadius: normalize(16),
    alignItems: 'center',
  },
  CheckIcon: {
    height: normalize(50),
    width: normalize(50),
    resizeMode: 'contain',
    tintColor: COLORS.white,
  },
  CheckCon: {
    height: normalize(80),
    width: normalize(80),
    backgroundColor: '#FFD243',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: normalize(15),
    marginBottom: normalize(5),
  },
  vLine: {
    width: normalize(1),
    backgroundColor: COLORS.inactive,
    height: '100%',
  },
  btnCon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: normalize(1),
    borderTopColor: COLORS.inactive,
    marginTop: normalize(20),
    justifyContent: 'space-between',
  },
  txtRB14: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
    textAlign: 'center',
  },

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
  carIcon: {
    height: normalize(25),
    width: normalize(40),
    resizeMode: 'contain',
  },
  listCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(10),
    alignItems: 'center',
    paddingVertical: normalize(6),
  },
  CarIcon: {
    height: normalize(35),
    width: normalize(35),
    resizeMode: 'center',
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
  drop: {
    height: normalize(14),
    width: normalize(14),
    resizeMode: 'contain',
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
  },
  profilePic: {
    height: normalize(45),
    width: normalize(45),
    resizeMode: 'contain',
  },
  star: {
    height: normalize(12),
    width: normalize(12),
    resizeMode: 'contain',
    marginTop: normalize(-5),
  },
  dropCon: {
    height: normalize(150),
    backgroundColor: COLORS.white,
    borderRadius: normalize(8),
    width: '90%',
    marginVertical: normalize(10),
    paddingHorizontal: normalize(10),
    borderWidth: normalize(1),
    borderColor: '#B4B4B4',
  },
});
