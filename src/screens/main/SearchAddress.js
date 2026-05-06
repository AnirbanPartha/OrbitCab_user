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
  chooseCarUpdate,
  getAddressRequest,
  getBookingFareRequest,
  getServiceAreaCityDataSearchRequest,
  getUserDetailRequest,
  tempuraryStoreAddress,
} from '../../redux/reducer/ProfileReducer';
import MapView, {Marker} from 'react-native-maps';
import constants from '../../utils/helpers/constants';
import MyStatusBar from '../../utils/helpers/MyStatusBar';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import Geolocation from '@react-native-community/geolocation';
import Toast from '../../utils/helpers/Toast';
import _ from 'lodash';
import axios from 'axios';
import Loader from '../../utils/helpers/Loader';
import {isPointInPolygon} from 'geolib';
var status = '';
const SearchAddress = () => {
  const dispatch = useDispatch();
  const postReducer = useSelector(state => state.ProfileReducer);
  const [tab, setTab] = useState(0);
  const [to, setTo] = useState('');
  const [from, setFrom] = useState('');
  const [temporaryForm, setTemporaryForm] = useState(postReducer?.from_locaion);
  const [isModalVisible, setModalVisible] = useState(false);
  const [keyBoardAppear, setKeyBoardAppear] = useState(false);
  const [toLocations, setToLocations] = useState(
    !isEmpty(postReducer?.to_locations) && postReducer?.to_locations?.length > 0
      ? postReducer?.to_locations
      : [{location: ''}],
  );
  const [openAddressModal, setOpenAddressModal] = useState(false);
  const [isPickup, setIsPickup] = useState(false);
  const [isDropOf, setIsDropOf] = useState(false);
  const [arrayIndex, setArrayIndex] = useState(0);
  const [locationList, setLocationList] = useState([]);
  const [currentLocation, setCurrentLocation] = useState({});
  const [isInsideTheCity, setIsInsideTheCity] = useState(false);
  const [latitude, setLatitude] = useState(0);
  const [longitude, setLongitude] = useState(0);
  const [dropoffTempLocation, setDropOffTempLocation] = useState([]);
  const [zone, setZone] = useState('');
  function isEmpty(item) {
    if (item == '' || item == null || item == undefined) return true;
    return false;
  }

  if (status == '' || status != postReducer?.profile_status) {
    switch (postReducer?.profile_status) {
      case 'Profile/getServiceAreaCityDataSearchRequest':
        status = postReducer?.profile_status;

        break;
      case 'Profile/getServiceAreaCityDataSearchSuccess':
        status = postReducer?.profile_status;
        console.log(
          'STATUS: ',
          postReducer?.profile_status,
          status == '' || status != postReducer?.profile_status,
        );
        console.log('COMING HERE');
        if (!isEmpty(postReducer?.fullCityData?.data) && isPickup) {
          const isInside = isPointInPolygon(
            {latitude: temporaryForm?.lat, longitude: temporaryForm?.lng},
            postReducer?.fullCityData?.data,
          );

          if (isInside) {
            console.log('User is inside the polygon');
            setFrom(temporaryForm);
            setIsInsideTheCity(true);
          } else {
            setFrom('');
            Toast('Address is out side the polygon');
          }
          //
          break;
        } else if (!isEmpty(postReducer?.fullCityData?.data) && isDropOf) {
          console.log(from?.lat);
          const isInside = isPointInPolygon(
            {latitude: from?.lat, longitude: from?.lng},
            postReducer?.fullCityData?.data,
          );

          if (isInside) {
            var flag = true;
            let isInside2 = true;
            for (let i = 0; i <= dropoffTempLocation?.length - 1; i++) {
              isInside2 = isPointInPolygon(
                {
                  latitude: dropoffTempLocation?.[i]?.location?.lat,
                  longitude: dropoffTempLocation?.[i]?.location?.lng,
                },
                postReducer?.fullCityData?.data,
              );
              if (!isInside2) {
                flag = false;
                break;
              }
            }
            if (flag) {
              console.log('User is inside the polygon');
              // setFrom(temporaryForm);
              setToLocations(dropoffTempLocation);
              setIsInsideTheCity(true);
            }
          } else {
            console.log('User is outside the polygon');
            Toast('From location and drop location has different zone');
            if (isDropOf) {
              var arr = [...dropoffTempLocation];
              arr[arrayIndex].location = '';
              setToLocations(arr);
            }
          }

          break;
        } else {
          // console.log('User is outside the polygon');
          // Toast('User is outside the polygon');
          if (isPickup) setFrom('');
          if (isDropOf) {
            var arr = [...dropoffTempLocation];
            arr[arrayIndex].location = '';
            setToLocations(arr);
          }
        }

        break;
    }
  }

  useFocusEffect(
    useCallback(() => {
      console.log(
        '!isEmpty(postReducer?.from_locaion?.lat): ',
        !isEmpty(postReducer?.from_locaion?.lat),
        postReducer?.from_locaion?.lat,
      );
      setLatitude(
        postReducer?.from_locaion?.lat ? postReducer?.from_locaion?.lat : 0,
      );
      setLongitude(
        postReducer?.from_locaion?.lng ? postReducer?.from_locaion?.lng : 0,
      );
      if (!isEmpty(postReducer?.from_locaion?.lat)) {
        CheckLocationInsideOrNot(
          postReducer?.from_locaion?.lat,
          postReducer?.from_locaion?.lng,
          postReducer?.from_locaion,
        );
      }

      dispatch(
        getAddressRequest({
          type: 'all',
        }),
      );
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

  function CheckLocationInsideOrNot(lat, lng, location) {
    const isInside = isPointInPolygon(
      {
        latitude: lat,
        longitude: lng,
      },
      postReducer?.fullCityData?.data,
    );

    if (isInside) {
      console.log('User is inside the polygon');
      if (
        postReducer?.from_locaion?.lat == lat &&
        lng == postReducer?.from_locaion?.lng
      ) {
        setIsInsideTheCity(true);
      }
      setFrom(location);
      return true;
    } else {
      console.log('User is outside the polygon');
      Toast('User is outside the polygon');
      setFrom('');
      return false;
    }
  }

  useEffect(() => {
    // dispatch(getUserDetailRequest());
    // if (isEmpty(postReducer?.from_locaion)) getLocation();
    getLocation();
  }, []);

  async function getLocation() {
    await Geolocation.getCurrentPosition(
      position => {
        console.log('POSITION: ', position?.coords?.latitude);
        // getValue(position?.coords?.latitude, position?.coords?.longitude);
        setLatitude(position?.coords?.latitude);
        setLongitude(position?.coords?.longitude);

        getAddressFromCoordinates(
          position?.coords?.latitude,
          position?.coords?.longitude,
        );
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
  const getAddressFromCoordinates = async (latitude, longitude) => {
    axios(
      'https://maps.googleapis.com/maps/api/geocode/json?address= ' +
        latitude +
        ',' +
        longitude +
        '&key=' +
        constants.GOOGLE_API_KEY,
    )
      .then(responseJson => {
        console.log(responseJson);
        if (responseJson.data.status === 'OK') {
          console.log(responseJson?.data?.results?.[0]?.formatted_address);
          console.log(
            responseJson?.data?.results?.[0]?.address_components?.find(
              addressComponent =>
                addressComponent.types.includes('administrative_area_level_1'),
            )?.long_name,
          );
          if (isEmpty(from)) {
            // if (!postReducer?.fullCityData) {
            var locality =
              responseJson?.data?.results?.[0]?.address_components?.find(
                addressComponent =>
                  addressComponent.types.includes(
                    'administrative_area_level_1',
                  ),
              )?.long_name;

            var requestJSON = {
              lat: latitude,
              lng: longitude,
              stateId: locality,
            };
            console.log('UNDER IF STATEMENT: ', requestJSON);
            dispatch(getServiceAreaCityDataSearchRequest(requestJSON));
            setTemporaryForm({
              lat: latitude,
              lng: longitude,
              description: responseJson?.data?.results?.[0]?.formatted_address,
              city: responseJson?.data?.results?.address_components?.find(
                addressComponent =>
                  addressComponent.types.includes(
                    'administrative_area_level_1',
                  ),
              )?.long_name,
            });
          }
          setCurrentLocation({
            lat: latitude,
            lng: longitude,
            description: responseJson?.data?.results?.[0]?.formatted_address,
            city: responseJson?.data?.results?.address_components?.find(
              addressComponent =>
                addressComponent.types.includes('administrative_area_level_1'),
            )?.long_name,
          });
        } else {
          console.log('no hello');
        }
      })
      .catch(error => {
        console.log(error);
      });
  };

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
        // url: `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
        //   text,
        // )}location=${latitude},${longitude}&radius=${30000}&language=en&components=country:in&key=${
        //   constants.GOOGLE_API_KEY
        // }`,
        url: `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${text}&location=${latitude},${longitude}&radius=${1500000}&language=en&components=country:in&key=${
          constants.GOOGLE_API_KEY
        }`,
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
      console.log('response', response);
      console.log(
        response?.data?.result?.address_components?.find(addressComponent =>
          addressComponent.types.includes('locality'),
        )?.short_name,
      );
      if (response.data.status == 'OK') {
        // let _res = response?.data.results;
        const details = response.data.result.geometry.location;

        // setFrom({...data, ...details});
        // console.log(response);
        if (isPickup) {
          var locality = response?.data?.result?.address_components?.find(
            addressComponent =>
              addressComponent.types.includes('administrative_area_level_1'),
          )?.long_name;
          console.log(locality);
          console.log(postReducer?.serviceAreaList?.data);
          setTemporaryForm({
            ...item,
            ...details,
            city: response?.data?.result?.address_components?.find(
              addressComponent =>
                addressComponent.types.includes('administrative_area_level_1'),
            )?.long_name,
          });
          var requestJSON = {
            lat: response?.data?.result?.geometry?.location?.lat,
            lng: response?.data?.result?.geometry?.location?.lng,
            stateId: response?.data?.result?.address_components?.find(
              addressComponent =>
                addressComponent.types.includes('administrative_area_level_1'),
            )?.long_name,
          };
          console.log('UNDER IF STATEMENT: ', requestJSON);
          dispatch(getServiceAreaCityDataSearchRequest(requestJSON));
        }
        if (isDropOf) {
          var arr = [...toLocations];
          arr[arrayIndex].location = {
            ...item,
            ...details,
            city: response?.data?.result?.address_components?.find(
              addressComponent =>
                addressComponent.types.includes('administrative_area_level_1'),
            )?.short_name,
          };
          var requestJSON = {
            lat: response?.data?.result?.geometry?.location?.lat,
            lng: response?.data?.result?.geometry?.location?.lng,
            stateId: response?.data?.result?.address_components?.find(
              addressComponent =>
                addressComponent.types.includes('administrative_area_level_1'),
            )?.long_name,
          };
          console.log('UNDER IF STATEMENT: ', requestJSON);
          // setToLocations(arr);
          setDropOffTempLocation(arr);
          dispatch(getServiceAreaCityDataSearchRequest(requestJSON));
          // setIsDropOf(false);
          // setArrayIndex(0);
        }
      }
    } catch (error) {
      console.log(error);
      return null;
    }
  }
  const groupDataInPairs = data => {
    if (data?.length == 0) {
      return [];
    } else if (data?.length == 1) {
      return data[0];
    } else {
      var arr = [];
      for (let i = 0; i < 2; i++) {
        arr.push(data[i]);
      }
      return arr;
    }
  };
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.white}}>
      <MyStatusBar />
      <Loader visible={postReducer?.isLoading} />
      <View style={{paddingHorizontal: normalize(10), flex: 1}}>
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

        <Modal
          animationIn={'fadeIn'}
          animationOut={'fadeOut'}
          isVisible={openAddressModal}
          backdropTransitionOutTiming={0}
          onBackButtonPress={() => setOpenAddressModal(false)}
          onBackdropPress={() => setOpenAddressModal(false)}
          avoidKeyboard={false}
          style={{margin: 0, flex: 1, justifyContent: 'flex-end'}}>
          <View style={styless.centeredView}>
            <View style={styless.modalView}>
              <TouchableOpacity
                style={{position: 'absolute', right: 10}}
                onPress={() => {
                  setOpenAddressModal(!openAddressModal);
                  // setWorkAddressType(1);
                }}>
                <Image
                  source={ICONS?.CrossIcon}
                  style={{height: normalize(20), width: normalize(20)}}
                />
              </TouchableOpacity>
              <View
                style={{
                  height: Dimensions?.get('window')?.height * 0.6,
                  width: '100%',
                  alignSelf: 'center',
                }}>
                <Text
                  style={{
                    paddingBottom: 10,
                    color: COLORS?.red,
                    height: normalize(12),
                  }}>
                  Enter Address
                </Text>
                <GooglePlacesAutocomplete
                  GooglePlacesDetailsQuery={{fields: 'geometry'}}
                  placeholder={'Enter Address'}
                  // currentLocation={true}
                  minLength={3}
                  // disableScroll={true}
                  fetchDetails={true}
                  returnKeyType={'default'}
                  listViewDisplayed="auto"
                  enablePoweredByContainer={false}
                  listEmptyComponent={() => (
                    <View style={{flex: 1}}>
                      <Text>No results were found</Text>
                    </View>
                  )}
                  textInputProps={{
                    autoFocus: true,
                    blurOnSubmit: false,
                  }}
                  // keyboardShouldPersistTaps="never"
                  styles={{
                    textInput: {
                      height: 58,
                      color: '#000',
                      fontSize: 16,
                      borderWidth: 1,
                      borderColor: '#2144C1',
                      borderRadius: 10,
                    },
                    predefinedPlacesDescription: {
                      color: '#1faadb',
                    },
                  }}
                  // textInputProps={{
                  //   onChangeText: (text) => { console.warn(text) }
                  // }}

                  onPress={(data, details) => {
                    console.log(data);
                    console.log(details?.geometry?.location);
                    if (isPickup) {
                      setFrom({...data, ...details?.geometry?.location});
                    }
                    if (isDropOf) {
                      var arr = [...toLocations];
                      arr[arrayIndex].location = {
                        ...data,
                        ...details?.geometry?.location,
                      };
                      setToLocations(arr);
                      // setIsDropOf(false);
                      // setArrayIndex(0);
                    }
                  }}
                  onFail={error => console.error(error)}
                  query={{
                    key: constants?.GOOGLE_API_KEY,
                    language: 'en',
                    components: 'country:ind',
                  }}
                />
              </View>
            </View>
          </View>
        </Modal>

        <KeyboardAvoidingView style={styles.fa}>
          <View
            style={{
              alignItems: 'center',
              marginRight: normalize(12),
              marginTop: normalize(10),
            }}>
            <Image style={styles.pin} source={ICONS.GreenPin} />
            <FlatList
              data={toLocations}
              renderItem={({item, index}) => {
                return (
                  <View style={{alignItems: 'center'}}>
                    <View style={styles.dashLine} />
                    <Image style={styles.pin} source={ICONS.RedPin} />
                  </View>
                );
              }}
            />
          </View>

          <View style={{marginTop: normalize(10)}}>
            <Text style={styles.txtRG}>PICKUP</Text>
            <TouchableOpacity
              style={styles.srcCon}
              onPress={() => {
                // setOpenAddressModal(true);
                // setIsPickup(true);
              }}>
              <TextInput
                placeholder="Pickup location"
                placeholderTextColor={COLORS.black}
                style={styles.txtRB}
                value={from?.description}
                onFocus={() => {
                  setIsPickup(true);
                  setIsDropOf(false);
                }}
                onChangeText={e => {
                  console.log(e);
                  setFrom({...from, description: e});
                  _onChangeText(e);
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
            <FlatList
              data={toLocations}
              renderItem={({item, index}) => {
                return (
                  <View>
                    <View style={styles.line} />

                    <Text style={styles.txtRG}>STOP-{index + 1}</Text>

                    <TouchableOpacity
                      style={styles.srcCon}
                      onPress={() => {
                        // setIsDropOf(true);
                        // setArrayIndex(index);
                      }}>
                      <TextInput
                        placeholder="Search Location"
                        placeholderTextColor={COLORS.black}
                        style={styles.txtRB}
                        value={item?.location?.description}
                        onFocus={() => {
                          setIsDropOf(true);
                          setIsPickup(false);
                          setArrayIndex(index);
                        }}
                        onChangeText={e => {
                          setArrayIndex(index);
                          _onChangeText(e);
                          var arr = JSON?.parse(JSON?.stringify(toLocations));
                          console.log(arr[index]);
                          // arr[index]['location'] = {};
                          arr[index]['location'] = {
                            // ...arr[index]['location'],
                            description: e,
                          };
                          setToLocations(arr);
                        }}
                      />
                      <TouchableOpacity
                        onPress={() => {
                          var arr = JSON?.parse(JSON?.stringify(toLocations));
                          arr[index]['location'] = '';
                          console.log(arr);
                          setToLocations(arr);
                        }}>
                        <Image style={styles.crossicon} source={ICONS.Cross} />
                      </TouchableOpacity>
                      {toLocations?.length > 1 ? (
                        <TouchableOpacity
                          style={{marginLeft: normalize(10)}}
                          onPress={() => {
                            var arr = [...toLocations];
                            arr?.splice(index, 1);
                            setToLocations(arr);
                          }}>
                          <Image
                            source={ICONS?.Delete}
                            style={{
                              height: normalize(15),
                              width: normalize(15),
                              tintColor: COLORS?.red,
                            }}
                            resizeMode="contain"
                          />
                        </TouchableOpacity>
                      ) : null}
                    </TouchableOpacity>
                  </View>
                );
              }}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginLeft: -normalize(10),
                width: '100%',
              }}>
              <View />
              {toLocations?.length < 2 ? (
                <TouchableOpacity
                  style={{alignItems: 'flex-end', marginTop: normalize(10)}}
                  onPress={() => {
                    var arr = [...toLocations];
                    arr.push({location: ''});
                    setToLocations(arr);
                  }}>
                  <Text
                    style={{
                      color: COLORS?.yellow,
                      fontSize: normalize(10),
                      textDecorationLine: 'underline',
                    }}>
                    + ADD ANOTHER ADDRESS
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>
          </View>
        </KeyboardAvoidingView>
        {postReducer?.savedAddresses?.saved_addresses?.length == 0 ? (
          <TouchableOpacity
            style={{
              padding: normalize(10),
              borderWidth: normalize(1),
              borderColor: COLORS?.light_green,
              borderRadius: normalize(10),
              marginRight: normalize(10),
              marginTop: normalize(10),
            }}
            onPress={() => {
              navigate('SavedPlaces');
            }}>
            <Text style={{color: COLORS?.light_green}}>Saved Places</Text>
          </TouchableOpacity>
        ) : null}
        <View>
          <FlatList
            data={
              postReducer?.savedAddresses?.saved_addresses
                ? groupDataInPairs(postReducer?.savedAddresses?.saved_addresses)
                : []
            }
            keyboardShouldPersistTaps={'handled'}
            style={{}}
            horizontal={true}
            renderItem={({item, index}) => {
              console.log(item);
              return (
                <>
                  <TouchableOpacity
                    style={{
                      padding: normalize(10),
                      borderWidth: normalize(1),
                      borderColor: COLORS?.light_green,
                      borderRadius: normalize(10),
                      marginRight: normalize(10),
                      marginTop: normalize(10),
                    }}
                    onPress={() => {
                      console.log(isPickup, arrayIndex);
                      if (isPickup) {
                        setFrom(item?.address);
                        // setIsPickup(false);
                      }
                      if (isDropOf) {
                        var arr = JSON?.parse(JSON?.stringify(toLocations));
                        arr[arrayIndex].location = item?.address;
                        setToLocations(arr);
                        // setIsDropOf(false);
                        setArrayIndex(0);
                        setLocationList([]);
                      }
                    }}>
                    <Text
                      style={{
                        fontFamily: FONTS?.Regular,
                        fontSize: normalize(12),
                        color: COLORS?.light_green,
                      }}>
                      {item?.name}
                    </Text>
                  </TouchableOpacity>
                  {index ==
                  groupDataInPairs(postReducer?.savedAddresses?.saved_addresses)
                    ?.length -
                    1 ? (
                    <TouchableOpacity
                      style={{
                        padding: normalize(10),
                        borderWidth: normalize(1),
                        borderColor: COLORS?.light_green,
                        borderRadius: normalize(10),
                        marginRight: normalize(10),
                        marginTop: normalize(10),
                      }}
                      onPress={() => {
                        navigate('SavedPlaces');
                      }}>
                      <Text style={{color: COLORS?.light_green}}>
                        Saved Places
                      </Text>
                    </TouchableOpacity>
                  ) : null}
                </>
              );
            }}
          />
        </View>
        {isInsideTheCity ? (
          <TouchableOpacity
            style={{
              alignItems: 'center',
              marginTop: normalize(10),
              // borderWidth: normalize(1),
              padding: normalize(10),
              // borderRadius: normalize(10),
              borderColor: COLORS?.light_green,
              borderBottomWidth: 0.6,
              flexDirection: 'row',
              gap: normalize(10),
            }}
            onPress={() => {
              setFrom(currentLocation);
            }}>
            <Image
              source={ICONS?.GreenPin}
              style={{height: normalize(15), width: normalize(15)}}
              resizeMode="contain"
            />
            <Text style={{color: COLORS?.light_green}}>Current Location</Text>
          </TouchableOpacity>
        ) : null}
        <FlatList
          style={{paddingHorizontal: normalize(10)}}
          keyboardShouldPersistTaps={'handled'}
          data={locationList}
          renderItem={({item, index}) => {
            return (
              <TouchableOpacity
                style={{}}
                onPress={() => {
                  console.log(
                    'ANIRBAN:: ',
                    item,
                    'from: ',
                    isPickup,
                    'to: ',
                    isDropOf,
                  );
                  if (isPickup) {
                    // setFrom(item);
                    // setIsPickup(false);
                    console.log('asdfdsf');
                    setLocationList([]);
                    getAddress(item);
                  }
                  if (isDropOf) {
                    // console.log('IS DROP OF: ', item);
                    // var arr = JSON?.parse(JSON?.stringify(toLocations));
                    // arr[arrayIndex].location = item;
                    // console.log(
                    //   'PRINT ARRAY: ',
                    //   arrayIndex,
                    //   arr[arrayIndex]?.location,
                    // );
                    // setToLocations(arr);
                    // setIsDropOf(false);
                    // setArrayIndex(0);
                    setLocationList([]);
                    getAddress(item);
                  }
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
            console.log({
              lat: from?.lat,
              lng: from?.lng,
              pickup: from,
              drop: toLocations,
            });
            if (from == '') {
              Toast('Kindly provide all the addresses.');
              return;
            }
            var city = from?.city;
            var intercity = false;
            for (let i = 0; i <= toLocations?.length - 1; i++) {
              if (city?.toLowerCase() != toLocations[i]?.city?.toLowerCase())
                intercity = true;
              if (isEmpty(toLocations[i]?.location?.description)) {
                Toast('Kindly provide all the addresses.');
                return;
              }
            }
            dispatch(
              chooseCarUpdate({
                data: '',
              }),
            );
            console.log(JSON?.stringify(toLocations));
            console.log({
              lat: from?.lat,
              lng: from?.lng,
              pickup: from,
              drop: toLocations,
              isintracity: !intercity,
            });
            dispatch(tempuraryStoreAddress({pickup: from, drop: toLocations}));
            dispatch(
              getBookingFareRequest({
                lat: from?.lat,
                lng: from?.lng,
                pickup: from,
                drop: toLocations,
                isintracity: !intercity,
              }),
            );
            // goBack();
          }}>
          <Text style={{fontWeight: '800'}}>OK</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SearchAddress;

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
    width: normalize(200),
    height: normalize(40),
    // backgroundColor: '#0F0',
    // alignItems: 'center',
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
    // justifyContent: 'center',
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
