import React from 'react';
import {SafeAreaView, Text, Image} from 'react-native';
import {ICONS, FONTS, COLORS} from '../themes/Themes';
import normalise from '../utils/helpers/normalize';
import PropTypes from 'prop-types';

export default function NoDataComponent(props) {
  return (
    <SafeAreaView
      style={{
        marginTop: '20%',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      {props.showImage && (
        <Image
          style={{
            height: props.imageheight,
            width: props.imageWidth,
            tintColor: props.tintColor,
          }}
          source={props.image}
          resizeMode={'contain'}
        />
      )}

      <Text
        style={{
          marginTop: props.marginTop,
          fontSize: props.fontSize,
          color: props.textColor,
          textAlign: 'center',
          width: '80%',
          fontFamily: FONTS.Inter_Medium,
        }}>
        {props.message}
      </Text>
    </SafeAreaView>
  );
}

NoDataComponent.propTypes = {
  message: PropTypes.string,
  image: PropTypes.any,
  showImage: PropTypes.bool,
  imageheight: PropTypes.number,
  imageWidth: PropTypes.number,
  tintColor: PropTypes.string,
  textColor: PropTypes.string,
  fontSize: PropTypes.number,
  marginTop: PropTypes.number,
};

NoDataComponent.defaultProps = {
  message: '',
  image: ICONS.NoCourses,
  showImage: true,
  imageheight: normalise(70),
  imageWidth: normalise(70),
  textColor: COLORS.white,
  fontSize: normalise(16),
  marginTop: normalise(20),
};
