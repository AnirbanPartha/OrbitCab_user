import React, {memo} from 'react';
import {View, TextInput, Text, Image, TouchableOpacity} from 'react-native';
import normalize from '../utils/helpers/normalize';
import PropTypes from 'prop-types';
import {COLORS, FONTS} from '../themes/Themes';

const TextInputItem = props => {
  function onChangeText(text) {
    if (props.onChangeText) {
      props.onChangeText(text);
    }
  }

  return (
    <View
      style={[
        {
          marginTop: props.marginTop,
          marginBottom: props.marginBottom,
          width: props.width,
        },
        {...props.textInputStyle},
      ]}>
      {props.title != '' && (
        <Text
          style={{
            fontSize: normalize(14),
            color: COLORS.black,
            fontFamily: FONTS.Regular,
            marginLeft: normalize(14),
            marginTop: props.marginTop,
            marginBottom: normalize(0),
          }}>
          {props.title}
        </Text>
      )}
      <View
        style={{
          justifyContent: 'center',
          height: props.height,
          marginTop: normalize(2),
          borderWidth: props.borderWidth,
          borderColor: props.borderColor,
          borderRadius: props.borderRadius,
          backgroundColor: props.backgroundColor,
        }}>
        {/* {props.isLeftIconVisible && (
        <Image
          source={props.leftIcon}
          resizeMode="contain"
          style={{
            width: normalize(15),
            height: normalize(15),
            marginLeft: normalize(15),
            marginRight: normalize(8),
          }}
        />
      )} */}
        <TextInput
          style={[
            {
              // flex: 1,
              // height: props.height,
              paddingLeft: props.textInputLeft,
              textAlign: props.textAlign,
              letterSpacing: props.letterSpacing,
              color: props.textColor,
              fontFamily: props.fontFamily,
              fontSize: props.fontSize,
              paddingVertical: 0,
              paddingRight: normalize(25),
            },
          ]}
          maxLength={props.maxLength}
          multiline={props.multiline}
          autoCapitalize={props.autoCapitalize}
          placeholder={props.placeholder}
          editable={props.editable}
          spellCheck={false}
          secureTextEntry={props.secureTextEntry}
          placeholderTextColor={props.placeholderTextColor}
          keyboardType={props.keyboardType}
          autoFocus={props.autoFocus}
          value={props.value}
          fontWeight={props.fontWeight}
          onChangeText={text => {
            onChangeText(text);
          }}
          onFocus={e => {
            if (props.onFocus) props.onFocus(e);
          }}
          onBlur={e => {
            if (props.onBlur) props.onBlur(e);
          }}
          returnKeyType={props.returnKeyType}
        />
        {props.isRightIconVisible && (
          <TouchableOpacity
            activeOpacity={0.7}
            //disabled={props.isRightIconVisible}
            onPress={() => props.onPressRight()}
            style={{position: 'absolute', right: normalize(10), zIndex: 10}}>
            {props?.rightIcon != '' ? (
              <Image
                source={props.rightIcon}
                resizeMode="contain"
                style={[
                  {
                    width: props.rightIconHeight,
                    height: props.rightIconWidth,
                  },
                  props.style,
                ]}
              />
            ) : (
              <Text
                style={{
                  color: COLORS.deep_green,
                  fontSize: normalize(12),
                  fontFamily: FONTS.Poppins_Medium,
                }}>
                {props.rightText}
              </Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default memo(TextInputItem);

TextInputItem.propTypes = {
  marginLeft: PropTypes.number,
  marginTop: PropTypes.number,
  maxLength: PropTypes.number,
  isSecure: PropTypes.bool,
  multiline: PropTypes.bool,
  autoCapitalize: PropTypes.string,
  placeholder: PropTypes.string,
  placeholderTextColor: PropTypes.string,
  keyboardType: PropTypes.string,
  value: PropTypes.string,
  onChangeText: PropTypes.func,
  onBlur: PropTypes.func,
  onFocus: PropTypes.func,
  color: PropTypes.string,
  letterSpacing: PropTypes.number,
  fontSize: PropTypes.number,
  editable: PropTypes.bool,
  borderColor: PropTypes.string,
  fontWeight: PropTypes.any,
  textAlign: PropTypes.string,
  onPress: PropTypes.func,
  search: PropTypes.bool,
  borderRadius: PropTypes.any,
  icon: PropTypes.any,
  iconleft: PropTypes.any,
  iconright: PropTypes.any,
  fontFamily: PropTypes.any,
  backgroundColor: PropTypes.any,
  width: PropTypes.any,
  height: PropTypes.any,
  marginBottom: PropTypes.number,
  borderWidth: PropTypes.number,
  leftIcon: PropTypes.string,
  rightIcon: PropTypes.string,
  isleftIconVisible: PropTypes.bool,
  isRightIconVisible: PropTypes.bool,
  textInputLeft: PropTypes.number,
  textColor: PropTypes.string,
  isleftIconVisible: PropTypes.bool,
  returnKeyType: PropTypes.string,
  autoFocus: PropTypes.bool,
  blurOnSubmit: PropTypes.bool,
  opacity: PropTypes.number,
  rightText: PropTypes.string,
  isrightdisabled: PropTypes.bool,
  onPressRight: PropTypes.func,
  title: PropTypes.string,
  textInputStyle: PropTypes.any,
  titleFontSize: PropTypes.number,
  rightIconHeight: PropTypes.number,
  rightIconWidth: PropTypes.number,
};

TextInputItem.defaultProps = {
  marginTop: normalize(5),
  maxLength: null,
  isSecure: false,
  multiline: false,
  autoCapitalize: 'none',
  placeholder: '',
  placeholderTextColor: COLORS.black,
  keyboardType: 'default',
  value: '',
  onChangeText: null,
  onBlur: null,
  onFocus: null,
  color: COLORS.black,
  editable: true,
  borderColor: COLORS.black,
  borderWidth: 1,
  onFocus: null,
  onBlur: null,
  letterSpacing: 0,
  fontSize: normalize(12),
  textAlign: 'left',
  borderRadius: 0,
  icon: null,
  iconleft: null,
  fontFamily: FONTS.OpenSans_Regular,
  fontWeight: '400',
  backgroundColor: COLORS.white,
  search: false,
  width: '100%',
  height: normalize(40),
  marginBottom: normalize(5),
  leftIcon: '',
  rightIcon: '',
  isleftIconVisible: false,
  isRightIconVisible: false,
  textInputLeft: normalize(10),
  textColor: COLORS.black,
  isleftIconVisible: true,
  returnKeyType: 'default',
  autoFocus: false,
  blurOnSubmit: false,
  opacity: 1,
  rightText: '',
  isrightdisabled: true,
  onPressRight: () => {},
  title: '',
  textInputStyle: null,
  titleFontSize: normalize(11),
  rightIconHeight: normalize(18),
  rightIconWidth: normalize(18),
};
