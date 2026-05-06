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
import {goBack, navigate} from '../../utils/helpers/RootNaivgation';
import TextInputItem from '../../components/TextInputItem';
import {useDispatch, useSelector} from 'react-redux';
import {
  editAddressRequest,
  getBookingFareRequest,
  getUserDetailRequest,
  savedAddressRequest,
  tempuraryStoreAddress,
} from '../../redux/reducer/ProfileReducer';
import MapView, {Marker} from 'react-native-maps';
import constants from '../../utils/helpers/constants';
import MyStatusBar from '../../utils/helpers/MyStatusBar';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import Geolocation from '@react-native-community/geolocation';
import Toast from '../../utils/helpers/Toast';
import _, {isEmpty} from 'lodash';
import axios from 'axios';
const EditNewPlace = props => {
  const dispatch = useDispatch();
  const postReducer = useSelector(state => state.ProfileReducer);
  const [tab, setTab] = useState(0);
  const [to, setTo] = useState('');
  const [from, setFrom] = useState(postReducer?.from_locaion);
  const [isModalVisible, setModalVisible] = useState(false);
  const [keyBoardAppear, setKeyBoardAppear] = useState(false);
  const [toLocations, setToLocations] = useState(
    postReducer?.to_locations?.length > 0
      ? postReducer?.to_locations
      : [{location: ''}],
  );
  const [tag, setTag] = useState('');
  const [openAddressModal, setOpenAddressModal] = useState(false);
  const [isPickup, setIsPickup] = useState(false);
  const [isDropOf, setIsDropOf] = useState(false);
  const [arrayIndex, setArrayIndex] = useState(0);
  const [locationList, setLocationList] = useState([]);
  const [currentLocation, setCurrentLocation] = useState({});
  // useEffect(() => {
  //   setTimeout(() => setModalVisible(true), 2000);
  // }, []);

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

  useEffect(() => {
    setFrom(props?.route?.params?.item?.address);
    setTag(props?.route?.params?.item?.name);
    // dispatch(getUserDetailRequest());
    // getLocation();
  }, []);
  // async function getLocation() {
  //   await Geolocation.getCurrentPosition(
  //     position => {
  //       console.log('POSITION: ', position?.coords?.latitude);
  //       // getValue(position?.coords?.latitude, position?.coords?.longitude);
  //       // setLatitude(position?.coords?.latitude);
  //       // setLongitude(position?.coords?.longitude);

  //       getAddressFromCoordinates(
  //         position?.coords?.latitude,
  //         position?.coords?.longitude,
  //       );
  //     },
  //     error => {
  //       console.log('Error: ', error);
  //     },
  //     {
  //       enableHighAccuracy: false,
  //       timeout: 20000,
  //       maximumAge: 3600000,
  //     },
  //   );
  // }
  // const getAddressFromCoordinates = async (latitude, longitude) => {
  //   axios(
  //     'https://maps.googleapis.com/maps/api/geocode/json?address= ' +
  //       latitude +
  //       ',' +
  //       longitude +
  //       '&key=' +
  //       constants.GOOGLE_API_KEY,
  //   )
  //     .then(responseJson => {
  //       console.log(responseJson);
  //       if (responseJson.data.status === 'OK') {
  //         console.log(responseJson?.data?.results?.[0]?.formatted_address);
  //         setFrom({
  //           lat: latitude,
  //           lng: longitude,
  //           description: responseJson?.data?.results?.[0]?.formatted_address,
  //         });
  //         setCurrentLocation({
  //           lat: latitude,
  //           lng: longitude,
  //           description: responseJson?.data?.results?.[0]?.formatted_address,
  //         });
  //         // setSortAddress(
  //         //   responseJson?.data?.results?.[0]?.address_components?.[3].long_name,
  //         // );
  //         // setCurrentAddress(
  //         //   responseJson?.data?.results?.[0]?.formatted_address,
  //         // );
  //         // console.log(
  //         //   'Get Address: ',
  //         //   responseJson?.data?.results?.[0]?.address_components[4]?.long_name,
  //         // );
  //         // setCity(
  //         //   responseJson?.data?.results?.[0]?.address_components[4]?.long_name,
  //         // );
  //         // console.log(responseJson?.data?.results?.[0]?.formatted_address);
  //         // resolve(responseJson?.results?.[0]?.formatted_address);
  //       } else {
  //         console.log('no hello');
  //         //reject('not found');
  //       }
  //     })
  //     .catch(error => {
  //       console.log(error);
  //       //reject(error);
  //     });
  // };

  const debounceData = useCallback(
    _.debounce(text => {
      getLocationData(text);
    }, 500),
    [],
  );

  const _onChangeText = text => {
    console.log(text);
    debounceData(text);
  };

  async function getLocationData(text) {
    console.log('FROM GET LOCATION: ', text);
    try {
      let response = await axios({
        method: 'GET',
        url: `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${text}&language=en&components=country:in&key=${constants.GOOGLE_API_KEY}`,
      });

      if (response.data.status == 'OK') {
        console.log(response?.data?.predictions);
        console.log(response?.data?.geometry);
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
      console.log('response', response);

      if (response.data.status == 'OK') {
        // let _res = response?.data.results;
        const details = response.data.result.geometry.location;
        // setFrom({...data, ...details});
        // console.log(response);
        setFrom({...item, ...details});
      }
    } catch (error) {
      setLoader(false);

      console.log(error);
      return null;
    }
  }

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.white}}>
      <MyStatusBar />
      <TouchableOpacity
        style={{paddingHorizontal: normalize(20)}}
        onPress={() => {
          goBack();
        }}>
        <Image
          source={ICONS?.BackIcon}
          style={{height: normalize(15), width: normalize(15)}}
          resizeMode="contain"
        />
      </TouchableOpacity>
      {/* <Image
        style={{
          height: normalize(50),
          width: normalize(30),
          resizeMode: 'contain',
          alignSelf: 'center',
          marginTop: '20%',
        }}
        source={ICONS.RedPin}
      /> */}

      <KeyboardAvoidingView style={styles.fa}>
        <View style={{marginTop: normalize(10)}}>
          <TextInput
            placeholder="Enter tag"
            placeholderTextColor={COLORS.black}
            style={styles.txtRB}
            value={tag}
            onChangeText={e => {
              console.log(e);
              setTag(e);
            }}
          />
          <Text style={styles.txtRG}>PICKUP</Text>
          <TouchableOpacity
            style={styles.srcCon}
            onPress={() => {
              // setOpenAddressModal(true);
              // setIsPickup(true);
            }}>
            <TextInput
              placeholder="My location"
              placeholderTextColor={COLORS.black}
              style={styles.txtRB}
              value={from?.description}
              onChangeText={e => {
                console.log(e);
                setFrom({...from, description: e});
                _onChangeText(e);
                setIsPickup(true);
              }}
              onBlur={() => {}}
              onPressIn={() => {}}
            />

            <TouchableOpacity
              onPress={() => {
                setFrom('');
              }}>
              <Image style={styles.crossicon} source={ICONS.Cross} />
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
      <FlatList
        style={{paddingHorizontal: normalize(10)}}
        data={locationList}
        renderItem={({item, index}) => {
          return (
            <TouchableOpacity
              style={{}}
              onPress={() => {
                console.log(item);
                setFrom(item);
                setIsPickup(false);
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
      <TouchableOpacity
        style={{
          position: 'absolute',
          bottom: normalize(10),
          backgroundColor: COLORS?.lemon,
          borderRadius: normalize(10),
          padding: normalize(10),
          width: '90%',
          alignItems: 'center',
          alignSelf: 'center',
        }}
        onPress={() => {
          console.log(from);
          if (from.location == '') {
            Toast('Please put the addresses');
            return;
          } else if (tag == '') {
            Toast('Please put the tag');
          } else {
            dispatch(
              editAddressRequest({
                uuid: props?.route?.params?.item?.uuid,
                name: tag,
                full_address: from.description,
                address: from,
                latitude: from?.lat,
                longitude: from?.lng,
              }),
            );
          }
        }}>
        <Text style={{fontWeight: '800'}}>OK</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default EditNewPlace;

const styles = StyleSheet.create({
  map: {
    ...StyleSheet.absoluteFillObject,
  },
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
    backgroundColor: COLORS.white,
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
    width: '90%',
    height: normalize(40),
    alignItems: 'center',
    borderBottomWidth: normalize(1),
    borderBottomColor: COLORS?.boder,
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
    marginBottom: normalize(10),
    marginTop: normalize(8),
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
  crntBtn: {
    alignSelf: 'flex-end',
    position: 'absolute',
    bottom: Dimensions.get('window').height * 0.45,
  },
  crntIcon: {
    height: normalize(47),
    width: normalize(47),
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
});

const styless = StyleSheet.create({
  centeredView: {
    maxHeight:
      Platform.OS == 'ios'
        ? Dimensions?.get('window')?.height / 2.2
        : Dimensions?.get('window')?.height / 2,
    width: '100%',
    paddingTop: 10,
    // paddingHorizontal: 30,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopEndRadius: 20,
  },
  modalView: {
    paddingHorizontal: 20,
    paddingTop: 20,
    // margin: 20,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    //   textAlign: "center"
  },
  modalText: {
    marginBottom: 15,
    //   textAlign: "center"
  },
});
