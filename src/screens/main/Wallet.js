import {
  FlatList,
  Image,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, ICONS} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {useDispatch, useSelector} from 'react-redux';
import Toast from '../../utils/helpers/Toast';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import RazorpayCheckout from 'react-native-razorpay';
import {
  getUserDetailRequest,
  reedemHistoryRequest,
  walletCreditRequest,
  walletHistoryRequest,
  walletOrderIdCreateRequest,
  walletUpdateRequest,
} from '../../redux/reducer/ProfileReducer';
import moment from 'moment';
import Modal from 'react-native-modal';
import constants from '../../utils/helpers/constants';
import Loader from '../../utils/helpers/Loader';
import {useFocusEffect} from '@react-navigation/native';
var status = '';
const Wallet = () => {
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
  const [amount, setAmount] = useState('');
  const postReducer = useSelector(state => state.ProfileReducer);
  const [filterModal, setFilterModal] = useState(false);
  const [isWallet, setIsWallet] = useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const dispatch = useDispatch();

  if (status == '' || status != postReducer?.profile_status) {
    switch (postReducer?.profile_status) {
      case 'Profile/walletOrderIdCreateRequest':
        status = postReducer?.profile_status;
        break;
      case 'Profile/walletOrderIdCreateSuccess':
        status = postReducer?.profile_status;
        var options = {
          description: 'Credits towards consultation',
          // image: 'https://i.imgur.com/3g7nmJC.png',
          currency: 'INR',
          key: constants?.RAZOR_PAY_KEY, // Your api key
          order_id: postReducer?.walletRequest?.order_id,
          amount: postReducer?.walletRequest?.amount,
          // name: 'foo',
          prefill: {
            email: postReducer?.getUserDetailRes?.email,
            contact: postReducer?.getUserDetailRes?.mobile_number,
            name: postReducer?.getUserDetailRes?.full_name,
          },
          theme: {color: COLORS?.yellow},
        };
        console.log(options);
        RazorpayCheckout.open(options)
          .then(data => {
            IsInternetConnected()
              .then(() => {
                dispatch(
                  walletUpdateRequest({
                    id: postReducer?.walletRequest?.id,
                    order_id: postReducer?.walletRequest?.order_id,
                    amount: postReducer?.walletRequest?.amount,
                    response: JSON?.stringify(data),
                  }),
                );
              })
              .catch(() => {
                Toast('Network connection error');
              });
            // alert(`Success: ${data.razorpay_payment_id}`);
          })
          .catch(error => {
            // handle failure
            // alert(`Error: ${error.code} | ${error.description}`);
          });
        break;
    }
  }
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      IsInternetConnected()
        .then(() => {
          dispatch(getUserDetailRequest());
          dispatch(reedemHistoryRequest());
          dispatch(
            walletHistoryRequest({
              amount: Number(amount),
              comment: 'Add to wallet',
            }),
          );
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }, 2000);
  }, []);
  useFocusEffect(
    React.useCallback(() => {
      IsInternetConnected()
        .then(() => {
          dispatch(getUserDetailRequest());
          dispatch(reedemHistoryRequest());
          dispatch(
            walletHistoryRequest({
              amount: Number(amount),
              comment: 'Add to wallet',
            }),
          );
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }, []),
  );

  useEffect(() => {}, []);
  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView
        style={styles.mainCon}
        bounces={false}
        showsVerticalScrollIndicator={false}
        freshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <Loader visible={postReducer?.isLoading} />
        <Modal
          isVisible={filterModal}
          onBackdropPress={() => setFilterModal(false)}>
          <View style={styles.modalcon}>
            <View style={styles.modalView}>
              <View style={styles.CheckCon}>
                <Image style={styles.CheckIcon} source={ICONS.check} />
              </View>
              <Text style={{...styles.txtM, marginVertical: normalize(5)}}>
                Booking Successful
              </Text>
              <Text
                style={{...styles.txtR, color: '#8A8A8F', textAlign: 'center'}}>
                Your booking has been confirmed. Driver will pickup you in 2
                minutes.
              </Text>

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
                    setModalVisible(false), navigate('Booking2');
                  }}>
                  <Text style={{...styles.txtRB14, color: COLORS.red}}>
                    Done
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
        <View style={styles.topCon}>
          <TouchableOpacity
            style={{
              borderWidth: normalize(1),
              borderColor: COLORS?.yellow,
              paddingHorizontal: normalize(10),
              width: '48%',
              backgroundColor: isWallet ? COLORS?.yellow : COLORS?.white,
              paddingVertical: normalize(5),
            }}
            onPress={() => {
              setIsWallet(true);
            }}>
            <Text
              style={{
                ...styles.txtMB,
                color: isWallet ? COLORS?.white : COLORS?.black,
              }}>
              Wallet
            </Text>
            <View style={[styles.fa, {alignItems: 'center'}]}>
              <Image
                source={ICONS.DarkWallet}
                style={{
                  height: normalize(50),
                  width: normalize(50),
                  resizeMode: 'contain',
                }}
              />
              <Text
                style={{
                  ...styles.txtMB,
                  fontSize: normalize(18),
                  color: isWallet ? COLORS?.white : COLORS?.black,
                  marginTop: normalize(5),
                }}>
                ₹ {postReducer?.getUserDetailRes?.wallet_total_balance}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              borderWidth: normalize(1),
              borderColor: COLORS?.yellow,
              paddingHorizontal: normalize(10),
              width: '48%',
              backgroundColor: !isWallet ? COLORS?.yellow : COLORS?.white,
              paddingVertical: normalize(5),
            }}
            onPress={() => {
              setIsWallet(false);
            }}>
            <Text
              style={{
                ...styles.txtMB,
                color: !isWallet ? COLORS?.white : COLORS?.black,
              }}>
              Reward
            </Text>
            <View style={[styles.fa, {alignItems: 'center'}]}>
              <Image
                source={ICONS.DarkWallet}
                style={{
                  height: normalize(50),
                  width: normalize(50),
                  resizeMode: 'contain',
                }}
              />
              <Text
                style={{
                  ...styles.txtMB,
                  fontSize: normalize(18),
                  color: !isWallet ? COLORS?.white : COLORS?.black,
                  marginTop: normalize(5),
                }}>
                ₹ {postReducer?.getUserDetailRes?.is_reward}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        {isWallet ? (
          <View style={{marginHorizontal: normalize(18)}}>
            <View style={styles.recCon}>
              <TextInput
                style={styles.input}
                placeholder="Enter Amount"
                placeholderTextColor={COLORS.black}
                value={amount}
                onChangeText={item => {
                  setAmount(item);
                }}
              />
              <TouchableOpacity
                style={styles.btn}
                onPress={() => {
                  if (amount == '') {
                    Toast('Amount required');
                  } else {
                    IsInternetConnected()
                      .then(() => {
                        dispatch(
                          walletOrderIdCreateRequest({
                            amount: Number(amount),
                          }),
                        );
                      })
                      .catch(() => {
                        Toast('Network connection problem');
                      });
                    setAmount('');
                  }
                }}>
                <Text
                  style={{
                    ...styles.txtMB,
                    fontSize: normalize(12),
                    color: COLORS?.white,
                  }}>
                  Recharge
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.btncon}>
              <TouchableOpacity
                style={styles.amountbtn}
                onPress={() => {
                  setAmount('10');
                }}>
                <Text style={styles.txtRB12}>₹ 10</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.amountbtn}
                onPress={() => {
                  setAmount('50');
                }}>
                <Text style={styles.txtRB12}>₹ 50</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.amountbtn}
                onPress={() => {
                  setAmount('100');
                }}>
                <Text style={styles.txtRB12}>₹ 100</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.amountbtn}
                onPress={() => {
                  setAmount('500');
                }}>
                <Text style={styles.txtRB12}>₹ 500</Text>
              </TouchableOpacity>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginVertical: normalize(25),
              }}>
              <View style={{}} />
              <Text
                style={{
                  ...styles.txtMB,
                  fontSize: normalize(12),
                }}>
                Transactions History
              </Text>
            </View>

            <View>
              {postReducer?.walletHistory?.map((item, index) => {
                return (
                  <View
                    style={[
                      styles.listCon,
                      {
                        paddingRight: normalize(10),
                        width: '100%',
                      },
                    ]}>
                    <View style={[styles.fa, {width: '80%'}]}>
                      <View style={styles.namecircle}>
                        <Text style={{color: '#D346F0', fontSize: 20}}>
                          {'M'}
                        </Text>
                      </View>
                      <View>
                        <Text style={styles.txtRB12}>{'Me'}</Text>
                        <Text style={[styles.txtRB10, {width: '80%'}]}>
                          Transaction ID :{item?.transaction_id}
                        </Text>
                        <Text style={styles.txtRB10}>
                          Date :{moment(item?.date).format('Do MMM, YYYY')}
                        </Text>
                      </View>
                    </View>
                    <Text
                      style={{
                        ...styles.txtRB12,
                        color:
                          item?.transaction_type != 'Credited'
                            ? COLORS.red
                            : '#03DE73',
                      }}>
                      {item?.transaction_type != 'Credited' ? '-' : '+'} ₹{' '}
                      {item?.amount}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        ) : (
          <View style={{marginHorizontal: normalize(18)}}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginVertical: normalize(25),
              }}>
              <View style={styles.CalendarIcon} />
              <Text
                style={{
                  ...styles.txtMB,
                  fontSize: normalize(12),
                }}>
                Reward History
              </Text>
            </View>

            <View>
              {postReducer?.reedemHistory?.map((item, index) => {
                return (
                  <View style={styles.listCon}>
                    <View style={styles.fa}>
                      <View style={styles.namecircle}>
                        <Text style={{color: '#D346F0', fontSize: 20}}>
                          {'M'}
                        </Text>
                      </View>
                      <View style={{width: '72%'}}>
                        <Text style={[styles.txtRB12]}>{item?.comment}</Text>
                        {/* <Text style={styles.txtRB10}>
                          Transaction ID :{item?.transaction_id}
                        </Text> */}
                        <Text style={styles.txtRB10}>
                          Date :{moment(item?.date).format('Do MMM, YYYY')}
                        </Text>
                      </View>
                    </View>
                    <Text
                      style={{
                        ...styles.txtRB12,
                        color:
                          item?.transaction_type != 'CREDIT'
                            ? COLORS.red
                            : '#03DE73',
                      }}>
                      {item?.transaction_type != 'CREDIT' ? '-' : '+'} ₹{' '}
                      {item?.reward_amount}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Wallet;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  topCon: {
    // height: normalize(160),
    width: '100%',
    // backgroundColor: COLORS.yellow,
    alignItems: 'center',
    marginTop: normalize(40),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(20),
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(13),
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
    height: '90%',
    width: '29%',
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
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
    marginTop: normalize(15),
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
});
