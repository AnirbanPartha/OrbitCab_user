import React, {memo} from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';
import {COLORS, FONTS, ICONS} from '../themes/Themes';
import PropTypes from 'prop-types';
import normalize from '../utils/helpers/normalize';

const Button = props => {
  function onPress() {
    if (props.onPress) {
      props.onPress();
    }
  }

  return (
    <TouchableOpacity
      disabled={props.disabled}
      activeOpacity={props.activeOpacity}
      style={[
        {
          height: props.height,
          width: props.width,
          borderRadius: props.borderRadius,
          backgroundColor: props.backgroundColor,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: props.marginTop,
          marginBottom: props.marginBottom,
          marginHorizontal: props.marginHorizontal,
          marginLeft: props.marginLeft,
          marginRight: props.marginRight,
          borderColor: props.borderColor,
          borderWidth: props.borderWidth,
          // shadowRadius: 6,
          // shadowOffset: {height: 3, width: 3},
          // shadowOpacity: 0.65,
          // shadowColor: '#00000033',
          // elevation: 0.2,
          flexDirection: 'row',
        },
        props.buttonStyle,
      ]}
      onPress={() => {
        onPress();
      }}>
      {props.lefticonVisible && (
        <Image
          source={props.lefticon}
          resizeMode="contain"
          style={{
            height: normalize(18),
            width: normalize(18),
            marginRight: normalize(10),
          }}
        />
      )}
      <Text
        style={{
          fontFamily: props.fontFamily,
          color: props.textColor,
          fontSize: props.fontSize,
          marginTop: 0,
          textAlign: props.textAlign,
          letterSpacing: props.letterSpacing,
          opacity: props.textOpacity,
          textTransform: props.textTransform,
        }}>
        {props.title}
      </Text>
      {props.righticonVisible && (
        <Image
          source={props.rightIcon}
          resizeMode="contain"
          style={{
            height: normalize(15),
            width: normalize(15),
            marginLeft: normalize(10),
            //tintColor: COLORS.white,
          }}
        />
      )}
    </TouchableOpacity>
  );
};

export default Button;

Button.propTypes = {
  height: PropTypes.number,
  width: PropTypes.any,
  backgroundColor: PropTypes.string,
  borderRadius: PropTypes.number,
  textColor: PropTypes.string,
  fontSize: PropTypes.number,
  title: PropTypes.string,
  onPress: PropTypes.func,
  alignSelf: PropTypes.string,
  marginTop: PropTypes.number,
  marginBottom: PropTypes.number,
  marginHorizontal: PropTypes.number,
  textMarginTop: PropTypes.number,
  fontWeight: PropTypes.string,
  borderColor: PropTypes.string,
  borderWidth: PropTypes.number,
  textAlign: PropTypes.string,
  fontFamily: PropTypes.string,
  marginLeft: PropTypes.any,
  marginRight: PropTypes.any,
  activeOpacity: PropTypes.number,
  letterSpacing: PropTypes.number,
  textOpacity: PropTypes.number,
  lefticonVisible: PropTypes.bool,
  disabled: PropTypes.bool,
  righticonVisible: PropTypes.bool,
  rightIcon: PropTypes.string,
  lefticon: PropTypes.string,
  buttonStyle: PropTypes.any,
  textTransform: PropTypes.string,
};

Button.defaultProps = {
  height: normalize(40),
  width: '100%',
  backgroundColor: COLORS.lemon,
  borderRadius: 0,
  textColor: COLORS.black,
  fontSize: normalize(13),
  title: '',
  onPress: null,
  alignSelf: 'center',
  marginTop: 0,
  marginBottom: 0,
  marginHorizontal: 0,
  // fontWeight: '400',
  borderColor: '#707070',
  borderWidth: 1,
  textAlign: 'center',
  fontFamily: FONTS.OpenSans_Medium,
  marginLeft: 0,
  marginRight: 0,
  activeOpacity: 0.7,
  letterSpacing: 0,
  //textOpacity: 1,
  lefticonVisible: false,
  disabled: false,
  righticonVisible: false,
  lefticon: '',
  buttonStyle: {},
  textTransform: 'none',
  rightIcon: '',
};
