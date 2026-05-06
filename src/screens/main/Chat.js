import {
  Dimensions,
  FlatList,
  Image,
  KeyboardAvoidingView,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import BackButton from '../../components/BackButton';
import normalize from '../../utils/helpers/normalize';
import {Bubble, GiftedChat, Send} from 'react-native-gifted-chat';
import {useDispatch, useSelector} from 'react-redux';
import firestore from '@react-native-firebase/firestore';
import {
  sendMessageRequest,
  updateChatRoomStatusRequest,
} from '../../redux/reducer/ProfileReducer';
import {TDefaultTextRenderer} from 'react-native-render-html/lib/typescript/TNodeRenderer';
const HEIGHT = Dimensions.get('screen').height;
const WIDTH = Dimensions.get('screen').width;
const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const msgArr = [
    {
      type: '1',
      msg: 'Hello, are you nearby?',
    },
    {
      type: '2',
      msg: 'I will be there in a few mins',
    },
    {
      type: '1',
      msg: 'OK, I am waiting at Vinmark Store',
    },
    {
      type: '2',
      msg: 'Sorry , I am stuck in traffic. Please give me a moment.',
    },
    {
      type: '1',
      msg: 'OK, I am waiting at Vinmark Store',
    },
    {
      type: '2',
      msg: 'Sorry , I am stuck in traffic. Please give me a moment.',
    },
    {
      type: '1',
      msg: 'OK, I am waiting at Vinmark Store',
    },
    {
      type: '2',
      msg: 'Sorry , I am stuck in traffic. Please give me a moment.',
    },
  ];
  const postReducer = useSelector(state => state.ProfileReducer);
  const renderBubble = props => {
    return (
      <Bubble
        {...props}
        wrapperStyle={{
          right: {
            backgroundColor: COLORS?.light_green,
            marginTop: 10,
            borderRadius: 5,
          },
          left: {
            // borderWidth: 1,
            marginTop: 10,
            // width: WIDTH,
            marginLeft: -25,
            // borderRadius: 5,
          },
        }}
      />
    );
  };
  const renderSend = props => {
    return (
      <View
        style={{
          flexDirection: 'row',
          // paddingBottom: 10,
          alignItems: 'center',
        }}>
        <Send {...props}>
          <View
            style={{
              marginRight: normalize(10),
              marginBottom: normalize(10),
            }}>
            <Image
              source={ICONS?.Send}
              resizeMode={'contain'}
              style={styles.sendIcon}
            />
          </View>

          {/* <View
            style={{
              marginRight: normalize(10),
              marginBottom: normalize(10),
            }}>
            <Image
              source={IMAGE.send}
              resizeMode={'contain'}
              style={styles.send}
            />
          </View> */}
        </Send>
      </View>
    );
  };
  const scrollToBottomComponent = () => {
    return (
      <Image
        source={ICONS.downchat}
        resizeMode={'contain'}
        style={{height: normalize(15), width: normalize(15)}}
      />
    );
  };
  const onSend = React.useCallback(async (message = '') => {
    let msg = message;

    // console.log('Message: ', message);
    // console.log('Messages: ', messages);
    // console.log(PostReducer);
    let myMsg = {
      text: msg,
      sendBy: postReducer?.currentBooking?.user_id,
      sendTo: postReducer?.currentBooking?.bookings?.user_id,
      createdAt: Date.now(),
      user: {_id: postReducer?.currentBooking?.user_id},
    };
    console.log('My Message: ', myMsg);
    var arr = JSON?.parse(JSON?.stringify(messages));
    arr?.push(myMsg);
    console.log(arr);
    setMessages(arr);
    firestore()
      .collection('chats')
      .doc(String(postReducer?.currentBooking?.booking_id))
      .collection('message')
      .add(myMsg);

    console.log(myMsg);
    dispatch(
      sendMessageRequest({
        room_id: String(postReducer?.currentBooking?.booking_id),
        user_id: postReducer?.currentBooking?.user_id,
        driver_id: postReducer?.currentBooking?.bookings?.user_id,
        booking_id: postReducer?.currentBooking?.id,
        message: msg,
      }),
    );
  }, []);
  const dispatch = useDispatch();
  useEffect(() => {
    // dispatch(
    //   savedAddressRequest({
    //     name: tag,
    //     full_address: from.description,
    //     address: from,
    //     latitude: from?.lat,
    //     longitude: from?.lng,
    //   }),
    // );
    console.log(String(postReducer?.currentBooking?.booking_id));
    const subscribe = firestore()
      .collection('chats')
      .doc(String(postReducer?.currentBooking?.booking_id))
      .collection('message')
      .orderBy('createdAt', 'desc');
    subscribe.onSnapshot(querySnapshot => {
      console.log('Previous data: ', querySnapshot);
      if (querySnapshot != null) {
        let allmessage = querySnapshot.docs.map(item => {
          console.log('Previous data 1111111', item?._data);
          return {...item?._data, createdAt: item?._data?.createdAt};
        });
        console.log(allmessage);
        setMessages(allmessage?.reverse());
      }
    });
    return () => subscribe;
  }, []);

  useEffect(() => {
    dispatch(
      updateChatRoomStatusRequest({
        room_id: String(postReducer?.currentBooking?.booking_id),
        booking_id: postReducer?.currentBooking?.id,
      }),
    );
  }, []);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{flex: 1}}>
      <SafeAreaView style={{flex: 1, backgroundColor: COLORS.white}}>
        <BackButton />

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginHorizontal: normalize(14),
          }}>
          <Text style={styles.txtM}>
            {postReducer?.currentBooking?.bookings?.user}
          </Text>
          <Image
            style={styles.profilePic}
            source={{
              uri: postReducer?.currentBooking?.bookings?.profile_picture,
            }}
          />
        </View>

        <View style={styles.line} />
        {/* <GiftedChat
        messages={messages}
        onSend={messages => {
          console.log('Control Coming');
          onSend(messages);
        }}
        textInputStyle={{
          backgroundColor: COLORS.white,
        }}
        renderBubble={renderBubble}
        alwaysShowSend
        renderSend={renderSend}
        scrollToBottom
        scrollToBottomComponent={scrollToBottomComponent}
        // renderChatFooter={renderChatFooter}
        user={{
          _id: postReducer?.currentBooking?.user_id,
        }}

      /> */}
        <View style={{flex: 1}}>
          <FlatList
            data={messages}
            style={{
              marginHorizontal: normalize(18),
            }}
            showsVerticalScrollIndicator={false}
            bounces={false}
            keyboardShouldPersistTaps
            renderItem={({item, index}) => {
              return (
                <View
                  style={{
                    marginBottom: normalize(5),
                  }}>
                  <View
                    style={{
                      ...styles.msgCon,
                      backgroundColor:
                        item?.user?._id == postReducer?.currentBooking?.user_id
                          ? COLORS.yellow
                          : COLORS.inactive,
                      borderBottomRightRadius:
                        item?.user?._id == postReducer?.currentBooking?.user_id
                          ? 0
                          : normalize(10),
                      borderBottomLeftRadius:
                        item?.user?._id == postReducer?.currentBooking?.user_id
                          ? normalize(10)
                          : 0,
                      alignSelf:
                        item?.user?._id == postReducer?.currentBooking?.user_id
                          ? 'flex-end'
                          : 'flex-start',
                    }}>
                    <Text style={styles.txtR}>{item?.text}</Text>
                  </View>
                  <View
                    style={{
                      ...styles.triangleCorner,
                      borderTopColor:
                        item?.user?._id == postReducer?.currentBooking?.user_id
                          ? COLORS.yellow
                          : COLORS.inactive,
                      transform: [
                        {
                          rotate:
                            item?.user?._id ==
                            postReducer?.currentBooking?.user_id
                              ? '90deg'
                              : '0deg',
                        },
                      ],
                      alignSelf:
                        item?.user?._id == postReducer?.currentBooking?.user_id
                          ? 'flex-end'
                          : 'flex-start',
                    }}
                  />
                </View>
              );
            }}
          />
          <View
            style={{
              // position: 'absolute',
              // bottom: 0,
              height: normalize(80),
              width: '100%',
              backgroundColor: COLORS.inactive,
            }}>
            <View
              style={{
                ...styles.faj,
                paddingHorizontal: normalize(14),
                marginTop: normalize(10),
              }}>
              <TextInput
                placeholder="Type a message..."
                cursorColor={'#42f5ad'}
                value={message}
                placeholderTextColor={COLORS.inactiveTab}
                style={styles.msgInput}
                onChangeText={text => {
                  // var arr = [...messages];
                  // arr?.push()
                  setMessage(text);
                }}
              />
              <TouchableOpacity
                onPress={() => {
                  onSend(message);
                  setMessage();
                }}>
                <Image style={styles.sendIcon} source={ICONS.Send} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default Chat;

const styles = StyleSheet.create({
  triangleCorner: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderRightWidth: normalize(12),
    borderTopWidth: normalize(12),
    borderRightColor: 'transparent',
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(24),
    color: COLORS.black,
  },
  txtR: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
  },
  profilePic: {
    height: normalize(42),
    width: normalize(42),
    borderRadius: normalize(100),
    alignSelf: 'center',
  },
  sendIcon: {
    height: normalize(24),
    width: normalize(20),
    resizeMode: 'contain',
  },
  msgCon: {
    width: Dimensions.get('window').width * 0.45,
    paddingHorizontal: normalize(13),
    paddingVertical: normalize(9),
    borderTopRightRadius: normalize(10),
    borderTopLeftRadius: normalize(10),
  },
  line: {
    width: '90%',
    height: 1,
    backgroundColor: COLORS.inactive,
    marginTop: normalize(18),
    alignSelf: 'center',
    marginBottom: normalize(4),
  },
  faj: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  msgInput: {
    height: normalize(38),
    borderWidth: normalize(1),
    borderRadius: normalize(6),
    width: '85%',
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    paddingHorizontal: normalize(10),
    borderColor: COLORS.inactiveTab,
    backgroundColor: COLORS.white,
  },
});
