import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import { useNavigation } from '@react-navigation/native';

const SelectLanguage = () => {
  const navigation = useNavigation();
  const [select, setSelect] = useState(-1);
  const Language = ['English', 'Hindi', 'Bengali', 'Kannada'];
  return (
    <SafeAreaView style={styles.container}>
      <Image source={IMAGES.LanguageTopImg} style={styles.icon} />

      <Text style={styles.txtb}>Select Language</Text>
      <FlatList
        data={Language}
        renderItem={({item, index}) => {
          return (
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <TouchableOpacity
                style={styles.langview}
                onPress={() => {
                  setSelect(index),
                    setTimeout(() => {
                      navigation.navigate('CurrentLocation');
                    }, 1000);
                }}>
                {select == index && <View style={styles.dot} />}
              </TouchableOpacity>
              <Text style={styles.txtr15}>{item}</Text>
            </View>
          );
        }}
      />
      <Text style={styles.txtr}>Terms and Conditions | Privacy Policy</Text>
    </SafeAreaView>
  );
};

export default SelectLanguage;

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
  },
  txtr: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: 'rgba(0, 0, 0, 0.5)',
    marginVertical: normalize(10),
    position: 'absolute',
    bottom: normalize(0),
  },
  txtr15: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
    marginLeft: normalize(10),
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
});
