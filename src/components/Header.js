import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import normalize from '../utils/helpers/normalize'
import { FONTS, ICONS } from '../themes/Themes'
import { goBack } from '../utils/helpers/RootNaivgation'

const Header = ({title}) => {
  return (
    <View style={styles.headerCon}>
        <TouchableOpacity onPress={() => goBack()}>
          <Image style={styles.dropdown} source={ICONS.BackIcon} />
        </TouchableOpacity>
        <Text style={styles.txtMB}>{title}</Text>

        <View style={styles.dropdown} />
      </View>
  )
}

export default Header

const styles = StyleSheet.create({
  headerCon: {
    marginTop: normalize(35),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width:'100%',
  },
  dropdown: {
    height: normalize(18),
    width: normalize(12),
    resizeMode: 'contain',
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(16),
    color: '#262628',
    textAlign: 'center',
  },
})