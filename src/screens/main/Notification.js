import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, ICONS} from '../../themes/Themes';
import {goBack} from '../../utils/helpers/RootNaivgation';
import normalize from '../../utils/helpers/normalize';
import {useDispatch, useSelector} from 'react-redux';
import {
  deleteNotificationRequest,
  getNotificationListRequest,
} from '../../redux/reducer/ProfileReducer';

const Notification = () => {
  const {notificationList} = useSelector(e => e.ProfileReducer);
  const [selectedNotification, setSelectedNotification] = useState('');
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getNotificationListRequest());
  }, []);
  const data = [
    {
      title: 'System',
      des: 'Your booking #1234 has been success',
    },
    {
      title: 'Promotion',
      des: 'Invite friends - Get 3 coupons each!',
    },
    {
      title: 'Promotion',
      des: 'Invite friends - Get 3 coupons each!',
    },

    {
      title: 'System',
      des: 'Your booking #1205 has been cancelled',
    },
    {
      title: 'System',
      des: 'Thank you! Your transaction is completed',
    },
    {
      title: 'Promotion',
      des: 'Invite friends - Get 3 coupons each!',
    },
  ];
  return (
    <SafeAreaView style={styles.mainCon}>
      <View style={styles.headerCon}>
        <TouchableOpacity onPress={() => goBack()}>
          <Image style={styles.dropdown} source={ICONS.BackIcon} />
        </TouchableOpacity>
        <Text style={styles.txtMB}>Notification</Text>

        <TouchableOpacity
          onPress={() => {
            Alert.alert('', 'Are you sure to delete all notifications?', [
              {
                text: 'Yes',
                onPress: () => {
                  dispatch(
                    deleteNotificationRequest({
                      id: selectedNotification ? selectedNotification : '',
                    }),
                  );
                },
              },
              {
                text: 'Cancel',
                onPress: () => console.log('Cancel Pressed'),
                style: 'cancel',
              },
              {text: 'OK', onPress: () => console.log('OK Pressed')},
            ]);
          }}>
          <Image style={styles.DeleteIcon} source={ICONS.Delete} />
        </TouchableOpacity>
      </View>

      <View>
        <FlatList
          bounces={false}
          data={notificationList}
          showsVerticalScrollIndicator={false}
          renderItem={({item, index}) => {
            return (
              <TouchableOpacity
                style={[
                  styles.fa,
                  {
                    backgroundColor:
                      selectedNotification == item?.id ? '#DDD' : '#FFF',
                  },
                ]}
                onPress={() => {
                  if (selectedNotification != item?.id)
                    setSelectedNotification(item?.id);
                  else setSelectedNotification('');
                }}>
                <View style={styles.iconcircle}>
                  <View style={styles.iconcircle2}>
                    <Image style={styles.CheckIcon} source={ICONS.check} />
                  </View>
                </View>

                <View style={{width: '80%'}}>
                  <Text numberOfLines={1} style={styles.txtRB12}>
                    {item?.title}
                  </Text>
                  <Text numberOfLines={1} style={styles.txtRB12}>
                    {item?.description}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }}
          ListEmptyComponent={() => {
            return (
              <View
                style={{
                  height: '100%',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    color: COLORS?.red,
                    fontFamily: FONTS?.Bold,
                    fontSize: normalize(14),
                  }}>
                  No notification present
                </Text>
              </View>
            );
          }}
          ListFooterComponent={<View style={{height: normalize(100)}} />}
        />
      </View>
    </SafeAreaView>
  );
};

export default Notification;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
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
    fontSize: normalize(16),
    color: '#262628',
    textAlign: 'center',
  },
  dropdown: {
    height: normalize(18),
    width: normalize(12),
    resizeMode: 'contain',
  },
  DeleteIcon: {
    height: normalize(20),
    width: normalize(20),
    resizeMode: 'contain',
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
  },
  iconcircle: {
    height: normalize(45),
    width: normalize(45),
    borderRadius: normalize(100),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F1F1',
    marginRight: normalize(10),
  },
  iconcircle2: {
    height: normalize(25),
    width: normalize(25),
    borderRadius: normalize(100),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4252FF',
  },
  fa: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalize(18),
    paddingVertical: normalize(16),
    overflow: 'hidden',
    borderBottomWidth: normalize(1),
    borderBlockColor: COLORS.inactive,
  },
  CheckIcon: {
    height: normalize(10),
    width: normalize(10),
    resizeMode: 'center',
    tintColor: COLORS.white,
  },
});
