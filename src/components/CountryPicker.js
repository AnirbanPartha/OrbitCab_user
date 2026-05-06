import React, {memo, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
  StyleSheet,
  Keyboard,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import PropTypes from 'prop-types';
import normalize from '../utils/helpers/normalize';
import _ from 'lodash';
import {COLORS, FONTS, ICONS} from '../themes/Themes';
const {height, width} = Dimensions.get('window');
const CountryPicker = props => {
  const [selectedName, setSelectedName] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState('');
  const [data, setData] = useState(props?.dataList);

  console.log('propsdata', props?.dataList);
  console.log('data', data);

  function onPressItem(item) {
    if (props.onPressItem) {
      props.onPressItem(item);
      setSelectedName(item.name);
    }
  }

  function renderItem({item, index}) {
    return (
      <TouchableOpacity
        style={styles.itemView}
        onPress={() => {
          onPressItem(item);
          setModalVisible(false);
          Keyboard.dismiss();
        }}>
        <Text style={[styles.itemText, {width: '80%'}]}>{item.name}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <>
      <TouchableOpacity
        disabled={props.editable}
        onPress={() => {
          setModalVisible(true);
        }}
        style={styles.dropDownView}>
        <Text style={styles.dropDownText}>
          {selectedName == '' ? props.placeHolder : selectedName}
        </Text>
        <Image
          source={ICONS.down_arrow}
          resizeMode="contain"
          style={{height: normalize(15), width: normalize(15)}}
        />
      </TouchableOpacity>
      <Modal
        isVisible={modalVisible}
        backdropColor={COLORS.black}
        backdropOpacity={0.6}
        animationIn={'slideInUp'}
        animationOut={'slideOutDown'}
        animationInTiming={800}
        animationOutTiming={500}
        backdropTransitionOutTiming={0}
        onBackdropPress={() => {
          //setSearch('');
          setModalVisible(false);
        }}
        onBackButtonPress={() => {
          //setSearch('');
          setModalVisible(false);
        }}
        style={{
          margin: 0,
          flex: 1,
          justifyContent: 'flex-end',
        }}>
        <View style={styles.modalContainer}>
          {/* <View style={styles.textInputContainer}>
            <TextInput
              value={search}
              onChangeText={val => {
                setSearch(val);
                let filteredArray = [];
                if (val) {
                  filteredArray = props?.dataList.filter(value => {
                    const itemData = value.name
                      ? value.name.toUpperCase()
                      : ''.toUpperCase();
                    const textData = val.toUpperCase();
                    return itemData.includes(textData);
                  });
                  setData(filteredArray);
                } else {
                  setData(props?.dataList);
                }
              }}
              placeholder="Search"
              placeholderTextColor={COLORS.black}
              style={styles.textInput}
            />
            {search != '' && (
              <TouchableOpacity
                onPress={() => {
                  setSearch('');
                  setData(props?.dataList);
                }}
                style={{position: 'absolute', right: normalize(12)}}>
                <Image
                  resizeMode="contain"
                  style={{
                    width: normalize(14),
                    height: normalize(14),
                    tintColor: COLORS.white,
                  }}
                  source={ICONS.remove}
                />
              </TouchableOpacity>
            )}
          </View> */}

          <FlatList
            data={props?.dataList}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderItem}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <Text style={styles.noData}>No Data found</Text>
            }
          />
        </View>
      </Modal>
    </>
  );
};

export default memo(CountryPicker);

CountryPicker.propTypes = {
  visible: PropTypes.bool,
  onBackdropPress: PropTypes.func,
  dataList: PropTypes.array,
  initialValue: PropTypes.string,
  onPressItem: PropTypes.func,
  onPressPicker: PropTypes.func,
  editable: PropTypes.bool,
  opacity: PropTypes.number,
  placeHolder: PropTypes.string,
};

CountryPicker.defaultProps = {
  visible: false,
  dataList: [],
  initialValue: '',
  editable: false,
  onBackdropPress: () => {},
  onPressItem: () => {},
  onPressPicker: () => {},
  opacity: 1,
  placeHolder: '',
};

const styles = StyleSheet.create({
  modalContainer: {
    maxHeight: height / 1.6,
    paddingHorizontal: normalize(20),
    width: '100%',
    backgroundColor: COLORS.white,
    paddingTop: normalize(10),
    borderTopLeftRadius: normalize(25),
    borderTopRightRadius: normalize(25),
  },
  textInputContainer: {
    marginBottom: normalize(7),
    marginTop: normalize(5),
    height: normalize(38),
    borderRadius: normalize(3),
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderRadius: normalize(8),
    borderColor: COLORS.black,
    borderWidth: 1,
  },
  textInput: {
    paddingLeft: normalize(14),
    fontFamily: FONTS.OpenSans_Medium,
    textAlignVertical: 'center',
    fontSize: normalize(12),
    color: COLORS.black,
  },
  dropDownView: {
    flexDirection: 'row',
    height: normalize(40),
    borderWidth: 1,
    borderColor: COLORS.black,
    width: '100%',
    marginTop: normalize(12),
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: normalize(10),
  },
  noData: {
    fontSize: normalize(15),
    color: COLORS.black,
    fontFamily: FONTS.OpenSans_Bold,
    marginTop: normalize(30),
    textAlign: 'center',
  },

  itemView: {
    flexDirection: 'row',
    paddingVertical: normalize(12),
    backgroundColor: '#F9F9F9',
    marginBottom: normalize(5),
    borderRadius: normalize(8),
  },
  itemText: {
    fontSize: normalize(12),
    color: COLORS.black,
    fontFamily: FONTS.OpenSans_SemiBold,
    marginLeft: normalize(10),
  },
  topCrossButton: {
    position: 'absolute',
    right: normalize(5),
    top: -normalize(14),
    height: normalize(25),
    width: normalize(25),
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropDownText: {
    color: COLORS.black,
    fontSize: normalize(12),
    fontFamily: FONTS.OpenSans_Regular,
  },
});
