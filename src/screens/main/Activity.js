import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  Linking,
  RefreshControl,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, ICONS} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {useDispatch, useSelector} from 'react-redux';
import {
  getInvoiceRequest,
  myRideRequest,
} from '../../redux/reducer/ProfileReducer';
import {navigate} from '../../utils/helpers/RootNaivgation';
import Modal from 'react-native-modal';
import moment from 'moment';
import Loader from '../../utils/helpers/Loader';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import {useFocusEffect} from '@react-navigation/native';
var status = '';
const Activity = () => {
  const postReducer = useSelector(state => state.ProfileReducer);
  const [filterModal, setFilterModal] = useState(false);
  const [month, setMonth] = useState({
    month: moment(new Date()).format('MMM'),
    id: new Date().getMonth() + 1,
  });
  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useDispatch();
  const months = [
    {month: 'JAN', id: 1},
    {month: 'FEB', id: 2},
    {month: 'MAR', id: 3},
    {month: 'APR', id: 4},
    {month: 'MAY', id: 5},
    {month: 'JUN', id: 6},
    {month: 'JUL', id: 7},
    {month: 'AUG', id: 8},
    {month: 'SEP', id: 9},
    {month: 'OCT', id: 10},
    {month: 'NOV', id: 11},
    {month: 'DEC', id: 12},
  ];
  if (status == '' || status != postReducer?.profile_status) {
    switch (postReducer?.profile_status) {
      case 'Profile/getInvoiceRequest':
        status = postReducer?.profile_status;
        break;
      case 'Profile/getInvoiceSuccess':
        status = postReducer?.profile_status;
        console.log('DESIRED URL: ', postReducer?.getInvoiceResponse?.pdf_url);
        // Alert.alert(postReducer?.getInvoiceResponse?.pdf_url);
        Linking?.openURL(postReducer?.getInvoiceResponse?.pdf_url);
        break;
    }
  }
  useFocusEffect(
    React.useCallback(() => {
      dispatch(
        myRideRequest({month: month?.id, year: new Date()?.getFullYear()}),
      );
    }, [month]),
  );
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    console.log(JSON?.stringify(postReducer?.myRide));
    setTimeout(() => {
      setRefreshing(false);
      dispatch(
        myRideRequest({month: month?.id, year: new Date()?.getFullYear()}),
      );
    }, 2000);
  }, []);
  return (
    <SafeAreaView style={styles.mainCon}>
      <Loader visible={postReducer?.isLoading} />
      <Modal
        isVisible={filterModal}
        onBackdropPress={() => setFilterModal(false)}>
        <View style={styles.modalcon}>
          <View style={[styles.modalView, {backgroundColor: '#FFF'}]}>
            <FlatList
              data={months}
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity
                    style={{
                      padding: normalize(10),
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderBottomWidth: normalize(1),
                      marginHorizontal: normalize(10),
                    }}
                    onPress={() => {
                      setMonth(item);
                      setFilterModal(false);
                    }}>
                    <Text style={{textTransform: 'capitalize'}}>
                      {item?.month}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </View>
      </Modal>
      <View style={styles.topCon}>
        <View style={styles.headerCon}>
          <View style={{width: normalize(50)}} />
          <Text style={styles.txtMB}>History</Text>
          <TouchableOpacity
            style={styles.fa}
            onPress={() => {
              setFilterModal(true);
            }}>
            <Text style={[styles.txtRB12, {textTransform: 'capitalize'}]}>
              {month?.month}
            </Text>
            <View>
              <Image style={styles.dropdown} source={ICONS.BackIcon} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <View style={{marginTop: normalize(-100)}}>
        <FlatList
          bounces={false}
          data={postReducer?.myRides}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          renderItem={({item, index}) => {
            return (
              <View style={styles.listCon}>
                <View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <Text
                      style={{
                        color: COLORS?.black,
                        fontFamily: FONTS?.Regular,
                        fontSize: normalize(9),
                        paddingHorizontal: normalize(10),
                        paddingTop: normalize(10),
                        width: '70%',
                      }}>
                      Driver Name
                    </Text>
                    {/* : {item?.bookings?.user} */}
                    <Text
                      style={{
                        marginRight: normalize(10),
                        fontFamily: FONTS?.Medium,
                        fontSize: normalize(9),
                        paddingTop: normalize(10),
                        color: COLORS?.light_green,
                      }}>
                      {moment(new Date(item?.created_at)).format(
                        'Do MMM, YYYY',
                      )}
                    </Text>
                  </View>
                  <Text
                    style={{
                      color: COLORS?.black,
                      fontFamily: FONTS?.Bold,
                      fontSize: normalize(12),
                      paddingHorizontal: normalize(10),
                      // width: '70%',
                    }}>
                    {item?.bookings?.user}
                  </Text>
                  {item?.is_guest == '1' ? (
                    <Text
                      style={{
                        color: COLORS?.black,
                        fontFamily: FONTS?.Bold,
                        fontSize: normalize(12),
                        paddingHorizontal: normalize(10),
                        // width: '70%',
                      }}>
                      Guest Name: {item?.name}
                    </Text>
                  ) : null}
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingHorizontal: normalize(10),
                    }}>
                    {item?.bookings_reviews?.uuid == undefined ? (
                      <TouchableOpacity
                        onPress={() => {
                          navigate('Rating', {item: item});
                        }}
                        style={{
                          borderWidth: normalize(1),
                          paddingHorizontal: normalize(5),
                          paddingVertical: normalize(2),
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: normalize(5),
                          borderRadius: normalize(8),
                          borderColor: '#4252FF',
                        }}>
                        <Image
                          source={ICONS?.inactiveStar}
                          style={{
                            height: normalize(10),
                            width: normalize(10),
                            tintColor: '#4252FF',
                          }}
                          resizeMode="contain"
                        />
                        <Text style={{color: '#4252FF'}}>Rate</Text>
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity
                        onPress={() => {}}
                        style={{
                          borderWidth: normalize(1),
                          paddingHorizontal: normalize(5),
                          paddingVertical: normalize(2),
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: normalize(5),
                          borderRadius: normalize(8),
                          borderColor: '#4252FF',
                        }}>
                        <Image
                          source={ICONS?.inactiveStar}
                          style={{
                            height: normalize(10),
                            width: normalize(10),
                            tintColor: '#4252FF',
                          }}
                          resizeMode="contain"
                        />
                        <Text style={{color: '#4252FF'}}>
                          {item?.bookings_reviews?.rating}
                        </Text>
                      </TouchableOpacity>
                    )}
                    <Text style={[styles.txtRB12, {fontFamily: FONTS?.Bold}]}>
                      ₹{' '}
                      {item?.transaction?.amount
                        ? item?.transaction?.amount
                        : 0}
                    </Text>
                  </View>
                  <View style={{flexDirection: 'row', padding: normalize(10)}}>
                    <View
                      style={{
                        alignItems: 'center',
                        marginRight: normalize(12),
                      }}>
                      <Image style={styles.pin} source={ICONS.GreenPin} />
                      <FlatList
                        data={item?.to_address}
                        renderItem={({item, index}) => {
                          return (
                            <>
                              <View style={styles.dashLine} />
                              <Image style={styles.pin} source={ICONS.RedPin} />
                            </>
                          );
                        }}
                      />
                    </View>

                    <View
                      style={{
                        justifyContent: 'space-between',
                        width: '90%',
                      }}>
                      <Text
                        numberOfLines={3}
                        style={[styles.txtRB12, {fontSize: normalize(9)}]}>
                        {item?.from_address?.address}
                      </Text>
                      <FlatList
                        data={item?.to_address}
                        renderItem={({item, index}) => {
                          return (
                            <Text
                              numberOfLines={3}
                              style={[
                                styles.txtRB12,
                                {
                                  fontSize: normalize(9),
                                  marginTop:
                                    index != 0 ? normalize(5) : normalize(5),
                                },
                              ]}>
                              {item?.address}
                            </Text>
                          );
                        }}
                      />
                    </View>
                  </View>

                  <View style={styles.line} />

                  <View
                    style={{
                      ...styles.fa,
                      justifyContent: 'space-between',
                      paddingVertical: normalize(9),
                      paddingHorizontal: normalize(15),
                    }}>
                    <Text
                      style={{
                        ...styles.txtRB12,
                        color:
                          item?.status == 'Confirm'
                            ? '#4252FF'
                            : item?.status == 'Completed'
                            ? '#03DE73'
                            : COLORS.black,
                      }}>
                      {item?.status == 0
                        ? 'pending'
                        : item?.status == 1
                        ? 'Booked'
                        : item?.status == 2
                        ? 'on the way to rider'
                        : item?.status == 3
                        ? 'Reached Rider Location'
                        : item?.status == 4
                        ? 'Ride Started'
                        : item?.status == 5
                        ? 'Ride Completed'
                        : item?.status == 6
                        ? 'Ride Cancelled by driver'
                        : item?.status == 7
                        ? 'Ride Cancelled by rider'
                        : ''}
                    </Text>
                    {item?.status != 6 && item?.status != 7 ? (
                      <TouchableOpacity
                        style={{
                          backgroundColor: '#CAFFD9',
                          padding: normalize(10),
                          borderRadius: normalize(15),
                          flexDirection: 'row',
                          gap: normalize(5),
                        }}
                        onPress={() => {
                          dispatch(getInvoiceRequest({booking_id: item?.id}));
                          //
                        }}>
                        <Image
                          source={ICONS?.invoice}
                          style={{height: normalize(15), width: normalize(15)}}
                          resizeMode="contain"
                        />
                        <Text
                          style={{
                            textAlign: 'center',
                            color: COLORS?.light_green,
                          }}>
                          Invoice
                        </Text>
                      </TouchableOpacity>
                    ) : null}
                  </View>
                </View>
              </View>
            );
          }}
          ListFooterComponent={<View style={{height: normalize(250)}} />}
          ListEmptyComponent={() => {
            return (
              <View
                style={{
                  height: Dimensions?.get('window')?.height / 2,
                  width: Dimensions?.get('window')?.width,
                }}>
                <Text
                  style={{textAlign: 'center', fontFamily: FONTS?.SemiBold}}>
                  No data found
                </Text>
              </View>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Activity;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  topCon: {
    height: normalize(200),
    width: '100%',
    backgroundColor: COLORS.yellow,
  },
  pin: {
    height: normalize(21),
    width: normalize(21),
    resizeMode: 'contain',
  },
  headerCon: {
    marginTop: normalize(35),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: normalize(18),
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(15),
    color: '#262628',
    textAlign: 'center',
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
  },
  fa: {flexDirection: 'row', alignItems: 'center'},
  dropdown: {
    height: normalize(15),
    width: normalize(9),
    resizeMode: 'contain',
    transform: [{rotate: '270deg'}],
    marginHorizontal: normalize(10),
  },
  arr: {
    height: normalize(12),
    width: normalize(9),
    resizeMode: 'contain',
    transform: [{rotate: '180deg'}],
    marginLeft: normalize(8),
    tintColor: COLORS.inactiveTab,
  },

  line: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.inactive,
  },
  dashLine: {
    height: normalize(15),
    borderWidth: normalize(1),
    borderColor: COLORS.inactiveTab,
    borderStyle: 'dashed',
    width: 0,
    alignSelf: 'center',
  },
  listCon: {
    marginHorizontal: normalize(20),
    borderRadius: normalize(8),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    backgroundColor: 'white',
    overflow: 'hidden',
    marginBottom: normalize(15),
  },
});
