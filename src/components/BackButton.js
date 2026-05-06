import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { COLORS, ICONS } from '../themes/Themes'
import { goBack } from '../utils/helpers/RootNaivgation'
import normalize from '../utils/helpers/normalize'

const BackButton = () => {
  return (
    <TouchableOpacity style={styles.backCon} onPress={() => goBack()}>
    <Image style={styles.dropdown} source={ICONS.BackIcon} />
  </TouchableOpacity>
  )
}

export default BackButton

const styles = StyleSheet.create({
    backCon: {
        height: normalize(40),
        width: normalize(40),
        backgroundColor: COLORS.white,
        borderRadius: 100,
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: normalize(20),
        marginTop: normalize(35),
      },
      dropdown: {
        height: normalize(18),
        width: normalize(12),
        resizeMode: 'contain',
      },
})