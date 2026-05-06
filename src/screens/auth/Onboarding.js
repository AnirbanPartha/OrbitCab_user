import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
const {width, height} = Dimensions.get('window');

const Onboarding = ({}) => {
  const [CurrentIndex, setCurrentIndex] = useState(0);
  const navigation = useNavigation();
  const ref = useRef(null);

  const Slides = [
    {
      id: 1,
      image: IMAGES.onboardingOne,
      des: 'Request Ride',
      subdes: 'Request a ride get picked up by a nearby community driver',
    },
    {
      id: 2,
      image: IMAGES.onboardingTwo,
      des: 'Confirm Your Driver',
      subdes:
        'Huge drivers network helps you find comforable, safe and cheap ride',
    },
    {
      id: 3,
      image: IMAGES.onboardingThree,
      des: 'Track your ride',
      subdes:
        'Know your driver in advance and be able to view current location in real time on the map',
    },
  ];

  const updateCurrentIndex = e => {
    const contentOffsetX = e.nativeEvent.contentOffset.x;
    const activeIndex = Math.round(contentOffsetX / width);
    setCurrentIndex(activeIndex);
    // console.log('activeIndex', activeIndex);
  };

  const renderSlides = ({index, item}) => {
    return (
      <View
        style={{
          width: Dimensions.get('window').width,
          alignItems: 'center',
          paddingTop: height * 0.1,
        }}>
        <ImageBackground
          source={item?.image}
          imageStyle={{resizeMode: 'contain'}}
          style={{
            height: normalize(180),
            width: normalize(180),
          }}></ImageBackground>
        <Text style={styles.txtm}>{item?.des}</Text>
        <Text style={styles.txtr}>{item?.subdes}</Text>
      </View>
    );
  };

  useEffect(() => {
    if (CurrentIndex != Slides.length - 1) {
      setTimeout(() => {
        // ref?.current?.scrollToIndex({index: 1, animation: true});
        setCurrentIndex(1);
      }, 1000);
      setTimeout(() => {
        // ref?.current?.scrollToIndex({index: 2, animation: true});
        setCurrentIndex(2);
      }, 2000);
    }
  }, []);

  console.log('CurrentIndex', CurrentIndex);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: COLORS.white,
      }}>
      <View style={styles.container}>
        <FlatList
          ref={ref}
          data={Slides}
          horizontal
          pagingEnabled={true}
          contentContainerStyle={{justifyContent: 'center'}}
          onMomentumScrollEnd={updateCurrentIndex}
          showsHorizontalScrollIndicator={false}
          renderItem={renderSlides}
          keyExtractor={(item, index) => item.id}
        />
        <View style={styles.dotcon}>
          {Slides.map((_, index) => {
            return (
              <View
                style={
                  CurrentIndex == index
                    ? styles.activeIndicator
                    : styles.indicator
                }
                key={index}
              />
            );
          })}
        </View>
      </View>

      {CurrentIndex === Slides.length - 1 && (
        <TouchableOpacity
          onPress={() => {
            navigation.replace('SelectLanguage');
          }}
          style={styles.next}>
          <Text
            style={{
              fontFamily: FONTS.Medium,
              fontSize: normalize(11),
              color: COLORS.white,
            }}>
            GET STARTED!
          </Text>
        </TouchableOpacity>
      )}
      {CurrentIndex !== Slides.length - 1 && (
        <ImageBackground source={ICONS.SplashBottom} style={styles.btmimg}>
          <Text style={styles.txtri}>
            Terms and Conditions | Privacy Policy
          </Text>
        </ImageBackground>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    height: height * 0.65,
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicator: {
    height: normalize(6),
    width: normalize(25),
    backgroundColor: COLORS.inactive,
    borderRadius: normalize(6),
  },
  activeIndicator: {
    height: normalize(6),
    width: normalize(25),
    backgroundColor: COLORS.red,
    borderRadius: normalize(6),
  },
  dotcon: {
    zIndex: 1000,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    width: normalize(75),
    backgroundColor: COLORS.inactive,
    height: normalize(6),
    borderRadius: normalize(4),
    overflow: 'hidden',
  },
  btncon: {
    position: 'absolute',
    width: width * 0.9,
    alignSelf: 'center',
    bottom: normalize(20),
  },
  next: {
    height: normalize(40),
    width: normalize(140),
    borderRadius: normalize(8),
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(50),
  },
  txtm: {
    fontFamily: FONTS.SemiBold,
    fontSize: normalize(18),
    color: COLORS.black,
    marginTop: normalize(16),
    textAlign: 'center',
  },
  txtr: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    textAlign: 'center',
    marginTop: normalize(1),
  },
  btmimg: {
    position: 'absolute',
    bottom: 0,
    height: Dimensions.get('window').height * 0.3,
    width: '100%',
    resizeMode: 'stretch',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  txtri: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: 'rgba(0, 0, 0, 0.5)',
    marginVertical: normalize(10),
  },
});

export default Onboarding;
