import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  PermissionsAndroid,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {useNavigation} from '@react-navigation/native';
import Geolocation from '@react-native-community/geolocation';
import {
  getCurrentCabRequest,
  setDefaultLatLong,
} from '../../redux/reducer/ProfileReducer';
import {useDispatch} from 'react-redux';
import Modal from 'react-native-modal';
import _, {isEmpty} from 'lodash';
import axios from 'axios';
import constants from '../../utils/helpers/constants';

const CurrentLocation = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [addressModalVisible, setAddressModalVisible] = useState(false);
  const [from, setFrom] = useState('');
  const [locationList, setLocationList] = useState([]);
  function locAccess() {
    try {
      if (Platform.OS === 'android') {
        (async function () {
          console.log('Try to call');
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          );
          console.log(
            'Permission Response: ',
            PermissionsAndroid.RESULTS.GRANTED,
            granted,
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            getLocation();
          } else {
            console.log('Execute here');
          }
        })();
      } else {
        // getLocationforIOS();
      }
    } catch (err) {
      console.log('Catch: ', err);
    }
  }

  async function getLocation() {
    await Geolocation.getCurrentPosition(
      position => {
        console.log('POSITION: ', position?.coords?.latitude);
        // getValue(position?.coords?.latitude, position?.coords?.longitude);

        dispatch(
          setDefaultLatLong({
            latitude: position?.coords?.latitude,
            longitude: position?.coords?.longitude,
          }),
        );
        // getCurrentCabRequest({
        //   lat: position?.coords?.latitude,
        //   lng: position?.coords?.longitude,
        // }),
      },
      error => {
        console.log('Error: ', error);
      },
      {
        enableHighAccuracy: false,
        timeout: 20000,
        maximumAge: 3600000,
      },
    );
  }

  function getLocationforIOS() {
    console.log('Calling here');
    Geolocation.getCurrentPosition(
      position => {
        console.log('POSITION: ', position);
        // getAddressFromCoordinates(
        //   position?.coords?.latitude,
        //   position?.coords?.longitude,
        // );
      },
      error => {
        console.log(error);
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 3600000,
      },
    );
  }
  const _onChangeText = text => {
    console.log(text);
    debounceData(text);
  };
  const debounceData = useCallback(
    _.debounce(text => {
      getLocationData(text);
    }, 500),
    [],
  );

  async function getLocationData(text) {
    console.log('FROM GET LOCATION: ', text);
    try {
      let response = await axios({
        method: 'GET',
        url: `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${text}&language=en&components=country:in&key=${constants.GOOGLE_API_KEY}`,
      });

      if (response.data.status == 'OK') {
        console.log(response?.data?.predictions);
        setLocationList(response?.data?.predictions);
        //setFrom({...from, description: e});
        // setLocationData(response.data.predictions);  details?.geometry?.location
      } else {
        // setLocationData([]);
      }

      console.log(response);
    } catch (error) {
      console.log(error);
      // setLocationData([]);
    }
  }

  async function getAddress(item) {
    let place_id = item.place_id;
    try {
      let response = await axios({
        method: 'GET',
        url: `https://maps.googleapis.com/maps/api/place/details/json?placeid=${place_id}&key=${constants.GOOGLE_API_KEY}`,
      });
      console.log(
        'response ARRAY DISPLAY IN CONSOLE LOG: ',
        response?.data?.result?.geometry?.location,
      );

      if (response.data.status == 'OK') {
        // let _res = response?.data.results;
        const details = response.data.result.geometry.location;
        setFrom({...item, ...details});
        setAddressModalVisible(false);
        dispatch(
          setDefaultLatLong({
            latitude: response.data.result.geometry.location?.lat,
            longitude: response.data.result.geometry.location?.lng,
          }),
        );
        navigation.navigate('SignIn');
      }
    } catch (error) {
      console.log(error);
      return null;
    }
  }
  return (
    <SafeAreaView style={styles.container}>
      <Modal
        isVisible={addressModalVisible}
        animationIn={'slideInUp'}
        animationOut={'slideOutDown'}
        animationInTiming={800}
        animationOutTiming={800}
        backdropTransitionOutTiming={0}
        onBackdropPress={() => {
          setAddressModalVisible(false);
        }}
        onBackButtonPress={() => {
          setAddressModalVisible(false);
        }}
        style={{margin: 0}}>
        <View style={styles.conntainer}>
          <TextInput
            placeholder="My location"
            placeholderTextColor={COLORS.black}
            style={styles.txtRB}
            value={from?.description}
            onChangeText={e => {
              console.log(e);
              setFrom({...from, description: e});
              _onChangeText(e);
            }}
            onBlur={() => {}}
            onPressIn={() => {}}
          />
          <FlatList
            style={{paddingHorizontal: normalize(10)}}
            keyboardShouldPersistTaps={'handled'}
            data={locationList}
            renderItem={({item, index}) => {
              return (
                <TouchableOpacity
                  style={{}}
                  onPress={() => {
                    setFrom(item);
                    // setIsPickup(false);
                    setLocationList([]);
                    getAddress(item);
                  }}>
                  <View style={[styles.line]} />
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Image
                      style={{
                        height: normalize(30),
                        width: normalize(20),
                        resizeMode: 'contain',
                        alignSelf: 'center',
                        // tintColor: COLORS?.light_green,
                      }}
                      source={ICONS.RedPin}
                    />
                    <Text style={[styles.txtRG, {color: '#666'}]}>
                      {item?.description}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </Modal>
      <Image source={IMAGES.LanguageTopImg} style={styles.icon} />

      <Text style={styles.txtb}>Hi, nice to meet you!</Text>

      <Text style={styles.txtr13}>
        Choose your location to start find{'\n'}cars around you.
      </Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => {
          locAccess();
          navigation.navigate('SignIn');
        }}>
        <Image source={ICONS.Location} style={styles.locArrow} />
        <Text style={styles.txtr13}>Use current location</Text>
      </TouchableOpacity>

      <Text
        style={{
          ...styles.txtr13,
          color: COLORS.red,
          textDecorationLine: 'underline',
          marginTop: normalize(30),
        }}
        onPress={() => {
          //
          setAddressModalVisible(true);
        }}>
        Select it manually
      </Text>

      {/* <Text style={styles.txtr}>Terms and Conditions | Privacy Policy</Text> */}
    </SafeAreaView>
  );
};

export default CurrentLocation;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: 'center',
  },

  icon: {
    height: normalize(180),
    width: '100%',
    resizeMode: 'stretch',
    marginVertical: normalize(40),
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
    marginVertical: normalize(10),
    position: 'absolute',
    bottom: normalize(0),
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
    paddingHorizontal: normalize(40),
    paddingVertical: normalize(10),
    borderRadius: normalize(8),
    borderWidth: normalize(2),
    borderColor: '#FFD039',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: normalize(20),
  },
  conntainer: {
    height: normalize(160),
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: COLORS.white,
    paddingVertical: normalize(20),
    borderTopLeftRadius: normalize(15),
    borderTopRightRadius: normalize(15),
  },
  txtRB: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
    width: normalize(200),
    height: normalize(40),
    borderBottomWidth: normalize(1),
    width: '95%',
    marginHorizontal: normalize(10),
    // backgroundColor: '#0F0',
    // alignItems: 'center',
  },
  txtRG: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.inactiveTab,
  },
});
